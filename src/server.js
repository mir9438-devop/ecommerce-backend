require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 3000;

async function start() {
    try {
        await sequelize.authenticate();
        console.log('DB Connected.');
        app.listen(PORT, () => console.log(`Server on ${PORT}`));
    } catch (e) {
        console.error('Startup failed:', e);
    }
}

start();
