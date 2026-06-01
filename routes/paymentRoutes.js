const express = require('express');

const router = express.Router();

const midtransClient =
require('midtrans-client');

const snap = new midtransClient.Snap({

    isProduction:false,

    serverKey:
    process.env.MIDTRANS_SERVER_KEY,

    clientKey:
    process.env.MIDTRANS_CLIENT_KEY

});

router.get('/checkout',
(req,res)=>{

    res.render('checkout');

});

router.post('/checkout',
async(req,res)=>{

    const orderId =
    'ORDER-'+Date.now();

    const amount =
    req.body.total;

    const parameter = {

        transaction_details:{

            order_id:orderId,

            gross_amount:
            amount

        },

        credit_card:{
            secure:true
        },

        customer_details:{
            first_name:
            req.session.user.name,

            email:
            req.session.user.email
        }

    };

    try{

        const transaction =
        await snap.createTransaction(
            parameter
        );

        res.json({
            token:
            transaction.token
        });

    }catch(error){

        console.log(error);

    }

});

module.exports = router;