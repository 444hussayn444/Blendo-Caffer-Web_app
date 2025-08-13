import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import router from "./routes/routes.js";

// initialize the expres application
const app = express();

// laod the data from .env file
dotenv.config({
    path: "./.env"
})

// to accept json
app.use(express.json());

// cross origin allow all
app.use(cors({
    origin: "*"
}))

// use all routes
app.use("/api", router)

const port = process.env.PORT || 5000

// run the server
app.listen(port, () => {
    console.log(`App is running on port http://localhost:${port}`);

})
