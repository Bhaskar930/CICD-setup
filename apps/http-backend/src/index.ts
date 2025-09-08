import express from "express";
import { client } from "@repo/db/client";

const app=express();

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Hi there")
})
app.post("/signup",async(req,res)=>{
    const  email=req.body.email;
    const password=req.body.password;
    const newUser=await client.user.create({
        data:{
            email,
            password

        }
    })
    res.json({
       msg:"Signed Up successfully",
    id:newUser.id
    })
    
})


app.listen(5000);
