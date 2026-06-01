const express = require('express');
const bcrypt = require('bcrypt');

const router = express.Router();

const db = require('../config/db');

/* LOGIN PAGE */

router.get('/login', (req, res) => {
    res.render('login');
});

/* REGISTER PAGE */

router.get('/register', (req, res) => {
    res.render('register');
});

/* REGISTER PROCESS */

router.post('/register', async (req, res) => {

    const { name, email, password } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);

    const sql = `
        INSERT INTO users(name,email,password)
        VALUES(?,?,?)
    `;

    db.query(sql,[name,email,hashPassword],(err,result)=>{

        if(err){
            console.log(err);
            return res.send('Register gagal');
        }

        res.redirect('/login');

    });

});

/* LOGIN PROCESS */

router.post('/login', (req, res) => {

    const { email, password } = req.body;

    const sql = `
        SELECT * FROM users
        WHERE email = ?
    `;

    db.query(sql,[email], async (err,result)=>{

        if(err){
            console.log(err);
            return res.send('Login gagal');
        }

        if(result.length > 0){

            const user = result[0];

            const match = await bcrypt.compare(
                password,
                user.password
            );

            if(match){

                req.session.user = user;

                res.redirect('/');

            }else{

                res.send('Password salah');

            }

        }else{

            res.send('Email tidak ditemukan');

        }

    });

});

/* LOGOUT */

router.get('/logout', (req, res) => {

    req.session.destroy((err)=>{

        if(err){
            console.log(err);
            return res.send('Logout gagal');
        }

        res.redirect('/login');

    });

});

module.exports = router;