const {PrismaClient}=require('@prisma/client')

const prisma=new PrismaClient()

const Register=async (req,res)=>{
  try{
   const {email,password}=req.body
   const data=await prisma.secure.create({
    data:{email,password}
   })
   res.json(data)
  }catch(error){
      res.json("errro")
      console.log("error",error)
  }
}
const Login=async (req,res)=>{
  try{
     const {email,password}=req.body
     const data=await prisma.secure.findUnique({
      where:{email}
     })
     if(!data){
      return res.json("not  found")
     }
     if(data.password!==password){

      return res.json("wrong password")
     }
     res.json("Login success")
  }catch(error){
       console.log("error",error)
  }
}
module.exports={Register,Login}