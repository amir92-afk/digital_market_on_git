const express=require('express');
const router=express.Router();
const {check}=require('express-validator');
const authController=require('../Controller/Auth.Controller');
router.post('/signup',check('email').isEmail().withMessage('invalid email').trim(),authController.postSignup);
router.post('/login',check('email').isEmail().withMessage('invalid email').trim(),authController.postLogin);
module.exports=router;