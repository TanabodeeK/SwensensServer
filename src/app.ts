import express, { Application } from 'express';
import { notFoundMiddleware } from './middlewares/not-found.middleware';
import { errorMiddleware } from './middlewares/error.middleware';
import cors from 'cors'
import morgan from 'morgan'
import { authRouter } from './router/auth.router';


const app : Application = express() 



app.use(cors({
  origin : "http://localhost:5173"
}))
app.use(express.json())
app.use(morgan('dev'))
app.use('/api',authRouter)

app.use(notFoundMiddleware)
app.use(errorMiddleware)


app.listen()
