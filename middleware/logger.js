// middleware/logger.js
module.exports = function() {
  return (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const latency = Date.now() - start;
      const log = {
        method: req.method,
        path: req.originalUrl,
        status: res.statusCode,
        latency_ms: latency,
        time: new Date().toISOString()
      };
      console.log(JSON.stringify(log));
    });
    next();
  };
};
