import dados from "../models/dados.js";
const { personagens } = dados;

const getAllPersonagens = (req, res) => {
  const resultado = personagens;

  res.status(200).json({
    total: resultado.length,
    personagens: resultado,
  });
};

const getPersonagensById = (req, res) => {
  let id = parseInt(req.params.id);

  const personagem = personagens.find((p) => p.id === id);

  res.status(200).json({
    sucess: true,
    personagem: personagem,
  });
};

const createPersonagens = (req, res) => {
  const { id, nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body;

  if (!nome || !tipo) {
    return res.status(400).json({
      sucess: false,
      message: "Nome e tipo são obrigatórios!",
    });
  }
  const novoPersonagem = {
    id: personagens.length + 1,
    nome: nome,
    tipo: tipo,
    anoFabricacao: anoFabricacao,
    cor: cor,
    quantidadeEstoque: quantidadeEstoque
  };
  personagens.push(novoPersonagem);

  res.status(201).json({
    sucess: true,
    messagem: "Personagem cadastrado com sucesso!",
    personagem: novoPersonagem,
  });
};

const deletePersonagens = (req, res) => {
  let id = parseInt(req.params.id);

  const personagemParaRemover = personagens.find((p) => p.id === id);

  if (!personagemParaRemover) {
    return res.status(404).json({
      sucess: false,
      message: `Esse Personagem  não existe, ${id}`,
    });
  }

  const personagensFiltrados = personagens.filter((personagem) => personagem.id !== id);

  personagens.splice(0, personagens.length, ...personagensFiltrados);

  res.status(200).json({
    sucess: true,
    message: "O personagem foi removido com sucesso",
    PersonagemRemovido: personagemParaRemover,
  });
};

const updatePersonagem = (req, res) => {

  const id = parseInt(req.params.id);
  const {nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body;
  const idParaEditar = id;

  if(isNaN(idParaEditar)){
    return res.status(400).json({
      sucess: false,
      message: "O id deve ser um número válido!"
    })
  }

const personagemExistente = personagens.find(personagem => personagem.id === idParaEditar);

if(!personagemExistente) {
  return res.status(404).json({
    sucess: false,
    message: `Personagem com Id: ${id} não existe.`
  })
}

const personagensAtualizados = personagens.map(personagem => personagem.id === idParaEditar ? {
  ...personagem,
  ...(nome && {nome}),
  ...(tipo && {tipo}),
  ...(anoFabricacao && {anoFabricacao: parseInt (anoFabricacao)})
} : personagem)

personagens.splice(0, personagens.length, ...personagensAtualizados);

const personagemNovo = personagens.find(personagem => personagem.id === idParaEditar);

res.status(200).json({
  sucess: true,
  message: `Dados do Personagem ID ${idParaEditar}atualizado com sucesso!`,
  personagem: personagemNovo
})
}
export { getAllPersonagens, getPersonagensById, createPersonagens, deletePersonagens, updatePersonagem };
