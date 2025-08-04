getRatingsByStoreId = (storeId) => {
  return new Promise((resolve, reject) => {
    db.query(`SELECT rating FROM rating WHERE storeId = ?`, [storeId], (err, results) => {
      if (err) return reject(err);
      resolve([results]);
    });
  });
};
