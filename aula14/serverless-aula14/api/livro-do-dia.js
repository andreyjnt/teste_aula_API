const livros = ['Dom Casmurro', 'O Cortiço', 'Vidas Secas'];

export default function handler(req, res) {
    const hoje = new Date().getDate();
    const livro = livros[hoje % livros.length];

    res.status(200).json({
        livro,
        dia: hoje
    });
}