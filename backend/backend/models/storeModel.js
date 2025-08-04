getStoresByOwnerId = (ownerId) => {
  return new Promise((resolve, reject) => {
    db.query(`SELECT * FROM store WHERE ownerId = ?`, [ownerId], (err, results) => {
      if (err) return reject(err);
      resolve([results]);
    });
  });
};
