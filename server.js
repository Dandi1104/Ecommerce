require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const path = require('path');

const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();

const server = http.createServer(app);

const io = new Server(server);

/* REALTIME VISITOR */

let visitors = 0;

io.on('connection',(socket)=>{

    visitors++;

    console.log('User Connected');

    io.emit('visitorUpdate',visitors);

    socket.emit(
        'welcome',
        'Welcome To DandiStore'
    );

    socket.on('disconnect',()=>{

        visitors--;

        io.emit(
            'visitorUpdate',
            visitors
        );

    });

});

/* MIDDLEWARE */

app.use(bodyParser.urlencoded({
    extended:true
}));

app.use(express.static(
    path.join(__dirname,'public')
));

app.use('/uploads',
express.static('public/uploads'));

app.use(session({
    secret:'ecommerce-secret',
    resave:false,
    saveUninitialized:true
}));

/* VIEW ENGINE */

app.set('view engine','ejs');

/* ROUTES */

app.use('/',authRoutes);
app.use('/',productRoutes);
app.use('/',cartRoutes);

/* Payment */
const paymentRoutes =
require('./routes/paymentRoutes');

app.use('/',paymentRoutes);

/* SERVER */

server.listen(3000,()=>{

    console.log(
    'Server Running http://localhost:3000'
    );


    
});