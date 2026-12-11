//pika hyrëse e serverit

import app from './src/app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Serveri po punon ne http://localhost:${PORT}`);
});
