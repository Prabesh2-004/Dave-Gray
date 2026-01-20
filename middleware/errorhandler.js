import { logEvents } from "./logger.js"

const errorHandler = (err, req, res, next) => {
    logEvents(`${err.name}: ${err.message}\t${req.method}\t${req.url}\t${req.headers.origin}`, 'logError.log')
    console.log(err.stack)
    const status = err.statusCode || err.status || 500;
    res.status(status).json({ message: err.message || 'Internal error'})
}

export default errorHandler