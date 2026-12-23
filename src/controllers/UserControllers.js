import User from "../models/User.js";
import passwordService from "../services/passwordServices.js"
import tokenService from "../services/tokenServices.js"

class AuthController {
  async register(req, res) {
    try {
      const { firstName, lastName, email, password, avatar, role } = req.body;

      if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ message: "Заполните все поля" });
      }

      const condidate = await User.findOne({ email });

      if (condidate) {
        return res.status(400).json({ message: "Email занят" });
      }

      const hashPassword = await passwordService.hashPassword(password);

      const user = await User.create({
        firstName,
        lastName,
        email,
        password: hashPassword,
        avatar,
        role: "user",
      });

      const token = tokenService.generateToken(user._id);

      res.status(200).json({
        token,
        user: {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
        },
      });
    } catch (err) {
      res.status(500).json("Ошибка при регистрации");
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email  и пароль обязательны" });
      }

      const user = await User.findOne({ email }).select("+password");

      if (!user) {
        return res.status(400).json({ message: "Неверные данные" });
      }

      const ok = await passwordService.comparePassword(password, user.password);

      if (!ok) {
        return res.status(400).json({ message: "Неверные данные" });
      }

      const token = tokenService.generateToken(user._id);

      res.json({
        token,
        user: {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
        },
      });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при авторизации: " + err });
    }
  }

  async getMe(req , res){
    const {_id , firstName , lastName , email , avatar , role} = req.user 

    res.json({id: _id , firstName , lastName , email , avatar , role})
  }

  async patch(req,res){
          try {
              const {id} = req.params
              const {firstName,lastName,email,password,avatar,role} = req.body
              const patchHandJewel = await HandJewel.findByIdAndUpdate(id,{name, categoryId, price,images,description,userId },{new:true})
              if (!patchHandJewel) {
                  res.status(404).json({message:"Такого материала не существует"}) 
              }
              res.status(200).json(patchHandJewel)
          } catch (error) {
              res.status(500).json("Ошибка при изменении материала: " + error)
          }
  }

  async delete(req,res){
    try {
      const {id} = req.params
    const userDel = await User.findByIdAndDelete(id)
    if (!userDel) {
      res.status(404).json("Такого пользователя не существует")
    }
    res.status(200).json("Пользователь удален")
    } catch (error) {
      res.status(500).json("ошибка при удалении товара")
    }
  }

}

export default new AuthController();