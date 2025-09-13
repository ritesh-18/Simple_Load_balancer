import express from "express"
import cors from "cors"
import httpProxy from "http-proxy"
const app=express()
app.use(cors());

const port=3000
const proxy=httpProxy.createProxyServer({}) // for forwarding the request to diff server
const servers = [
  { url: "http://localhost:3001", id: "Server-1" },
  { url: "http://localhost:3002", id: "Server-2" },
  { url: "http://localhost:3003", id: "Server-3" },
];
let index=0;
app.use((req ,res)=>{
try {
    index=index%(servers.length)
    const targetUrl=servers[index].url
    
    //sending the request
    console.log("req sent to this server : " , targetUrl)
    index++
    proxy.web(req , res , {
        target:targetUrl
    } , (err)=>{
        return res.status(502).json({
            success:false , 
            message:`Backend is down or unavailable ${targetUrl}`
        })
    })
    // we need to handle the resposnse 

  
    
} catch (error) {
    return res.status(500).json({
        message:"Error while forwarding the request to diff server"
    })
}
})




app.listen(port , ()=>{
    console.log("loadBalancer is running at port no 3000")
})



