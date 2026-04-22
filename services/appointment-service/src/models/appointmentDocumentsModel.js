const documents = [];
let documentSeq = 1;

function addDocument(payload) {
  const row = { document_id: documentSeq++, ...payload, uploaded_at: new Date().toISOString() };
  documents.push(row);
  return row;
}

module.exports = { addDocument };
