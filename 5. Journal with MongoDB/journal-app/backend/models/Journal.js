import mongoose from 'mongoose'

const journSchema = new mongoose.Schema({
    q1: { type: String}, 
    q2: { type: String},
    q3: { type: String}
})

export default mongoose.model("Journal", journSchema)