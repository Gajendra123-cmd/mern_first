import express from "express"
const app=express()
const port=3000
app.get('/',(req,res)=>{
    res.send("Hello World!")
      
    }
    )
app.get('/login',(req,res)=>{
    res.send("this is the login page")
      
    }
    )
    app.listen(port, (req, res)=>{
        console.log(`Listening to port http://localhost:${port}`)
    })