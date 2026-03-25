const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");


router.post("/signup", async (req, res) => {
  try {

    
    const existingUser = await User.findOne({
      phone: req.body.phone
    });

    if(existingUser){
      return res.json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(
      req.body.password,10
    );

    const user = new User({
      name: req.body.name,
      phone: req.body.phone,
      password: hashedPassword,
      role: req.body.role
    });

    await user.save();
    res.json({ message: "Signup successful" });

  } catch (err) {
    res.status(500).json(err);
  }
});


// LOGIN
// LOGIN
router.post("/login", async (req, res) => {

  const user = await User.findOne({
    phone: req.body.phone
  });

  if(!user){
    return res.json({ message:"User not found" });
  }

  const valid = await bcrypt.compare(
    req.body.password,
    user.password
  );

  if(!valid){
    return res.json({ message:"Wrong password" });
  }

  res.json({ message:"Login success", user });

});


module.exports = router;
