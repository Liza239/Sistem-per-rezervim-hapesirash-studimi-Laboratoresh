// pika hyrëse e serverit
import 'dotenv/config';
import app from './src/app.js';

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET mungon në .env');
  process.exit(1);
}

const server = app.listen(PORT, () => {
  console.log(`Serveri po punon në http://localhost:${PORT}`);
});

// porti i zënë ose gabim tjetër gjatë nisjes
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Porti ${PORT} është i zënë. Mbyll procesin tjetër ose ndrysho PORT në .env.`);
  } else {
    console.error('Serveri dështoi të niset:', err.message);
  }
  process.exit(1);
});

// gabime të papritura: i shfaq në terminal në vend që të mbyllet pa shpjegim
process.on('unhandledRejection', (err) => {
  console.error('Gabim i pakapur (promise):', err);
});

process.on('uncaughtException', (err) => {
  console.error('Gabim i pakapur:', err);
  process.exit(1);
});