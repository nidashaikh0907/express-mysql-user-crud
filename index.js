const { faker } = require('@faker-js/faker');
const mysql=require('mysql2');
const express=require('express');
const app=express();
const path=require('path');
app.use(express.static("public"));
const methodOverride=require("method-override");
const { v4: uuidv4 } = require('uuid');
require("dotenv").config();

// const open = require("open").default;

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD
});
let createRandomUser=()=>{
  return [
    faker.string.uuid(),
    faker.internet.username(),
     faker.internet.email(),
   faker.internet.password(),
  ];
};

// Home route
app.get("/",(req,res)=>{
  let q=(" SELECT count(*) FROM user");
  try{
    connection.query(q,(err,result)=>{
    if(err) throw err;
    let count=result[0]["count(*)"];
    res.render("home.ejs",{count});
});
}catch(err){
    console.log(err);
    res.send("some error");
}
});

//user route
app.get("/user",(req,res)=>{
let q=("SELECT * FROM user");
try{
  connection.query(q,(err,result)=>{
  if(err)throw err;
res.render("user.ejs",{result});
  });
}catch(err){
res.send("some error occured");
}
});

//edit route
app.get("/user/:id/edit",(req,res)=>{
   let {id}=req.params;
   let q=`SELECT * FROM user WHERE id='${id}'`;
   try{
  connection.query(q,(err,result)=>{
  if(err)throw err;
  let user=result[0];
res.render("edit.ejs",{user});
  });
}catch(err){
res.send("some error occured");
}
});

//update route
app.patch("/user/:id",(req,res)=>{
let {id}=req.params;
let {password:formpass, username:newuser}=req.body;

let q=`SELECT * FROM user WHERE id='${id}'`;

   try{
  connection.query(q,(err,result)=>{
  if(err)throw err;
  let user=result[0];
  if(formpass != user.password){
     res.send("Wrong Password");
  }else{
    let q2=`UPDATE user SET username='${newuser}'WHERE id='${id}'`;
    connection.query(q2,(err,result)=>{
      if (err) throw err;
      res.redirect("/user");
    });
  }
  });
}catch(err){
res.send("some error occured");
}
});

//add user route
app.get("/user/new",(req,res)=>{
  res.render("new.ejs");
});

app.post("/user/new",(req,res)=>{
  let {username,email,password}=req.body;
  let id=uuidv4();
  let q=`INSERT INTO user(id,username,email,password)VALUES('${id}','${username}','${email}','${password}')`;
 
  try{
  connection.query(q,(err,result)=>{
    if (err) throw err;
    console.log("new user added");
    res.redirect("/user");
  });
  }catch(err){
res.send("some error occured");
}
});

//delete route
app.get("/user/:id/delete",(req,res)=>{
  let{id}=req.params;
  let q=`SELECT * FROM user WHERE id='${id}'`;

  
  try{
  connection.query(q,(err,result)=>{
    if (err) throw err;
    let user=result[0];
    res.render("delete.ejs",{user});
  });
  }catch(err){
    res.send("some error occured");
  }
});

app.delete("/user/:id/",(req,res)=>{
  let{id}=req.params;
  let {password}=req.body;
  let q=`SELECT * FROM user WHERE id='${id}'`;

  try{
  connection.query(q,(err,result)=>{
    if (err) throw err;
    let user=result[0];
    
    if(user.password!=password){
      res.send("wrong password");
    }else{
   let q2=`DELETE FROM user WHERE id='${id}'`;
   connection.query(q2,(err,result)=>{
    if (err) throw err;
    else{
      console.log(result);
      console.log("user deleted");
     res.redirect("/user");
    }
   });
    }
  });
  }catch(err){
    res.send("some error occured");
  }
});

app.listen(8080,()=>{
  console.log("Server is running on port 8080");
  // open("http://localhost:8080");
});



