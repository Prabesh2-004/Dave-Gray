import { v4 as uuid } from 'uuid'
import { format } from 'date-fns'
import fs from 'fs'
import path from 'path'

const fsPromises = fs.promises

const logEvents = async (message, filePathName) => {
    const dateTime = format(new Date(), 'yyyyMMdd\tHH:mm:ss')
    const logItem = `${dateTime}\t${uuid()}\t${message}\n`

    try {
        const logDir = path.join(process.cwd(), 'logs')
        const logFilePath = path.join(logDir, filePathName)

        if(!fs.existsSync(logDir)) {
            await fsPromises.mkdir(logDir, { recursive: true })
        }

        await fsPromises.appendFile(logFilePath, logItem)
    } catch (error) {
        console.log(error)
    }
}

const logger = (req,res,next) => {
    logEvents(`${req.method}\t${req.url}\t${req.headers.origin}`, 'reqLog.log')
    next()
}

export {logger, logEvents}