import User from "../models/user.model.js";
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { config } from "../config/config.js";

// import {Strategy as GoogleStrategy} from 'passport-google-oauth20'

const generateTokens = (userId, res) => {
    const accessToken = jwt.sign(
        { id: userId },
        config.JWT_ACCESS_TOKEN_SECRET_KEY,
        { expiresIn: config.JWT_ACCESS_TOKEN_EXPIRY }
    );

    const refreshToken = jwt.sign(
        { id: userId },
        config.JWT_REFRESH_TOKEN_SECRET_KEY,
        { expiresIn: config.JWT_REFRESH_TOKEN_EXPIRY }
    );

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
    });
};



export const register = async (req, res) => {
    try {
        const { username, email, fullname, password } = req.body;
        const user = await User.findOne({
            $or: [
                { username },
                { email }
            ]
        })

        if (user) {
            return res.status(400).json({ message: "User already exists" })
        }

        const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');
        const newUser = await User.create({
            username,
            email,
            fullname,
            password: hashedPassword
        })

        generateTokens(newUser._id, res)
        return res.status(201).json({ message: "User created successfully", user: newUser })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" })
    }
}

const login = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if ((!username && !email) || !password) {
            return res.status(400).json({ message: "Username/email and password are required" });
        }

        const existUser = await User.findOne({
            $or: [
                { username },
                { email }
            ]
        })

        if (!existUser) {
            return res.status(404).json({ message: "User not found" })
        }

        const hashPassword = crypto.createHash('sha256').update(password).digest('hex');


        if (hashPassword !== existUser.password) {
            return res.status(401).json({ message: "Invalid password" })
        }

        generateTokens(existUser._id, res)
        return res.status(201).json({ message: "User logged in successfully", user: existUser })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" })
    }
}
export { login }




export const googleAuth = async (req, res) => {
    try {
        // ✅ safety check
        if (!req.user) {
            return res.status(400).json({
                message: "Google authentication failed",
            });
        }

        const googleId = req.user.id;
        const displayName = req.user.displayName;
        const email = req.user.emails?.[0]?.value;
        const profileImage = req.user.photos?.[0]?.value;

        if (!googleId || !email) {
            return res.status(400).json({
                message: "Required Google data missing",
            });
        }
        let user = await User.findOne({
            $or: [{ googleId }, { email }],
        });

        if (user) {
            if (!user.googleId) {
                user.googleId = googleId;
                await user.save();
            }

            generateTokens(user._id, res);

            return res.status(200).json({
                message: "User logged in successfully",
                user,
            });
        }

       
        const usernameBase = email.split("@")[0];
        const username =
            usernameBase + Math.floor(Math.random() * 1000);

        user = await User.create({
            googleId,
            email,
            fullname: displayName,
            username,
            image: profileImage || undefined,
        });

        generateTokens(user._id, res);

        return res.status(201).json({
            message: "User registered successfully",
            user,
        });
    } catch (error) {
        console.log("Google Auth Error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

