const express = require('express');
const cors = require('cors');
const path = require('path');
const i18n = require('./config/i18n');

const app = express();

app.use(i18n.init);

const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const encryptMw = require('./middleware/encryptionMiddleware');
const errorHandler = require('./middleware/errorMiddleware');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static images
app.use('/public', express.static(path.join(__dirname, '../public')));


// global encryption
// Uncomment the line below if you want encrypted responses
// app.use(encryptMw);


app.use('/api/auth', authRoutes);
app.use('/api', categoryRoutes);
app.use('/api/products', productRoutes);

app.get('/', (req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);

module.exports = app;
