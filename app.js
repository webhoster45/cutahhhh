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


// const userschema=new Schema({

// })


// const MONGODB_URL=process.env.MONGODB_URL;
// const JWT_SECRET=process.env.JWT_SECRET;
// const PORT=process.env.PORT||3000;
// const Schema=mongoose.Schema;

// async function startapp(){
//   if(!MONGODB_URL || !JWT_SECRET) throw new Error('MongoDB URL or JWT secret is not defined in environment variables');
//   await Promise.all([
//     redispublisher.connect(),
//     redissubscriber.connect(),
//     mongoose.connect(MONGODB_URL).then(()=>console.log("MongoDB Connected✅"))
//   ])

//  app.listen(PORT,()=>console.log(`Server running at PORT: ${PORT}`))
// }

// const redisopt={
//   url:process.env.REDIS_URL,
//   socket: {
//     reconnectStrategy: (retries) => Math.min(retries * 250, 3000)
//   }
// }


// const redispublisher=createClient(redisopt);
// const redissubscriber=createClient(redisopt);

// for(const client of [redispublisher,redissubscriber]){
//   client.on('error',(error)=>console.log('Redis Client Error',error.message));
// }

// function requireredis(req,res,next){
//   if(redispublisher.isReady||redissubscriber.isReady) return next();
//   return res.status(503).json({message:"Redis is unavaliable"})
// }

//RECONTINUTING THE TREND
//RECONTINUTING IT TWO

async function stripurl(url,depth=0,visited=new Set()){
if(depth > 1||visited.has(url))return null;
visited.add(url)
try{
  const response=await fetch(url,{
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Upgrade-Insecure-Requests': '1'
      }
    });


  if(!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const html=await response.text();
  const loaded=cheerio.load(html);
  
  const title=loaded('title')
  loaded('script,style,head,iframe,noscript').remove();
  const cleantext=loaded('body').text().replace(/\s+/g,' ').trim();

  let headers=loaded(`h1, h2, h3, h4, h5, h6`)
  
  const deeper=[];
  const links=loaded('a')
  links.each(
    (i,el)=>{
           const href=loaded(el).attr('href');
           if(!href||href.startsWith('#')||href.startsWith('javascript:')) return;

    try{
      const fullurl=new URL(href,url).href;
      if(fullurl.startsWith('http')) deeper.push(fullurl)
    }catch{}
    }
);
 

 const subpages=[];
 if(depth===0){
  for(let i =0;i<Math.min(deeper.length,30);i++){
    const res=await stripurl(deeper[i],depth+1,visited);
    if(res) subpages.push(res)
  }
 }

  return { cleantext, headers: headers.text(), deeper:[...deeper], title: title.text() ,subpages};

}catch(err){
  console.log(err.message)
}
}

stripurl('https://google.com')
.then(text => console.dir(text, { depth: null, maxArrayLength: null }))
.catch(err=>console.log(err.message)) 


//MORE TESTS THEN MOVE TO STEP 2