const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8000 ;
const data = require('./data.json');

app.set("view engine" , "ejs");
app.set('views', path.join(__dirname, 'views'));


app.get('/data' , (req , res) => {
    return res.json(data);
});

app.get('/about' , (req , res) => {
    return res.json()
});


{/* process.env.port is not neccassary but's it's good practice */}
app.listen(PORT , () => {
    console.log(`Server started at PORT:${PORT}`);
});