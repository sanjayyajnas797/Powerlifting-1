const express=require('express')
const app=express()

const port=3000
app.use(express.json())
const cors=require('cors')
app.use(cors())
const route=require('./route')
app.use(route)
const lo=require('./loginrouter')
app.use('/login',lo)
const dotenv=require('dotenv')
dotenv.config()
app.listen(port,()=>{
    console.log(`server running on port ${port}`)
})
