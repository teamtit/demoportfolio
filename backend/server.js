const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { urlencoded } = require('body-parser');
const app =express();
app.use(cors());
app.use(express.urlencoded({extended:true}))
mongoose.connect('mongodb://localhost:27017/').then(()=>{
    console.log("connecter")
})
.catch(()=>{
    console.log("error")
})
const userschema = new mongoose.Schema({UserName:String});
const Data = mongoose.model('Userdata',userschema)
app.post('/login',(req,res)=>{
const Uname = req.body.Data1;
const newData = new Data({UserName:Uname});
newData.save()
})
app.listen(5000,()=>{
    console.log("server running");
})