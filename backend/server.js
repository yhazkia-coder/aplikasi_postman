const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_simple'
});

app.post('/login', (req, res) => {
    const { username, email, password } = req.body;
    const sql = 'SELECT * FROM  users WHERE username = ? AND email = ? AND password = ?';

    db.query(sql, [username, email, password], (err, results) =>{
        if (results.length > 0) {
            res.json({ success: true, message: 'Login berhasil!' });
        } else {
            res.status(401).json({ success: false, message: 'Email atau Password tidak valid'});
        } 
    });
});

app.listen(3000, () => console.log('Server berjalan di http://localhost:3000'));