import mongoose from "mongoose"

export default async function connectDB() {
    try {
        await mongoose.connect("mongodb://localhost:27017/handJewel");
        console.log("Успешное подключение к БД");
        
    } catch (error) {
        console.log("Ошибка при подключении к БД: " + error);
        process.exit(1)
    }
}