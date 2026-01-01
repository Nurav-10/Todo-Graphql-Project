import express from 'express';
import {Application} from 'express';
import cors from 'cors'
import {Request,Response} from 'express'
import { apolloServer } from './config/apolloServer.js';
import { expressMiddleware } from '@as-integrations/express5';

const app:Application=express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.get("/",(req:Request,res:Response)=>{
   return res.json({
      message:'Home route running',
      success:true
   })
})

const startApolloServer=async()=>{
   await apolloServer.start()
   app.use(
  "/graphql",
  express.json(),
  expressMiddleware(apolloServer)
);
}

startApolloServer()

app.listen(5000,()=>{
   console.log(`Server is running at PORT 5000`)
})