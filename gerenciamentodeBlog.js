// insertOne: insere um único documento na coleção 'usuarios'
db.usuarios.insertOne({
  "_id": ObjectId("..."),
  "nome": "João Silva",
  "email": "joao@email.com",
  "data_cadastro": ISODate("2026-02-22")
})
// insercao de usuarios
db.usuarios.insertMany([
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60001"), 
    nome: "Juan do Monte Pereira", 
    email: "juan@email.com", 
    data_cadastro: new Date("2026-02-10") 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60002"), 
    nome: "Denis", 
    email: "denis@email.com", 
    data_cadastro: new Date("2026-02-12") 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60003"), 
    nome: "Maria Fernanda", 
    email: "maria@email.com", 
    data_cadastro: new Date("2026-02-15") 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60004"), 
    nome: "Carlos Silva", 
    email: "carlos@email.com", 
    data_cadastro: new Date("2026-02-18") 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60005"), 
    nome: "Ana Sousa", 
    email: "ana@email.com", 
    data_cadastro: new Date("2026-02-20") 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60006"), 
    nome: "Lucas Mendes", 
    email: "lucas@email.com", 
    data_cadastro: new Date("2026-02-21") 
  }
])

// insertOne: insere um único documento na coleção 'categorias'
db.categorias.insertOne({
  "_id": ObjectId("..."),
  "nome": "Tecnologia",
  "descricao": "Posts sobre desenvolvimento e infraestrutura"
})
//inserindo categorias
// insertMany: insere vários documentos na coleção 'categorias'
db.categorias.insertMany([
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60011"), 
    nome: "Desenvolvimento Python", 
    descricao: "Postagens sobre FastAPI, padrões de projeto e programação." 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60012"), 
    nome: "Sistemas Operacionais", 
    descricao: "Tudo sobre distribuições Linux, como o Fedora, e configurações." 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60013"), 
    nome: "Banco de Dados", 
    descricao: "Discussões sobre SQL, modelagem e integração com DAO." 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60014"), 
    nome: "Redes e Infraestrutura", 
    descricao: "Cálculos de IP, sub-redes e arquitetura de computadores." 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60015"), 
    nome: "Ciência de Dados", 
    descricao: "Machine learning, árvores de decisão e análise espacial." 
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60016"), 
    nome: "Projetos Locais", 
    descricao: "Iniciativas e mapeamentos focados na região de Picos." 
  }
])


// insertOne: insere um único documento na coleção 'comentarios'
db.comentarios.insertOne({
  "_id": ObjectId("..."),
  "texto": "Excelente artigo sobre o assunto!",
  "data": ISODate("2026-02-22"),
  "usuario_id": ObjectId("..."), // Referência ao usuário
  "categoria_id": ObjectId("...") 
})
//inserindo comentarios
// insertMany: insere vários documentos na coleção 'comentarios'
db.comentarios.insertMany([
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60021"), 
    texto: "A integração das rotas da API com o banco ficou bem mais fácil de testar usando o Thunder Client.", 
    data: new Date("2026-02-22"), 
    usuario_id: ObjectId("60d5ec49f1b2c3d4e5f60001"),
    categoria_id: ObjectId("60d5ec49f1b2c3d4e5f60011") // Python
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60022"), 
    texto: "Excelente explicação sobre as máscaras de sub-rede /29 e /30, me ajudou bastante no cálculo de hosts.", 
    data: new Date("2026-02-22"), 
    usuario_id: ObjectId("60d5ec49f1b2c3d4e5f60002"), // Denis
    categoria_id: ObjectId("60d5ec49f1b2c3d4e5f60014") // Redes
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60023"), 
    texto: "Estou processando os dados do OpenStreetMap e extraindo as rotas. Artigo muito útil!", 
    data: new Date("2026-02-22"), 
    usuario_id: ObjectId("60d5ec49f1b2c3d4e5f60001"), // Juan
    categoria_id: ObjectId("60d5ec49f1b2c3d4e5f60016") // Projetos Locais
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60024"), 
    texto: "Alguém tem alguma dica específica para otimizar pacotes no Fedora?", 
    data: new Date("2026-02-22"), 
    usuario_id: ObjectId("60d5ec49f1b2c3d4e5f60004"), // Carlos
    categoria_id: ObjectId("60d5ec49f1b2c3d4e5f60012") // Sistemas Operacionais
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60025"), 
    texto: "Implementar a lógica de DAO em Python economizou muito tempo na estrutura do meu código no IFPI.", 
    data: new Date("2026-02-22"), 
    usuario_id: ObjectId("60d5ec49f1b2c3d4e5f60003"), // Maria
    categoria_id: ObjectId("60d5ec49f1b2c3d4e5f60013") // Banco de Dados
  },
  { 
    _id: ObjectId("60d5ec49f1b2c3d4e5f60026"), 
    texto: "Ainda tenho dúvidas sobre como calcular a Entropia para o Índice Gini. Podem fazer um post focado nisso?", 
    data: new Date("2026-02-22"), 
    usuario_id: ObjectId("60d5ec49f1b2c3d4e5f60005"), // Ana
    categoria_id: ObjectId("60d5ec49f1b2c3d4e5f60015") // Ciência de Dados
  }
])

// aggregate: executa um pipeline de agregação na coleção 'categorias'
db.categorias.aggregate([
  {
    // $lookup: junta documentos de 'comentarios' que possuem categoria_id = _id de 'categorias'
    $lookup: {
      from: "comentarios",
      localField: "_id",
      foreignField: "categoria_id",
      as: "comentarios_relacionados"
    }
  },
  {
    // $project: seleciona campos e calcula derivados
    $project: {
      nome: 1,
      descricao: 1,
      // $size: retorna o tamanho do array 'comentarios_relacionados'
      quantidade_comentarios: { $size: "$comentarios_relacionados" }
    }
  }
])

//exemplo de crud para collection usuarios
// READ: listar usuários (retorna nome e email)
db.usuarios.find({}, { nome: 1, email: 1 })
// insertOne: insere um único usuário
db.usuarios.insertOne({ nome: "Maria", email: "maria@email.com" })

// updateOne: atualiza o primeiro documento que corresponde ao filtro
db.usuarios.updateOne({ _id: ObjectId("60d5ec49f1b2c3d4e5f60001") }, { $set: { email: "novo@email.com" } })

// deleteOne: remove o primeiro documento que corresponde ao filtro
db.usuarios.deleteOne({ _id: ObjectId("60d5ec49f1b2c3d4e5f60022") })

// aggregate: obtém usuários com seus comentários
db.usuarios.aggregate([

  {

    // $lookup: junta comentários cujo usuario_id = _id do usuário
    $lookup: {

      from: "comentarios",

      localField: "_id",

      foreignField: "usuario_id",

      as: "meus_comentarios"

    }

  },

  {

    // $project: seleciona e transforma campos do resultado
    $project: {

      nome: 1,

      email: 1,

      // $size: conta o total de comentários do usuário
      total_comentarios: { $size: "$meus_comentarios" },

      historico_comentarios: {

        // $map: itera sobre 'meus_comentarios' e transforma cada item
        $map: {

          input: "$meus_comentarios",

          as: "comentario",

          in: {

            data: "$$comentario.data",

            categoria_id: "$$comentario.categoria_id"

          }

        }

      }

    }

  }

])


//crud para comentarios
// READ: listar comentários (retorna texto e data)
// find: lista comentários armazenados
db.comentarios.find({}, { texto: 1, data: 1 })
// insertOne: insere um novo comentário
db.comentarios.insertOne({

  texto: "Muito bom!",

  data: new Date(),

  usuario_id: ObjectId("ID_DO_USUARIO_AQUI"),

  categoria_id: ObjectId("ID_DA_CATEGORIA_AQUI")

})

// updateOne: edita campos do comentário
db.comentarios.updateOne({ _id: ObjectId("60d5ec49f1b2c3d4e5f60024") }, { $set: { texto: "Texto editado" } })

// deleteOne: remove um comentário pelo _id
db.comentarios.deleteOne({ _id: ObjectId("60d5ec49f1b2c3d4e5f60022") })

// aggregate: enriquece comentários com dados de usuário e categoria
db.comentarios.aggregate([
  {

    $lookup: {
    // $lookup: adiciona informações do usuário autor do comentário

      from: "usuarios",

      localField: "usuario_id",

      foreignField: "_id",

      as: "usuario_info"

    }

  },

  {

    $lookup: {
    // $lookup: adiciona informações da categoria relacionada

      from: "categorias",

      localField: "categoria_id",

      foreignField: "_id",

      as: "categoria_info"

    }

  },

  { $unwind: "$usuario_info" },
  // $unwind: transforma arrays em documentos individuais

  { $unwind: "$categoria_info" },

  {

    $project: {
    // $project: escolhe e renomeia campos de saída

      texto: 1,

      data: 1,

      "usuario": "$usuario_info.nome",

      "categoria": "$categoria_info.nome"

    }

  }

])

//crud pra categorias
// find: lista categorias existentes
// READ: listar categorias (retorna nome e descricao)
db.categorias.find({}, { nome: 1, descricao: 1 })

db.categorias.insertOne({ nome: "Tecnologia", descricao: "Artigos tech" })

// insertOne: insere uma nova categoria
db.categorias.updateOne({ _id: ObjectId("60d5ec49f1b2c3d4e5f60011") }, { $set: { nome: "Inovação" } })

// updateOne: altera o nome da categoria pelo _id
db.categorias.deleteOne({ _id: ObjectId("60d5ec49f1b2c3d4e5f60015") })

// deleteOne: remove uma categoria pelo _id
// aggregate: lista categorias com quantidade de comentários relacionados
db.categorias.aggregate([
  {
    // $lookup: junta comentários por categoria
    $lookup: {
      from: "comentarios",
      localField: "_id",
      foreignField: "categoria_id",
      as: "comentarios_relacionados"
    }
  },
  {
    // $project: seleciona campos e calcula a quantidade de comentários
    $project: {
      nome: 1,
      descricao: 1,
      // $size: quantidade de comentários por categoria
      quantidade_comentarios: { $size: "$comentarios_relacionados" }
    }
  }
])
