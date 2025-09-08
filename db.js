const {PrismaClient}=require("@prisma/client")

const prisma=new PrismaClient()

const Saved=async(req,res)=>{
try{
    const{name,email}=req.body
    const response=await prisma.User.create({
        data:{
            name,
            email
        }
    })
    res.json(response)
}catch(error){
  console.log("error",error)
}
}
const Get=async (req,res)=>{
try{
   const data=await prisma.user.findMany()
   res.json(data)
}catch(error){
   res.json("error")
   console.log("error",error)
}
}
const Delete = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Delete request id:", id);

    const user = await prisma.user.findUnique({ where: { id } });
    console.log("Found user:", user);

    if (!user) {
      return res.status(404).json("User not found");
    }

    await prisma.user.delete({ where: { id } });
    res.json("deleted");
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json("error");
  }
};

const Update=async (req,res)=>{
    try{
    const {id}=req.params
    const {name,email}=req.body
    const data=await prisma.user.updateMany({
        where:{id},
            data:{
                name,email
            }
        
    })
  res.json(data)
    }catch(error){
       res.json("error")
    }
}
module.exports={Saved,Get,Delete,Update}