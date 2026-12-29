import express from 'express';
imoprt bodyParser from 'body-parser';
import pg from 'pg';

app.use(bodyParser.json());
const port = 3000;

const db=new pg.Client({
    user: 'world',
    host: 'localhost',
    database: 'postgres',
    password: '123',
    port: 5432
});
db.connect();
db.query('SELECT * FROM country', (err, res) => {
    if (err) {
        console.error(err);
    } else {
        console.log(res.rows);
    }
});

const app = express();


app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});     

