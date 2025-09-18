const express = require('express');
const app=express();
 
const path =require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride=require("method-override");

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let port="8080";

let posts=[
    {
        id: uuidv4(),
        username:"Pranav choudhary",
        content:"I have learan restfull api from apna college",
    },
    {
        id: uuidv4(),
        username:"nitin",
        content:"I am an nit'an"
    }
]

 

 app.get("/posts",(req,res)=>{
res.render("index",{posts});
 });

  app.get("/posts/new",(req,res)=>{
res.render("new");
 });

  app.post("/posts",(req,res)=>{
    let{username,content}=req.body;
    let id=uuidv4();
    posts.push({id,username,content});
    
    console.log(req.body);
    res.redirect("/posts");
 });

 app.get("/posts/:id",(req,res)=>{
    let{id}=req.params;
  let post=posts.find((p)=> id===p.id);
  res.render("show",{post});
  
 });

 app.patch("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let newcontent=req.body.content;
    let post=posts.find((p)=> id===p.id);
    post.content=newcontent;
     res.redirect("/posts");
 });

 app.get("/posts/:id/edit",(req,res)=>{
    let{id}=req.params;
  let post=posts.find((p)=> id===p.id);
  res.render("edit.ejs",{post});
 
  
 });

app.delete("/posts/:id",(req,res)=>{
 let{id}=req.params;
   posts=posts.filter((p)=> id!==p.id);
res.redirect("/posts");
});

 app.listen(port,()=>{
    console.log(`site is run on localhost:${port}`);
 })