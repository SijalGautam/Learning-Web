import  express  from "express";
import mongoose from 'mongoose'
import Journal from './models/Journal.js'
import cors from 'cors'


const app = express()
const port = 3000

mongoose.connect("mongodb://127.0.0.1:27017/journdb")
.then(()=>console.log("connected to database"))
.catch(err => console.log(err))

app.use(cors())
app.use(express.json());


app.post('/', async (req, res) => {
    try {
        console.log(req.body)
    const {q1, q2, q3}= req.body
    await Journal.create({q1, q2, q3})
    res.send('added to database')
    } catch (error) {
        console.log(error)
       
    }
        
    
    
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
}) 

