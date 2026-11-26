const http = require('http');

const PORTA = 3000;

const servidor = http.createServer((req, res) => {
  // 2. Mostra método e rota de cada requisição
  console.log(`Método: ${req.method} Rota: ${req.url}`);

  // 3. Rota /status -> 200 com JSON
  if (req.url === '/status') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ servidor: 'online' }));
  } else {
    // 4. Qualquer outra rota -> 404 com mensagem de erro
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ erro: 'Página não encontrada' }));
  }
});

servidor.listen(PORTA, () => {
  console.log(`Sentinela ativo! Rodando em http://localhost:${PORTA}`);
});