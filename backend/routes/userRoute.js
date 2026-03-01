const router = require("express").Router();
const bcrypt = require("bcryptjs");
const config = require("config");
const jwt = require("jsonwebtoken");
const User = require("../models/UserM");


// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: "notok",
        msg: "Please enter all required data",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        status: "notokmail",
        msg: "Email does not exist",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        status: "notokpass",
        msg: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: user.id },
      config.get("jwtSecret"),
      { expiresIn: config.get("tokenExpire") }
    );

    res.status(200).json({
      status: "ok",
      msg: "Successfully logged in",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: "error",
      msg: "Internal server error",
    });
  }
});


// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        status: "notok",
        msg: "Please enter all required data",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: "notokmail",
        msg: "Email already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
    });

    const savedUser = await newUser.save();

    const token = jwt.sign(
      { id: savedUser.id },
      config.get("jwtSecret"),
      { expiresIn: config.get("tokenExpire") }
    );

    res.status(200).json({
      status: "ok",
      msg: "Successfully registered",
      token,
      user: {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role,
      },
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: "error",
      msg: "Internal server error",
    });
  }
});

module.exports = router;
