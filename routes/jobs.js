// rotas para inserir, listar, atualizar e excluir vagas

const express = require('express');
const router = express.Router();
const Job = require('../models/Job');




// Rota para criar uma nova vaga
router.post('/add', async (req, res) => {
    const { title, description, salary, company, email, new_job } = req.body;

    try {
        const newJob = await Job.create({ title, description, salary, company, email, new_job });
        res.status(201).redirect('/'); // Define o status 201 e redireciona para a página inicial
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar a vaga' });
    }
});

//rota para detalhar uma vaga


router.get('/view/:id', (req, res) => Job.findOne({
    where: { id: req.params.id }
}).then(job => {
    if (!job) {
        return res.status(404).json({ error: 'Vaga não encontrada' });
    }
    res.render('view', { job });
}).catch(error => {
    res.status(500).json({ error: 'Erro ao buscar a vaga' });
}));




/*router.get('/view/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const job = await Job.findById(id);
        if (!job) {
            return res.status(404).json({ error: 'Vaga não encontrada' });
        }
        res.render('view', { job });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar a vaga' });
    }
});*/


//rota para adicionar uma nova vaga
router.get('/add', (req, res) => {
    res.render('add');
});

//exportando as rotas
module.exports = router;




