const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoute = require("./routes/auth");
const contentRoutes = require("./routes/content");
const uploadRoute = require("./routes/upload");



const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/content",contentRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api", uploadRoute);



mongoose.connect("mongodb://127.0.0.1:27017/bdsdb")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use("/api/auth", authRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
