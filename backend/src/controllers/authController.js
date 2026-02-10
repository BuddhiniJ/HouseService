import bcrypt from "bcryptjs";
import User from "../models/User.js";
import ProviderProfile from "../models/Provider.js";
import { generateToken } from "../utils/generateToken.js";

// REGISTER USER (Customer OR Provider)
export const register = async (req, res) => {
  const {
    name,
    email,
    password,
    role = "customer",
    phone,
    address,
    providerProfile // <-- comes only if role === provider
  } = req.body;

  try {
    // 1. Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
      address
    });

    // 4. If provider → create provider profile
    if (role === "provider") {
      if (!providerProfile) {
        return res.status(400).json({
          message: "Provider onboarding details are required"
        });
      }

      await ProviderProfile.create({
        userId: user._id,
        businessName: providerProfile.businessName,
        contactNo: providerProfile.contactNo,
        categories: providerProfile.categories,
        serviceArea: providerProfile.serviceArea,
        experienceYears: providerProfile.experienceYears || 0
      });
    }

    // 5. Response
    res.status(201).json({
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Registration failed" });
  }
};

//POST login
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    res.json({
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};

