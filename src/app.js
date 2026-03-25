import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.route.js';
import getDataRouter from './routes/getdata.route.js';
import passport from 'passport'
import {  Strategy as GoogleStrategy} from 'passport-google-oauth20';
import { config } from './config/config.js';
const app = express();
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize())

passport.use(new GoogleStrategy({
    clientID: config.CLIENT_ID,
    clientSecret:config.CLIENT_SECRET,
    callbackURL:"http://localhost:4000/api/auth/google/auth/callback",
    scope: ["profile", "email"],
    accessType: "offline",
    prompt: "select_account",
}, (accessToken, refreshToken, profile, done) => {
    return done(null, profile)
}))
app.use("/api/auth", authRouter);
app.use("/api/data", getDataRouter);


export default app;