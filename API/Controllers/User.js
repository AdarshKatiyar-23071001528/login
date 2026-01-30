import { User } from '../Models/User.js';
import bcrypt from 'bcryptjs';
export const register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({email});
        if(user) return res.json({message:"User already registered",success:false});
        const hashPass = await bcrypt.hash(password,10);
         user = await User.create({
            name, email, password: hashPass
        });

        res.json({ message: "User Register Successfully", success: true ,user});
    } catch (err) {
        res.json({ message: "DataBase Error" });
    }
}
export const login = async(req,res) =>{
    const {email,password} = req.body;
    try {
        let user = await User.findOne({email});
        if(!user){
            return res.json({message:"User Not Register", success:false})
        }
        else{
            const vaildPass = await bcrypt.compare(password,user.password);
            if(!vaildPass) return res.json({message:"Invaild Credential",success:false})
            res.json({message:`welcome ${user.name}`, success:true, user})
        }
    } catch (error) {
        res.json({message:error.message,success:false});
    }
}
export const allUser = async(req,res) => {
    try {
        let users = await User.find().sort({createdAt:-1});
        res.json(users);
    } catch (error) {
        res.json({message:error.message,success:false});
    }
}

export const profile = async (req,res) =>{
    res.json({user:req.user})
}