const http = require('http');
const router = require('./routes/userRoutes');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    router(req, res);
});

server.listen(PORT, () => {
    console.log(`Server khdam f http://localhost:${PORT}`);
});
