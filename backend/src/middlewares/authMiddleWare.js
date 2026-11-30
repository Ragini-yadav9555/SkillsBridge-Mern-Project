import jwt from "jsonwebtoken";

async function authMiddleware(req, res, next) {
    const token = req.cookies?.token;
    if(!token) {
        return res.status(404).send({
            success: false,
            message: "Token not found!!!"
        })
    }

    const userPayload = jwt.verify(token, process.env.JWT_SECRET);

    if(!userPayload) {
       return res.status(404).send({
            success: false,
            message: "Token not found!!!"
        })
    }

    req.user = userPayload;
    next();
}

export default authMiddleware;