import jwt from 'jsonwebtoken'
import { config } from '../config/config.js'
const authMiddleware = (req, res, next)=>{
    try {
        const token = req.cookies?.accessToken;
        if(!token){
            return res.status(401).json({message:"Unauthorized"})
        }

        const decodedToken = jwt.verify(token, config.JWT_ACCESS_TOKEN_SECRET_KEY);
        req.user = decodedToken;
        next();
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export default authMiddleware;