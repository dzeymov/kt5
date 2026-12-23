class Admin{
    checkAdmin(req,res, next){
        if (req.user.role !== "admin") {
            return res.status(403).json({meessage:"Доступ только для Администратора"})
        }

        next()
    }
}


export default new Admin();