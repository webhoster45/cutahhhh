require('dotenv').config()


const {createClient}=require('redis');
const mongoose=require('mongoose');
const jwt=require('jsonwebtoken');
const express=require('express');
const cheerio=require('cheerio');
const bcrypt=require('bcrypt');
const axios=require('axios');
const cors=require('cors')
const app=express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))


const userschema=new Schema({

})


const MONGODB_URL=process.env.MONGODB_URL;
const JWT_SECRET=process.env.JWT_SECRET;
const PORT=process.env.PORT||3000;
const Schema=mongoose.Schema;

async function startapp(){
  if(!MONGODB_URL || !JWT_SECRET) throw new Error('MongoDB URL or JWT secret is not defined in environment variables');
  await Promise.all([
    redispublisher.connect(),
    redissubscriber.connect(),
    mongoose.connect(MONGODB_URL).then(()=>console.log("MongoDB Connected✅"))
  ])

 app.listen(PORT,()=>console.log(`Server running at PORT: ${PORT}`))
}

const redisopt={
  url:process.env.REDIS_URL,
  socket: {
    reconnectStrategy: (retries) => Math.min(retries * 250, 3000)
  }
}


const redispublisher=createClient(redisopt);
const redissubscriber=createClient(redisopt);

for(const client of [redispublisher,redissubscriber]){
  client.on('error',(error)=>console.log('Redis Client Error',error.message));
}

function requireredis(req,res,next){
  if(redispublisher.isReady||redissubscriber.isReady) return next();
  return res.status(503).json({message:"Redis is unavaliable"})
}


async function stripurl(url){
try{
  const response=await fetch(url);
  if(!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const html=await response.text();
  const $=cheerio.load(html);



}catch(err){
  console.log(err.message)
}
}

