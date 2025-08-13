import express from "express"
import { login, register, reset_password_checker, reset_password_conformation, code_conformation } from "../controllers/auth.controllers.js"
import { protected_auth } from "./protected_auth.js"


const router = express.Router()

// all routes with post request - AUTHANTICATION ROUTES
router.post("/register", register)
router.post("/login", login)
router.post("/reset/password", reset_password_checker);
router.post("/reset/password-code", code_conformation)
router.post("/reset/password-conformation", reset_password_conformation);


export default router