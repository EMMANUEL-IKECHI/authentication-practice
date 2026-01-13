import jwt from "jsonwebtoken";

export function authMiddleware (secret) {
    return (req, res, next) => {
        const authHeader = req.headers.authorization;
        const token = authHeader?.split(" ")[1];

        if (!token) return res.sendStatus(401);

        try {
            req.user = jwt.verify(token, secret);
            next();
        } catch {
            res.sendStatus(403);
        }
    };
}