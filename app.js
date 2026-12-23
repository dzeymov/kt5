import express from "express";
import path from "path";

import fileUpload from "express-fileupload"
import { fileURLToPath } from "url";
import categoryRoutes from "./src/routes/CategoryRoutes.js";
import userRouter from "./src/routes/userRoutes.js";
import handJewejRoutes from "./src/routes/handJewejRoutes.js";

import cors from "cors"

import connectDB from "./src/config/db.js";



const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)


const app = express();
app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname,"uploads")))
app.use(cors())
connectDB();

app.use("/api/hj" , handJewejRoutes )
app.use("/api/user" , userRouter )
app.use("/api/category" , categoryRoutes )



const PORT = 5000;

app.listen(PORT, () => {
  console.log("Сервер успешно запущен: " + PORT);
});
