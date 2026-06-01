const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/admin/dashboard',(req,res)=>{

    db.query('SELECT * FROM products',(err,result)=>{

        res.render('admin/dashboard',{
            products:result
        });

    });

});

module.exports = router;