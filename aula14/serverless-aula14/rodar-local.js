import { createServer } from 'node:http';
import handler from './api/livro-do-dia.js';

const server = createServer((req, res) => {
    const caminho = new URL(req.url, 'http://localhost:3000').pathname;

    if (caminho === '/api/livro-do-dia') {
        const response = {
            status(codigo) {
                res.statusCode = codigo;
                return this;
            },
            json(dados) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(dados));
            }
        };

        handler(req, response);
    } else {
        res.statusCode = 404;
        res.end('Rota nao encontrada: ' + caminho);
    }
});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});