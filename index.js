import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import router from './routes/root.js';
import { fileURLToPath } from 'node:url';
import { logEvents, logger } from './middleware/logger.js';
import errorHandler from './middleware/errorhandler.js';
import cors from 'cors';
import corsOption from './config/corsOption.js';
import connectDB from './config/dbConn.js';
import mongoose from 'mongoose';
import userRouter from './routes/user.route.js'
import noteRouter from './routes/note.route.js'
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
app.use(logger);

app.use(cookieParser());
app.use(express.json());
app.use(cors(corsOption));
app.use('/', router);
app.use('/users', userRouter)
app.use('/users', noteRouter)

app.use(express.static('public'));
app.use((req, res) => {
  if (req.accepts('html')) {
    res.sendFile(fileURLToPath(new URL('./views/404.html', import.meta.url)));
  } else if (req.accepts('json')) {
    res.json({ message: 'Page not found' });
  } else {
    res.type('txt').send('Page not found');
  }
});

app.use(errorHandler);

mongoose.connection.once('open', () => {
  console.log('Database Connected')
  app.listen(PORT, () => console.log(`Server Running at port ${PORT}`));
});

mongoose.connection.on('error', err => {
    console.log(err)
    logEvents(`${err.no}: ${err.code}\t${err.syscall}\t${err.hostname}`, 'mongoErr.log')
})
