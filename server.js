import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Configure multer for file uploads - save to disk
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        // Generate unique filename with timestamp and original name
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const fileExtension = path.extname(file.originalname);
        const fileName = path.basename(file.originalname, fileExtension);
        cb(null, fileName + '-' + uniqueSuffix + fileExtension);
    }
});
const upload = multer({ storage: storage });

// Enable CORS for all routes
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// In-memory storage (backed by JSON files for persistence)
let users = [];
let userDocuments = {}; // userId -> documents array
let blockchainLedger = [];

// Ensure data directories exist
try {
    fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
    fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
} catch (_) {
    // ignore
}

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const DOCS_FILE = path.join(DATA_DIR, 'userDocuments.json');
const LEDGER_FILE = path.join(DATA_DIR, 'blockchainLedger.json');

function loadJsonOrDefault(filePath, defaultValue) {
    try {
        if (fs.existsSync(filePath)) {
            const raw = fs.readFileSync(filePath, 'utf-8');
            return JSON.parse(raw);
        }
    } catch (error) {
        console.error(`Failed to load ${filePath}:`, error);
    }
    return defaultValue;
}

function saveJson(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        console.error(`Failed to save ${filePath}:`, error);
    }
}

function loadData() {
    users = loadJsonOrDefault(USERS_FILE, []);
    userDocuments = loadJsonOrDefault(DOCS_FILE, {});
    blockchainLedger = loadJsonOrDefault(LEDGER_FILE, []);
}

function saveUsers() { saveJson(USERS_FILE, users); }
function saveUserDocuments() { saveJson(DOCS_FILE, userDocuments); }
function saveLedger() { saveJson(LEDGER_FILE, blockchainLedger); }

// Load persisted data on startup
loadData();

/**
 * Generate SHA-256 hash from buffer data
 */
function generateDocumentHash(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
}

/**
 * Add document hash to blockchain ledger
 */
function addToBlockchain(hash, fileName, userId) {
    const entry = {
        id: blockchainLedger.length + 1,
        hash: hash,
        fileName: fileName,
        userId: userId,
        timestamp: new Date().toISOString(),
        verified: true
    };
    
    blockchainLedger.push(entry);
    console.log(`📋 Document added to blockchain: ${fileName} (User: ${userId})`);
    saveLedger();
    return entry;
}

/**
 * Verify JWT token middleware
 */
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ success: false, message: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ success: false, message: 'Invalid token' });
        }
        req.user = user;
        next();
    });
}

// Authentication Routes

/**
 * User registration
 */
app.post('/api/register', async (req, res) => {
    try {
        let { email, password, name } = req.body;

        if (!email || !password || !name) {
            return res.status(400).json({
                success: false,
                message: 'Email, password, and name are required'
            });
        }

        // Normalize email
        email = String(email).trim().toLowerCase();

        // Check if user already exists
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = {
            id: users.length + 1,
            email,
            password: hashedPassword,
            name,
            createdAt: new Date().toISOString()
        };

        users.push(user);
        userDocuments[user.id] = [];
        saveUsers();
        saveUserDocuments();

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during registration'
        });
    }
});

/**
 * User login
 */
app.post('/api/login', async (req, res) => {
    try {
        let { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // Normalize email
        email = String(email).trim().toLowerCase();

        // Find user
        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during login'
        });
    }
});

// Document Routes (Protected)

/**
 * Upload document and generate blockchain hash
 */
app.post('/api/upload', authenticateToken, upload.single('document'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ 
                success: false, 
                message: 'No document uploaded' 
            });
        }

        const userId = req.user.userId;

        // Read the saved file to generate hash
        const fileBuffer = fs.readFileSync(req.file.path);
        const documentHash = generateDocumentHash(fileBuffer);
        
        // Check if hash already exists for this user
        const userDocs = userDocuments[userId] || [];
        const existingDoc = userDocs.find(doc => doc.hash === documentHash);
        
        if (existingDoc) {
            // Delete the duplicate file
            fs.unlinkSync(req.file.path);
            return res.json({
                success: true,
                message: 'Document already exists in your wallet',
                hash: documentHash,
                document: existingDoc,
                duplicate: true
            });
        }

        // Add to blockchain ledger
        const blockchainEntry = addToBlockchain(documentHash, req.file.originalname, userId);

        // Store document info for user
        const documentInfo = {
            id: userDocs.length + 1,
            hash: documentHash,
            fileName: req.file.originalname,
            fileSize: req.file.size,
            filePath: req.file.path,
            fileUrl: `/uploads/${req.file.filename}`,
            uploadedAt: new Date().toISOString(),
            blockchainId: blockchainEntry.id
        };

        // Initialize user documents array if it doesn't exist
        if (!userDocuments[userId]) {
            userDocuments[userId] = [];
        }
        userDocuments[userId].push(documentInfo);
        saveUserDocuments();

        res.json({
            success: true,
            message: 'Document successfully added to blockchain',
            hash: documentHash,
            document: documentInfo,
            blockchainEntry: blockchainEntry,
            duplicate: false
        });

    } catch (error) {
        console.error('❌ Error uploading document:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error during upload',
            error: error.message 
        });
    }
});

/**
 * Get user's documents
 */
app.get('/api/my-documents', authenticateToken, (req, res) => {
    try {
        const userId = req.user.userId;
        const documents = userDocuments[userId] || [];

        res.json({
            success: true,
            documents: documents,
            totalDocuments: documents.length
        });

    } catch (error) {
        console.error('Error fetching user documents:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching documents'
        });
    }
});

/**
 * Verify document hash against blockchain
 */
app.post('/api/verify', (req, res) => {
    try {
        const { hash } = req.body;

        if (!hash) {
            return res.status(400).json({ 
                success: false, 
                message: 'Hash is required' 
            });
        }

        // Clean hash input
        const cleanHash = hash.trim().toLowerCase();
        
        // Search blockchain for the hash
        const verificationResult = blockchainLedger.find(entry => entry.hash === cleanHash);

        if (verificationResult) {
            console.log(`✅ Document verified: ${verificationResult.fileName}`);
            res.json({
                success: true,
                verified: true,
                message: 'Document Verified ✅',
                blockchainEntry: verificationResult
            });
        } else {
            console.log(`❌ Document verification failed for hash: ${cleanHash.substring(0, 12)}...`);
            res.json({
                success: true,
                verified: false,
                message: 'Document NOT Found ❌',
                hash: cleanHash
            });
        }

    } catch (error) {
        console.error('❌ Error verifying document:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error during verification',
            error: error.message 
        });
    }
});

/**
 * Get user's blockchain ledger (user-specific view)
 */
app.get('/api/ledger', authenticateToken, (req, res) => {
    try {
        const userId = req.user.userId;
        
        // Filter ledger to show only current user's documents
        const userLedger = blockchainLedger.filter(entry => entry.userId === userId);
        
        res.json({
            success: true,
            ledger: userLedger,
            totalDocuments: userLedger.length,
            lastUpdate: userLedger.length > 0 ? userLedger[userLedger.length - 1].timestamp : null
        });
    } catch (error) {
        console.error('❌ Error fetching ledger:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error fetching ledger',
            error: error.message 
        });
    }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Digital ID Wallet API is running',
        timestamp: new Date().toISOString(),
        blockchain_entries: blockchainLedger.length,
        registered_users: users.length
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Digital ID Wallet server running on http://localhost:${PORT}`);
    console.log(`📊 Blockchain ledger initialized (${blockchainLedger.length} entries)`);
    console.log(`👥 User system ready (${users.length} registered users)`);
    console.log(`🔒 Ready for secure document verification requests`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down Digital ID Wallet server...');
    console.log(`📈 Final stats: ${blockchainLedger.length} documents, ${users.length} users`);
    process.exit(0);
});