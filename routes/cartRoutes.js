const express = require('express');
const router = express.Router();
const db = require('../config/db');
const isLogin = require('../middleware/auth');

router.post('/add-to-cart/:id',isLogin,(req,res)=>{

    const user_id = req.session.user.id;
    const product_id = req.params.id;

    const sql = `
        INSERT INTO carts(user_id,product_id,quantity)
        VALUES(?,?,1)
    `;

    db.query(sql,[user_id,product_id],(err,result)=>{

        if(err){
            console.log(err);
        }

        res.redirect('/cart');

    });

});

router.get('/cart',isLogin,(req,res)=>{

    const sql = `
    SELECT carts.id,
    products.name,
    products.price,
    products.image,
    carts.quantity

    FROM carts

    JOIN products
    ON carts.product_id = products.id

    WHERE carts.user_id = ?
    `;

    db.query(sql,[req.session.user.id],(err,result)=>{

        res.render('cart',{
            cart:result,
            user:req.session.user
        });

    });

});

router.get('/delete-cart/:id',(req,res)=>{

    const sql = `
        DELETE FROM carts
        WHERE id = ?
    `;

    db.query(sql,[req.params.id],()=>{
        res.redirect('/cart');
    });

});

module.exports = router;