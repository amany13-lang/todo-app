const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/todoDB")

.then(()=>console.log("mongoDB Connected"))
.catch((err)=>console.log(err));

const taskSchema = new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    isCompleted:{
        type: Boolean,
        default:false
    }
});
const Task = mongoose.model("Task",taskSchema);

app.post("/api/tasks",async(req,res)=>{
    try{
        const task = new Task({
            title:req.body.title
        });
        const savedTask = await task.save();
        res.status(201).json(savedTask);
    } 
    catch (error)
    {
        res.status(400).json({message:error.message});
    }
});

app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
