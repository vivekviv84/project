import React, { useEffect, useState } from 'react';
import QRCode from 'react-qr-code';

type Document = {
  id: string;
  name: string;
  hash: string;
};

function App() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace with your actual API endpoint
    fetch('/api/documents')
      .then(res => res.json())
      .then(data => {
        setDocuments(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-2xl font-bold mb-6">My Documents</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="w-full max-w-xl space-y-6">
          {documents.map(doc => (
            <div key={doc.id} className="bg-white p-4 rounded shadow flex items-center justify-between">
              <div>
                <div className="font-semibold">{doc.name}</div>
                <div className="text-xs text-gray-500 break-all">{doc.hash}</div>
              </div>
              <QRCode value={doc.hash} size={64} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
