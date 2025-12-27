import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils.js";

export const signUser = async (req, res) => {
  try {
    const { email, name, password, phone } = req.body;

    if (!email || !name || !password || !phone) {
      return res.json({ success: false, message: "Information Missing" });
    }

    const user = await User.findOne({ email });

    if (user) {
      return res.json({
        success: false,
        message: "Email already usered in another account",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      email,
      name,
      password: hashedPassword,
      phone,
    });

    const token = generateToken(newUser._id);
    res.json({
      success: true,
      userData: newUser,
      message: "User saved successfully",
      token: token,
    });
  } catch (error) {
    console.log(error.message);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Lack of information" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credincials" });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res
        .status(409)
        .json({ success: false, message: "Invalid credincials" });
    }
    const token = await generateToken(user._id);
    res.status(200).json({
      success: true,
      message: "Login Succesfully",
      token: token,
    });
  } catch (error) {
    console.log(error.message);
  }
};
