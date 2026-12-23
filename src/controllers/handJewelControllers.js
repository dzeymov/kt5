import HandJewel from "../models/handJewel.js"



class handJewelControllers{
    async create(req,res){
        try {
            const {name, categoryId, price,images,description,userId } = req.body
            const newhandJewel = await handJewel.create({name, categoryId, price,images,description,userId })
            res.status(200).json(newhandJewel)
        } catch (error) {
            res.status(500).json("Ошибка при создании материала: " + error)
        }
    }
    async GetAll(req,res){
        try {
            const handJewel = await HandJewel.find()
            res.status(200).json(handJewel)
        } catch (error) {
            res.status(500).json("Ошибка при выведении материалов: " + error)
        }
    }
    async GetOne(req,res){
        try {
            const {id} = req.params
            const handJewel = await HandJewel.findById(id)
            res.status(200).json(handJewel)
        } catch (error) {
            res.status(500).json("Ошибка при выведении материала: " + error)
        }
    }

    async PatchHandJewel(req,res){
        try {
            const {id} = req.params
            const {name, categoryId, price,images,description,userId } = req.body
            const patchHandJewel = await HandJewel.findByIdAndUpdate(id,{name, categoryId, price,images,description,userId },{new:true})
            if (!patchHandJewel) {
                res.status(404).json({message:"Такого материала не существует"}) 
            }
            res.status(200).json(patchHandJewel)
        } catch (error) {
            res.status(500).json("Ошибка при изменении материала: " + error)
        }
    }

    async DeleteHandJewel(req,res){
        try {
            const {id} = req.params
            const  deleteHandJewel = await HandJewel.findByIdAndDelete(id)
            if (!deleteHandJewel) {
                res.status(404).json({message:"Такого материала не существует"}) 
            }
            res.status(200).json(deleteHandJewel)
        } catch (error) {
            res.status(500).json("Ошибка при удалении материала: " + error)
        }
    }

}

export default new handJewelControllers();
