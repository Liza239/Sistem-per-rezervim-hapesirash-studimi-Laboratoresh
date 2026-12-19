//pika hyrëse e serverit
import 'dotenv/config';
import app from './src/app.js';
import { sequelize } from './src/config/db.config.js';

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET mungon ne .env');
    process.exit(1);
}

try {
    await sequelize.authenticate();
    console.log('Lidhja me databazën u realizua me sukses.');

    await sequelize.sync();
    console.log('Modelet u sinkronizuan me databazën.');

    app.listen(PORT, () =>  {
        console.log('Serveri po punon ne http://localhost:${PORT}');
    });

} catch (err) {
    console.error('Lidhja me databazen dështoi', err.message);
    process.exit(1);
}