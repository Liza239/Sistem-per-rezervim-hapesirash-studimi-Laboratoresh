//pika hyrëse e serverit
import 'dotenv/config';
import app from './src/app.js';

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET mungon ne .env');
    process.exit(1);
}

const server = app.listen(PORT, () => {
    console.log('Serveri po punon ne http://localhost:${PORT}')
})

// port i zene ose gabim tjeter gjate nisjes
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Porti ${PORT} është i zënë. Mbyll procesin tjetër ose ndrysho PORT në .env.`);
    } else {
        console.log('Serveri deshtoi te niset:', err.message);
    }
    process.exit(1);
});