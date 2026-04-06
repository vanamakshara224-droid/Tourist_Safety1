// services/blockchain.js
const db = {}; // in-memory mock store

module.exports = {
  registerHash: async (dtid, hash, validTo) => {
    db[dtid] = { hash, validTo, revoked: false };
    console.log("Blockchain: registered", dtid, hash);
  },

  verifyHash: async (dtid, hash) => {
    const record = db[dtid];
    if (!record) return false;
    if (record.revoked) return false;
    if (Date.now() > new Date(record.validTo).getTime()) return false;
    return record.hash === hash;
  },

  revokeHash: async (dtid) => {
    if (db[dtid]) {
      db[dtid].revoked = true;
      console.log("Blockchain: revoked", dtid);
    }
  }
};