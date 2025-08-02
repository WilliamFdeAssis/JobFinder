
/* configurando o servidor */
const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const app = express();
const bodyParser = require('body-parser');
const db = require('./db/connection'); // Importando a conexão com o banco de dados
const Job = require('./models/Job'); // Importando o modelo e os dados Job
const port = 3000;
const moment = require('moment');
const Sequelize = require('sequelize');
const Op = Sequelize.Op;

// Configurando o Express para usar o Handlebars como template engine
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// Configurando o Handlebars como template engine
app.engine('handlebars', exphbs.engine({
    defaultLayout:'main',
    helpers:{
        FormatDate:(date)=>{
            return moment(date).format('DD/MM/YYYY')
        }
    }
}));


app.set('view engine','handlebars')

// Configurando o diretório de views
app.set('views', path.join(__dirname, 'views'));

// Configurando o diretório de arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));


app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});

/*//body parser
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());*/


//db connection
db.authenticate()
  .then(() => {
    console.log('Conexão com o banco de dados estabelecida com sucesso.');
  })
  .catch(err => {
    console.error('Não foi possível conectar ao banco de dados:', err);
  });



  

//configurando a rota
app.get('/', (req, res) => {
// Rota para a página inicial
// Renderizando a página inicial com as vagas disponíveis

//criando a variavel search de busca
let search = req.query.job;

if(!search){

  // Buscando todas as vagas do banco de dados e ordenando por data de criação

  Job.findAll({ order: [['createdAt', 'DESC']] })
    .then(jobs => {
      res.render('index', { jobs });
    })
    .catch(err => {
      console.error('Erro ao buscar vagas:', err);
      res.status(500).send('Erro ao buscar vagas');
    });

} else {

  // Buscando vagas que correspondem ao termo de busca
  Job.findAll({
    where: {
      title: {
        [Op.like]: `%${search}%`
      }
    },
    order: [['createdAt', 'DESC']]
  })
    .then(jobs => {
      res.render('index', { jobs, search });
    })
    .catch(err => {
      console.error('Erro ao buscar vagas:', err);
      res.status(500).send('Erro ao buscar vagas');
    });
  }

});


// Importando as rotas
const jobRoutes = require('./routes/jobs');

// Usando as rotas
app.use('/jobs', jobRoutes);