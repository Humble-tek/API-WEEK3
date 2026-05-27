// logger.js (seperate file for reuse)
const logRequest = (req, res, next) => {
    const timestamp = new Date().toISOString()
    console.log(`${timestamp} - ${req.method} ${req.url} from ${req.ip}`)
    next(); // dont forget the next
};

module.exports = logRequest;