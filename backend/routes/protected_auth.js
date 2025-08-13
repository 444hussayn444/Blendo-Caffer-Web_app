import jwt from "jsonwebtoken"


// get the token from headers and return it 
async function get_token_first(req) {
    const auth_token = req.headers.authorization;
    if (auth_token && auth_token.startsWith("Bearer ")) {
        const token = auth_token.split(' ')[1]
        return token
    }
    return null
}
// check if there's token middleware
export async function protected_auth(req, res, next) {
    try {
        const token = await get_token_first(req)

        if (!token) {
            return res.status(400).json({
                msg: "You must login first"
            })
        }

        const decoded = jwt.verify(token, process.env.PRIVATE_KEY);

        req.user = decoded
        next()

    } catch (error) {
        console.log(error)
        return res.status(401).json({
            msg: "Invalid Token Or Expired"
        })
    }

}