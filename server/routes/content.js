const router = require("express").Router();
const Content = require("../models/Content");

router.post("/add",async(req,res)=>{
  const content = new Content(req.body);
  await content.save();
  res.json({message:"Content Saved"});
});

router.get("/:year/:subject/:unit/:topic",async(req,res)=>{
  const data = await Content.findOne(req.params);
  res.json(data);
});

module.exports = router;
