const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'ecommerce_db'
});

connection.connect((err) => {

    if(err){
        console.log('Database gagal konek');
    }else{
        console.log('Database berhasil konek');
    }

});

module.exports = connection;