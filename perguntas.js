// Perguntas dos 3 formulários. Para editar uma pergunta, mude o texto aqui.
// Tipos: unica (escolha uma), multipla (várias), nota5 (estrelas 1–5),
// emoji5 (carinhas 1–5), nps (0–10), texto (resposta longa), curto (resposta curta).
// Não mude o "id" de uma pergunta depois que as respostas começarem a chegar.
// Professores (do roteiro do recital). Para incluir ou tirar alguém, edite esta lista.
var PROFESSORES = ["Felipe", "Gabs", "Milo", "Breno", "Matheus", "Davi", "Jeff", "Tiago", "Isabelly", "João", "Amile", "Minoru", "Outro"];

window.RECITAL = {
  nome: "Recital Minorulândia 2026",
  data: "28/11",
  formularios: {
    pais: {
      titulo: "Pais e responsáveis",
      chamada: "Conte como foi assistir ao recital",
      tempo: "3 min",
      perguntas: [
        { id: "ato", tipo: "unica", titulo: "Qual ato você assistiu?", opcoes: ["1º ato · 13h", "2º ato · 17h", "Os dois"], obrig: true },
        { id: "professor", tipo: "multipla", titulo: "Quem é o professor do seu filho ou filha?", ajuda: "Pode marcar mais de um", opcoes: PROFESSORES, obrig: true },
        { id: "nota_geral", tipo: "nota5", titulo: "Que nota você dá para o recital?", obrig: true },
        { id: "nps", tipo: "nps", titulo: "De 0 a 10, quanto você indicaria a Minorulândia para um amigo?", obrig: true },
        { id: "apresentacao_filho", tipo: "nota5", titulo: "A apresentação do seu filho ou filha", obrig: true },
        { id: "organizacao", tipo: "nota5", titulo: "Organização e pontualidade", obrig: true },
        { id: "som_luz", tipo: "nota5", titulo: "Som e iluminação", obrig: true },
        { id: "local", tipo: "nota5", titulo: "Local e conforto", obrig: true },
        { id: "comunicacao", tipo: "nota5", titulo: "Comunicação antes do evento (horários, avisos)", obrig: true },
        { id: "duracao", tipo: "unica", titulo: "Sobre a duração do ato", opcoes: ["Curto", "Na medida", "Longo demais"], obrig: true },
        { id: "canais", tipo: "multipla", titulo: "Por onde você recebeu as informações do recital?", ajuda: "Pode marcar mais de uma", opcoes: ["WhatsApp", "Instagram", "Professor", "Recepção da escola", "E-mail"] },
        { id: "gostou", tipo: "texto", titulo: "O que você mais gostou?" },
        { id: "melhorar", tipo: "texto", titulo: "O que podemos melhorar no próximo?" },
        { id: "nome", tipo: "curto", titulo: "Seu nome e o nome do aluno", ajuda: "Opcional" }
      ]
    },
    alunos: {
      titulo: "Alunos",
      chamada: "Como foi subir no palco?",
      tempo: "2 min",
      perguntas: [
        { id: "ato", tipo: "unica", titulo: "Em qual ato você tocou?", opcoes: ["1º ato · 13h", "2º ato · 17h", "Nos dois"], obrig: true },
        { id: "professor", tipo: "multipla", titulo: "Quem é o seu professor?", ajuda: "Pode marcar mais de um", opcoes: PROFESSORES, obrig: true },
        { id: "instrumento", tipo: "multipla", titulo: "Qual instrumento você tocou?", ajuda: "Pode marcar mais de um", opcoes: ["Teclado / Piano", "Bateria", "Guitarra", "Baixo", "Violão", "Voz", "Sax", "Flauta", "Trompete", "Outro"], obrig: true },
        { id: "sentimento", tipo: "emoji5", titulo: "Como você se sentiu tocando no palco?", obrig: true,
          rotulos: ["Muito nervoso", "Nervoso", "Normal", "Feliz", "Arrasei!"], emojis: ["😰", "😬", "🙂", "😄", "🤩"] },
        { id: "ensaios", tipo: "nota5", titulo: "Os ensaios te deixaram preparado?", obrig: true },
        { id: "som_palco", tipo: "nota5", titulo: "Deu para ouvir bem a banda no palco?", obrig: true },
        { id: "musica", tipo: "nota5", titulo: "Você curtiu a música que sua banda tocou?", obrig: true },
        { id: "proximo", tipo: "unica", titulo: "Quer tocar no próximo recital?", opcoes: ["Sim!", "Talvez", "Não"], obrig: true },
        { id: "mais_legal", tipo: "texto", titulo: "O que foi mais legal?" },
        { id: "mudaria", tipo: "texto", titulo: "O que você mudaria?" },
        { id: "nome", tipo: "curto", titulo: "Seu nome", ajuda: "Opcional" }
      ]
    },
    patrocinadores: {
      titulo: "Patrocinadores",
      chamada: "Avalie a parceria no recital",
      tempo: "3 min",
      perguntas: [
        { id: "empresa", tipo: "curto", titulo: "Nome da empresa", obrig: true },
        { id: "satisfacao", tipo: "nota5", titulo: "Satisfação geral com a parceria", obrig: true },
        { id: "visibilidade", tipo: "nota5", titulo: "Visibilidade da sua marca no evento", obrig: true },
        { id: "onde_apareceu", tipo: "multipla", titulo: "Onde você viu sua marca?", ajuda: "Pode marcar mais de uma", opcoes: ["Telão", "Banner", "Instagram", "Agradecimento no palco", "Material impresso", "Não vi"] },
        { id: "publico", tipo: "nota5", titulo: "O público tem a ver com o seu negócio?", obrig: true },
        { id: "atendimento", tipo: "nota5", titulo: "Atendimento da equipe Minorulândia", obrig: true },
        { id: "retorno", tipo: "unica", titulo: "O retorno da parceria ficou…", opcoes: ["Acima do esperado", "Dentro do esperado", "Abaixo do esperado"], obrig: true },
        { id: "renovar", tipo: "unica", titulo: "Você patrocinaria a próxima edição?", opcoes: ["Sim", "Talvez", "Não"], obrig: true },
        { id: "contrapartidas", tipo: "texto", titulo: "Que contrapartidas você gostaria na próxima edição?" },
        { id: "comentarios", tipo: "texto", titulo: "Comentários e sugestões" },
        { id: "contato", tipo: "curto", titulo: "Seu nome e contato", ajuda: "Opcional" }
      ]
    }
  }
};
