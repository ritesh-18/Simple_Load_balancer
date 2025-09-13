import express from "express"
import cors from "cors"
const app=express()
const port=3003
app.use(cors());


app.get("/" , (req , res)=>{
    res.status(200).json({
        message:"data is coming from server-3 "
    })
})




app.listen(port  , ()=>{
    console.log("app is runing on  port no 3003")
})