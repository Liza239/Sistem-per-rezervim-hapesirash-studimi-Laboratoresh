export function logger(req, res, next) {
    const fillimi = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - fillimi}ms`);
    });
    next();
};