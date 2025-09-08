const mongoose=require('mongoose')


const useschema=new mongoose.Schema({
    name:String,
    age:String
})

const user=mongoose.model('data',useschema)

const Save=async (req,res)=>{
    try{
      const {name,age}=req.body
      const data=new user({name,age})
      const saved=await data.save()
      res.json(saved)
    }catch(error){
         console.log("errror",error)
    }
}

module.exports=Save

console.log("start")

setTimeout(function cb(){
  console.log("back")
},5000)

console.log("stop")

for(let i=0;i<5;i++){
  console.log(i)

}

function inner(){
  const count=1

  function outer(){
    
    console.log(count)
  }
  outer()
}
inner()