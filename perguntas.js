// Perguntas dos 3 formulários. Para editar uma pergunta, mude o texto aqui.
// Tipos: unica (escolha uma), multipla (várias), nota05 (nota de 0 a 5),
// texto (resposta longa), curto (resposta curta).
// Não mude o "id" de uma pergunta depois que as respostas começarem a chegar.

// Professores (do roteiro do recital). Para incluir ou tirar alguém, edite esta lista.
var PROFESSORES = ["Felipe", "Gabs", "Milo", "Breno", "Matheus", "Davi", "Jeff", "Tiago", "Isabelly", "João", "Amile", "Minoru", "Outro"];

var SIM_NAO = ["Sim", "Não"];
var OPINIAO = "Deixamos este espaço reservado para você dar a sua opinião. Fique em paz: sua resposta ficará segura e não será passada adiante.";

window.RECITAL = {
  nome: "Recital Minorulândia 2026",
  data: "28/11",
  formularios: {
    pais: {
      titulo: "Pais e responsáveis",
      chamada: "Conte como foi assistir ao recital",
      tempo: "3 min",
      perguntas: [
        { id: "nome", tipo: "curto", titulo: "Seu nome", obrig: true },
        { id: "aluno", tipo: "curto", titulo: "Nome do aluno", obrig: true },
        { id: "telefone", tipo: "curto", campo: "tel", titulo: "Telefone", obrig: true },
        { id: "professor", tipo: "multipla", titulo: "Quem é o professor do seu filho ou filha?", ajuda: "Pode marcar mais de um", opcoes: PROFESSORES, obrig: true },
        { id: "nota_recital", tipo: "nota05", titulo: "De 0 a 5, qual a sua nota para o nosso recital?", obrig: true },
        { id: "som", tipo: "nota05", titulo: "De 0 a 5, o que você achou do som?", obrig: true },
        { id: "foodtrucks", tipo: "nota05", titulo: "De 0 a 5, o que você achou dos food trucks?", obrig: true },
        { id: "estrutura", tipo: "nota05", titulo: "De 0 a 5, o que você achou da estrutura?", obrig: true },
        { id: "satisfacao_filho", tipo: "nota05", titulo: "De 0 a 5, quão satisfeito(a) você está com a apresentação do seu filho(a)?", obrig: true },
        { id: "ar_condicionado", tipo: "unica", titulo: "O ar-condicionado estava agradável?", opcoes: SIM_NAO, obrig: true },
        { id: "cansativa", tipo: "unica", titulo: "Na sua opinião, a apresentação foi cansativa?", opcoes: SIM_NAO, obrig: true },
        { id: "cansativa_porque", tipo: "texto", resumo: "Por que acharam cansativa (ou não): sugestões", titulo: "Por quê? Deixe sua sugestão", ajuda: "Opcional" },
        { id: "patrocinadores", tipo: "nota05", titulo: "De 0 a 5, quão interessantes foram os patrocinadores deste ano?", obrig: true },
        { id: "opiniao", tipo: "texto", resumo: "Opinião livre", titulo: OPINIAO, ajuda: "Opcional" }
      ]
    },
    alunos: {
      titulo: "Alunos",
      chamada: "Como foi subir no palco?",
      tempo: "3 min",
      perguntas: [
        { id: "nome", tipo: "curto", titulo: "Seu nome", obrig: true },
        { id: "idade", tipo: "curto", campo: "numero", titulo: "Sua idade", obrig: true },
        { id: "professor", tipo: "multipla", titulo: "Quem é o seu professor?", ajuda: "Pode marcar mais de um", opcoes: PROFESSORES, obrig: true },
        { id: "satisfeito", tipo: "unica", titulo: "Você ficou satisfeito com a sua apresentação?", opcoes: SIM_NAO, obrig: true },
        { id: "satisfeito_porque", tipo: "texto", resumo: "Por que ficaram satisfeitos (ou não) com a apresentação", titulo: "Por quê?", ajuda: "Opcional" },
        { id: "sensacao", tipo: "texto", titulo: "Qual foi a sensação quando você subiu ao palco? E quando desceu?", obrig: true },
        { id: "acolhido", tipo: "unica", titulo: "Você se sentiu acolhido pelos professores e pelo staff?", opcoes: SIM_NAO, obrig: true },
        { id: "nota_recital", tipo: "nota05", titulo: "De 0 a 5, qual a sua nota para o nosso recital?", obrig: true },
        { id: "som", tipo: "nota05", titulo: "De 0 a 5, o que você achou do som?", obrig: true },
        { id: "estrutura", tipo: "nota05", titulo: "De 0 a 5, o que você achou da estrutura?", obrig: true },
        { id: "cansativa", tipo: "unica", titulo: "Diz aí: as apresentações foram cansativas?", opcoes: SIM_NAO, obrig: true },
        { id: "foodtrucks", tipo: "unica", titulo: "Curtiu os food trucks?", opcoes: SIM_NAO, obrig: true },
        { id: "importancia", tipo: "nota05", titulo: "Para você, qual o nível de importância do recital?", obrig: true,
          rotulos: ["0 · Nada importante, não participaria outra vez", "5 · Quero participar de todos"] },
        { id: "opiniao", tipo: "texto", resumo: "Opinião livre", titulo: OPINIAO, ajuda: "Opcional" }
      ]
    },
    patrocinadores: {
      titulo: "Patrocinadores",
      chamada: "Avalie a parceria no recital",
      tempo: "2 min",
      perguntas: [
        { id: "nome", tipo: "curto", titulo: "Seu nome", obrig: true },
        { id: "empresa", tipo: "curto", titulo: "Nome da empresa", obrig: true },
        { id: "infraestrutura", tipo: "nota05", titulo: "De 0 a 5, o que você achou da infraestrutura?", obrig: true },
        { id: "bem_recebido", tipo: "unica", titulo: "Você foi bem recebido(a)?", opcoes: SIM_NAO, obrig: true },
        { id: "espaco_exposicao", tipo: "unica", titulo: "O espaço para exposição correspondeu às suas expectativas?", opcoes: SIM_NAO, obrig: true },
        { id: "retorno", tipo: "unica", titulo: "O retorno do evento foi o esperado?", opcoes: SIM_NAO, obrig: true },
        { id: "retorno_porque", tipo: "texto", resumo: "Por que o retorno foi (ou não) o esperado", titulo: "Por quê?", ajuda: "Opcional" },
        { id: "participaria", tipo: "unica", titulo: "Você participaria do nosso próximo recital?", opcoes: SIM_NAO, obrig: true },
        { id: "opiniao", tipo: "texto", resumo: "Opinião livre", titulo: OPINIAO, ajuda: "Opcional" }
      ]
    }
  }
};
