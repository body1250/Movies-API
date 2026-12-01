import express from 'express'
import morgan from 'morgan'
import { initDB } from './utils/db.js'
import authRouter from './routes/auth.route.js'
import movieRouter from './routes/movie.route.js'
import commentRouter from './routes/comments.route.js'
import watchlistRouter from './routes/watchlis.route.js'
import { createDefaultAdminf } from './utils/admin.js'

initDB().then(()=>{
    createDefaultAdminf()
})

const app = express()

app.use(morgan("dev"))
app.use(express.json())

app.use('/api/auth',authRouter)
app.use('/api/movies',movieRouter)
app.use('/api/comments',commentRouter)
app.use('/api/watchlist',watchlistRouter)


app.get('/',(req,res)=>{
    res.status(200).json({message:'everything is okay'})
})

// لاظهار امر خطا عند طلب صفحة غير موجوده
app.use((req,res)=>{
    res.status(404).json({error:'This page is not found'})
})

app.use((err, req, res, next)=>{
    console.error(err.message)
    res.status(500).json({error: 'something went wrong'})
})


const port = process.env.PORT || 3000

app.listen(port,()=>{
	console.log(port)
})
