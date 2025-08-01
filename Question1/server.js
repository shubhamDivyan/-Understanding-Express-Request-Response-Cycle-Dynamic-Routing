const express=require("express");
const app=express();

app.get("/home",(req,res)=>{
    res.send("Welcome to Home Page");
})

app.get("/aboutus",(req,res)=>{
    res.send({"message":"Welcome to About Us"})
})

app.get("/contactus",(req,res)=>{
    res.send({"Name:":"Balveer"},{"place":"parilok"});
})

app.use((req,res,next)=>{
    res.status(404).json({
        error:"404 Not Found"
    })
})

app.listen(8080,()=>{
    console.log("Server Running on 8080...")
})