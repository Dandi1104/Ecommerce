const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/checkout',(req,res)=>{

    res.render('checkout');

});

module.exports = router;