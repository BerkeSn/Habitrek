const express = require('express');
const cors = require('cors');
const db = require('./models/index');
require('dotenv').config();

// Route dosyalarını çağır


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// Route dosyalarını kullan.

const authRoutes = require("./routes/authRoute");
app.use("/api/auth", authRoutes);

const userRoutes = require("./routes/userRoute");
app.use("/api/user", userRoutes);

const categoryRoutes = require('./routes/categoryRoute');
app.use('/api/category', categoryRoutes);

app.get('/', (req,res)=>{
    res.send('Habitrek API is ready');
})

const PORT = process.env.PORT;

db.sequelize.sync({alter:true}).then(()=>{
    console.log('Veritabanı Senkronize');
    app.listen(PORT, ()=>{
        console.log('Server is running');
    })
})