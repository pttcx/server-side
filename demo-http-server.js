const http = require('http');

const hostname = 'localhost';
const port = 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/about'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Acout Page\n');
    }else if (req.url === '/contact'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Contact Page\n')
    }else if (register.url === '/api'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        const data = {
            message: 'Hello from API',
            timeStamp: new Date().toISOString()
        }
    }else {
        res.end('Hello, World!\n');
    }

});

server.listen(port, hostname, () => {
    console.log('Server running at http://${hostname}:${port}/')
});