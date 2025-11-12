require("dotenv").config()
const express = require("express")
const app = express()
const PORT = process.env.PORT || 3000
const path = require("path")
const http = require("http")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const SECRETKEY = process.env.SECRETKEY
const SUPABASEURL = process.env.SUPABASEURL
const SUPABASEKEY = process.env.SUPABASEKEY
const ADMINMAIL = process.env.ADMINMAIL
const LOCALPASS = process.env.LOCALPASS
const {createClient} = require("@supabase/supabase-js")
const cookieParser = require("cookie-parser")
const supabase = createClient(SUPABASEURL,SUPABASEKEY)
const nodemailer = require("nodemailer")
const shortid = require("shortid")


// Middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set("view engine","ejs")
app.use(cookieParser())
app.use(express.static(path.join(__dirname,"public")))


// Routes 
app.get("/",(req,res)=>{
    res.render("home")
})

app.get("/register",(req,res)=>{
    res.render("register")
})

app.post("/register",async(req,res)=>{
    let {username,email,password} = req.body
    try{
        if(!username || !email || !password){
            return res.redirect("/register")
        }
        let {data:user,err} = await supabase
        .from("users4")
        .select("username")
        .eq("username",username)
        .single()

        if(user){
            return res.redirect("/register")
        }
        else{
            let salt = await bcrypt.genSalt(12)
            let hash = await bcrypt.hash(password, salt)
            let {data:user,err} = await supabase
            .from("users4")
            .insert([{
                username: username,
                email: email,
                password: hash
            }])
            if(err){
                return res.redirect("/register")
            }
            else{
                return res.redirect("/login")
            }
        }
    }
    catch(error){
        return res.redirect("/register")
    }
})

app.get("/login",(req,res)=>{
    res.render("login")
})

app.post("/login",async(req,res)=>{
    let {email,password} = req.body
    try{
        if(!email || !password){
            return res.redirect("/login")
        }
        let {data:user,err} = await supabase
        .from("users4")
        .select("*")
        .eq("email",email)
        .single()
        if(!user){
            return res.redirect("/register")
        }
        else{

            let valid = await bcrypt.compare(password, user.password)
            if(!valid){
                return res.redirect("/login")
            }
            else{
                let token = jwt.sign({email},SECRETKEY)
                res.cookie("token",token)
                return res.redirect("/profile")
            }
        }
    }
    catch(error){
        return res.redirect("/login")
    }
})

app.get("/logout",(req,res)=>{
    res.cookie("token","")
    return res.redirect("/login")
})

// Customised Protected Middleware
const isloggedin = (req,res,next) =>{
    let token = req.cookies.token
    try{
        if(!token){
            return res.redirect("/login")
        }
        else{
            let data = jwt.verify(token,SECRETKEY)
            req.user = data
            next()   
        }
    }
    catch(error){
        return res.redirect("/login")
    }
}

// Protected Route 
app.get("/profile",isloggedin,async(req,res)=>{
    let {data:user} = await supabase
    .from("users4")
    .select("*")
    .eq("email",req.user.email)
    .single()
    let {data:links} = await supabase
    .from("urls")
    .select("*")
    .eq("email",req.user.email)
    let length = links.length
    let username = user.username
    res.render("profile",{username,length})
})

app.get("/forgot",(req,res)=>{
    res.render("forgot")
})
app.post("/forgot",async(req,res)=>{
    let {email} = req.body
    let {data:user} = await supabase
    .from("users4")
    .select("*")
    .eq("email",email)
    .single()
    let email2 = user.email
    let pass = user.origpass

    let transporter = nodemailer.createTransport({
        service:"gmail",
        secure:true,
        port:465,
        auth:{
            user:ADMINMAIL,
            pass:LOCALPASS
        }
    })
    let reciever = {
        from:ADMINMAIL,
        to:email2,
        subject:"PASSWORD RECOVERY - LuvToShort",
        text:"Forgotted Password",
        html:`<h3>Password of ${email2} is ${pass}</h3>`
    }
    transporter.sendMail(reciever,(err,msg)=>{
        if(err){
            return res.redirect("/forgot")
        }
        else{
            return res.redirect("/login")
        }
    })
})

app.get("/shorturl",isloggedin,(req,res)=>{
    res.render("shorturl")
})
app.post("/shorturl",isloggedin,async(req,res)=>{
    let {originalurl} = req.body
    let headers = req.headers.host
    let {data:user} = await supabase
    .from("users4")
    .select("*")
    .eq("email",req.user.email)
    .single()
    let email = user.email
    let today = new Date
    let date = String(today.getDate()).padStart(2,'0')
    let month = String(today.getMonth()+1).padStart(2,'0')
    let year  = today.getFullYear()
    today = date + "/" + month + "/" + year
    let path =  shortid.generate()
    let {data:task,err} = await supabase
    .from("urls")
    .insert([{
        originalurl:originalurl,
        shorturl:path,
        date:today,
        email:email
    }])
    if(err){
        return res.redirect("/shorturl")
    }
    else{
        res.render("shorturl2",{originalurl,path,headers})
    }
})

app.get("/:url",async(req,res)=>{
    let shorturl = String(req.params.url)
    let {data:task} = await supabase
    .from("urls")
    .select("*")
    .eq("shorturl",shorturl)
    .single()
    let originalurl = task.originalurl 
    res.redirect(originalurl)
})

app.get("/all/urls",isloggedin,async(req,res)=>{
    let headers = req.headers.host
    let {data:user} = await supabase
    .from("users4")
    .select("*")
    .eq("email",req.user.email)
    .single()
    let username = user.username
    let {data:urls} = await supabase
    .from("urls")
    .select("*")
    .eq("email",req.user.email)
    let length = urls.length
    res.render("allurls",{length,username,urls,headers})
})

app.get("/delete/:shorturl",async(req,res)=>{
    let shorturl = req.params.shorturl
    let {data:urls} = await supabase
    .from("urls")
    .delete()
    .eq("shorturl",shorturl)
    return res.redirect("/all/urls")
})

// Testing Route 
app.get("/test",(req,res)=>{
    let path = req.headers.host
    let fullpath = path + "/" +shortid.generate()
    console.log(fullpath)
    res.send("Done!")
})

//Testing Route
app.get("/find/:email",async(req,res)=>{
    let email = req.params.email
    let {data:urls} = await supabase
    .from("urls")
    .select("*")
    .eq("email",email)
    res.json(urls)
})


// Listening / Hosting 
app.listen(PORT,()=>{
    console.log(`App is listening at ${PORT}`)
})