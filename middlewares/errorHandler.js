
const errorhandler = (error, req, res, next) => {
    console.error(error.message);
    console.error(error.stack || '');
    const status = error.status || 500;
    res.status(status).json({error: error.message});
};

module.exports = errorhandler;