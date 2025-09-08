const express=require("express")

const router=express.Router()

const {Register,Login}=require('./login')

router.post('/save',Register)
router.post('/saves',Login)

module.exports=router