import express from 'express';
import { allUser, login, profile, register } from '../Controllers/User.js';

const router = express.Router();
// register user
router.post('/register',register);
//login
router.post('/login',login);
//all User
router.get("/allUser",allUser);
//prfike
router.get("/profile",profile);
export default router;