const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;
const multer = require("multer");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//schema and model
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    image: {
        type: String,
        required: [true, "Image is required"],
    }
})
const User = mongoose.model("User", userSchema);


//connect DB
const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/userTestDB");
        console.log("DB is connected");
        
    } catch (error) {
        console.log("DB is not connected");
        console.log(error);
        process.exit(1);
    }
}

//file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const name = Date.now() + '-' + file.originalname
    cb(null, name)
  }
})

const upload = multer({ storage: storage })

app.get("/", (req, res) => {
    res.send("Hello World!");
})

app.get("/test", (req, res) => {
    res.status(200).send("Testing api");
})
app.get("/register", (req, res) => {
    res.status(200).sendFile(__dirname + "/index.html");
})
app.post("/register", upload.single("image"), async (req, res) => {
    try {
        const user = new User({
            name: req.body.name,
            image: req.file.fieldname
        })
        await user.save();
        res.status(201).send(user);
    } catch (error) {
        res.status(500).send(error.message);
    }
})


app.listen(port, async () => {
    console.log(`Example app listening on http://localhost:${port}`);
    await connectDB()
}); 