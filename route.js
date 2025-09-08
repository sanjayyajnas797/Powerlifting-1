const express=require('express')

const router=express.Router()

const {Saved,Get,Delete,Update}=require('./db')

router.post('/api',Saved)
router.get('/api',Get)
router.delete('/api/:id',Delete)
router.put('/api/:id',Update)
module.exports=router