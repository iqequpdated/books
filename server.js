const express = require("express")
const cors = require("cors")
const db = require("./db")

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static("public"))

app.get("/api/books",(req,res)=>{
  db.all("SELECT * FROM books",(e,r)=>res.json(r))
})

app.get("/api/my-books/:u",(req,res)=>{
  db.all("SELECT book_id FROM purchases WHERE user_id=?",
  [req.params.u],
  (e,r)=>res.json(r.map(x=>x.book_id)))
})

app.post("/api/buy",(req,res)=>{
  const {userId,bookId}=req.body
  db.run("INSERT INTO purchases VALUES (?,?)",[userId,bookId])
  res.json({ok:true})
})

app.listen(3000,()=>console.log("http://localhost:3000"))