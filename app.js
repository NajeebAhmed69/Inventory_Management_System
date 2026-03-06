require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');

connectDB();
const authRoutes =  require('./routes/authRoutes')
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/products', require('./routes/productRoutes'));
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
    console.log('Server running on port 5000');
});
