const express=require('express');
const mainController=require('../Controller/main.Controller');
const router=express.Router();
router.get('/',mainController.main);
module.exports=router;