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


const MONGODB_URL=process.env.MONGODB_URL;
const JWT_SECRET=process.env.JWT_SECRET;
const PORT=process.env.PORT||3000;
const Schema=mongoose.Schema;

const redisopt={
  url:process.env.REDIS_URL,
  socket: {
    reconnectStrategy: (retries) => Math.min(retries * 250, 3000)
  }
}


const redispublisher=createClient(redisopt);
const redissubscriber=createClient(redisopt);


