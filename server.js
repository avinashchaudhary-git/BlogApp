const express = require("express");
const mongoose = require("mongoose");
//some changes occure

const app = express();

app.use(express.json());

mongoose
  .connect("mongodb://avinashchaudhary1920_db_user:GXSPVMdC6DTYfCaJ@ac-s5mdciu-shard-00-00.ew9bj1r.mongodb.net:27017,ac-s5mdciu-shard-00-01.ew9bj1r.mongodb.net:27017,ac-s5mdciu-shard-00-02.ew9bj1r.mongodb.net:27017/?ssl=true&replicaSet=atlas-fel48f-shard-0&authSource=admin&appName=Cluster0/blogdb")
  .then(() => console.log("Database Connected"))
  .catch((err) => console.error(err));

// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

const blogschema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
});

const Blog = mongoose.model("Blog", blogschema);

app.post("/", async (req, res) => {
  console.log("Request Body:", req.body);

  try {
    const myBlog = await Blog.create(req.body);
    res.status(201).json(myBlog);
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
});

//to get all blog from mongo using express
app.get('/', async (req, res)=> {
    const allBlogs = await Blog.find()
    res.json(allBlogs)
})

app.get('/avinash', async (req, res)=>{
    const avinash = await Blog.findById("6a38f5798ef16e435954ba65")
    res.json(avinash)
})
app.get('/:id', async(req, res)=>{
    try{
        const search = await Blog.findById(req.params.id)
        res.json(search)
    }
    catch (error){
         console.error("error is ", error.message)
    }
})

//delete  blog by Id
app.delete('/:id', async (req,res)=>{
    await Blog.findByIdAndDelete(req.params.id)
    res.json({msg:"blog deleted"})
})

// To update blog by 
app.put('/:id', async (req,res)=>{
    const updateBlog = await Blog.findByIdAndUpdate(
        req.params.id,
        request.body,
        {new: true} 
    )
        res.json(updateBlog)
})


app.listen(3001, () => {
  console.log("Server Running on Port 3001");
});