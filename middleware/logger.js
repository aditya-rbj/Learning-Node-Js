const getlogs = (req, res, next) => {
  const log = `${req.method} : ${req.url} : ${Date.now()}`;
  console.log(log);
  next();
};

module.exports = getlogs;
