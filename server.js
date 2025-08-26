const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())

const products = [
    {id:1, name:"Laptop",price:49999},    
    {id:2, name:"mobile",price:39999}  
]

app.get("/",(req,res)=>{
    res.send("backend is running")

})

app.get("/api/products", (req,res)=>{
    res.json(products)

})

const PORT = 5000
app.listen(PORT,()=>{
    console.log(`backend is running in the port ${PORT}`)
})