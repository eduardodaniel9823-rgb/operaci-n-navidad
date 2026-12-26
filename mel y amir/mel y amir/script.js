let personajeElegido = "";

let vidasAmir = 3;
let vidasMel = 3;
let vidaShooky = 3;
let preguntaShooky = 0;
let vidasAntesBebida = 0;
let vidaEnemigo = 3;
let preguntaActual = 0;
let respuestasCorrectasAmir = 0;
let respuestasIncorrectasAmir = 0;
let decisionesMonika = 0;
let opcionesActuales = [];
let enemigoActual = "";

const botonMel = document.getElementById("mel");
const botonAmir = document.getElementById("amir");
const botonJugar = document.getElementById("play");
const mensaje = document.getElementById("message");
console.log("SCRIPT CARGADO CORRECTAMENTE");


function seleccionarPersonaje(personaje) {
  
  personajeElegido = personaje;
  mensaje.textContent = "Has elegido a " + personaje + " 🎄";
  botonJugar.disabled = false;

  botonMel.style.borderColor =
    personaje === "Mel" ? "#ffd700" : "white";

  botonAmir.style.borderColor =
    personaje === "Amir" ? "#ffd700" : "white";
}

botonMel.addEventListener("click", function() {
  seleccionarPersonaje("Mel");
});

botonAmir.addEventListener("click", function() {
  seleccionarPersonaje("Amir");
});

botonJugar.addEventListener("click", function() {
  if (personajeElegido === "Amir") {
    iniciarCampanaAmir();
  } else if (personajeElegido === "Mel") {
    iniciarCampanaMel();
  }
});

// PREGUNTAS DE MARK

const preguntasMark = [
  {
    pregunta: "¿Cuál es el líder de los inservibles?",
    incorrectas: ["Amir", "Peshente", "Jhosua", "Brian"],
    correcta: "Dilan",
    burla: "¡Dije líder jajaja, lee bien las preguntas!"
  },
  {
    pregunta: "¿Cuál es tu color favorito?",
    incorrectas: ["Morado", "Rojo", "Verde", "Azul"],
    correcta: "Amarillo",
    burla: "¡Amir... Estoy hablando de ti! ¡Pon atención!"
  },
  {
    pregunta: "¿Qué se celebra hoy?",
    incorrectas: ["Año nuevo", "Cumpleaños", "Hanuka", "Día del emo"],
    correcta: "Navidad",
    burla: "Pero hoy es Navidad..."
  },
  {
    pregunta: 'Yo siempre digo: "Patético, ni siquiera te mantendría como esclavo en mi..."',
    incorrectas: ["Ciudad", "Mundo", "Universo", "Planeta", "País"],
    correcta: "Imperio",
    burla: "Debes de ver más mi serie"
  },
  {
    pregunta: "Esta es tu última oportunidad. Responde bien: ¿eres amigo de Daniel?",
    incorrectas: ["No"],
    correcta: "Sí",
    burla: "¿Entonces no son amigos?... ¿Por qué viniste hasta acá entonces?"
  }
];

// PREGUNTAS DE 8-BIT VIRUS

const preguntasVirus = [
  {
    pregunta: "¿Cuál es el juego favorito de Daniel?",
    incorrectas: ["Clash Royale", "Fortnite", "Among Us"],
    correcta: "Brawl Stars",
    burla: "¡Pero si es Brawl Stars!!!"
  },
  {
    pregunta: "¿Qué eres para Daniel?",
    incorrectas: ["Amigo", "Compañero", "Camarada"],
    correcta: "Mejor amigo",
    burla: "Eres su me-mejor am-1igo >:V"
  },
  {
    pregunta: "¿Cuál es su Brawler favorito?",
    incorrectas: ["Tick", "Squeak", "Melody", "Yo qué sé"],
    correcta: "8-Bit",
    burla: "Soy yo yo soy su su favoritoto"
  },
  {
    pregunta: "¿Qué odia Daniel?",
    incorrectas: ["Hamburguesa", "Jugar", "Papas", "Mayonesa", "Inservibles", "Amor"],
    correcta: "Pollo",
    burla: "¡¡¡Es el pollo!!!"
  },
  {
    pregunta: "¿Esto define todo?",
    incorrectas: ["Yuri", "Natsuki", "Sayori"],
    correcta: "Monika",
    burla: "Ella está aquí... no te equivoques... Perdóname, mOnik4 se apaga"
  }
];

// FUNCIONES GENERALES

function mezclarOpciones(opciones) {
  return opciones.sort(() => Math.random() - 0.5);
}

function mostrarVidas() {
  return "❤️".repeat(vidasAmir) +
         "🖤".repeat(3 - vidasAmir);
}

function mostrarVidaEnemigo() {
  return "❤️".repeat(vidaEnemigo) +
         "🖤".repeat(3 - vidaEnemigo);
}

function iniciarCampanaAmir() {
  vidasAmir = vidasAntesBebida === 1 ? 1 : 3;
vidasAntesBebida = 0;

  respuestasCorrectasAmir = 0;
  respuestasIncorrectasAmir = 0;

  decisionesMonika = 0;
  puntosMonika = 0;
  erroresMonika = 0;

  enemigoActual = "Mark";
  vidaEnemigo = 3;
  preguntaActual = 0;

  document.querySelector(".game").innerHTML = `
    <h2>❄️ PUEBLO CONGELADO ❄️</h2>
    <p>La nieve cubre las calles del pueblo abandonado...</p>

    <div class="enemy">
      <h1>😈</h1>
      <h2>MARK INSERVIBLE</h2>
      <p>¡Vaya, vaya! ¿Tú eres quien viene a detenerme?
      Qué decepción.</p>
      <p>¡Ni siquiera sabes lo que te espera!</p>
    </div>

    <p>AMIR: ${mostrarVidas()}</p>
    <p>MARK: ${mostrarVidaEnemigo()}</p>

    <button onclick="continuarCombate()">COMENZAR COMBATE</button>
  `;
}

function continuarCombate() {
  mostrarPregunta();
}

function mostrarPregunta() {
  const preguntas = enemigoActual === "Mark"
    ? preguntasMark
    : preguntasVirus;

  const pregunta = preguntas[preguntaActual];

  const imagenEnemigo = enemigoActual === "Mark"
    ? "https://i.pinimg.com/736x/4b/ee/79/4bee7993a237ff5c44c5b0202ab5d2d8.jpg"
    : "https://cdn.brawlvalue.com/brawlers/skins/29000143.png";

  const nombreEnemigo = enemigoActual === "Mark"
    ? "MARK GRAYSON 😈"
    : "8-BIT VIRUS 👾";

  opcionesActuales = mezclarOpciones([
    ...pregunta.incorrectas,
    pregunta.correcta
  ]);

  document.querySelector(".game").innerHTML = `
    <h2>❄️ PUEBLO CONGELADO ❄️</h2>

    <h3>${nombreEnemigo}</h3>

    <img
      src="${imagenEnemigo}"
      alt="${nombreEnemigo}"
      class="enemy-image"
    >

    <p>AMIR: ${mostrarVidas()}</p>
    <p>ENEMIGO: ${mostrarVidaEnemigo()}</p>

    <h3>Pregunta ${preguntaActual + 1} de 5</h3>
    <p>${pregunta.pregunta}</p>

    <div id="opciones">
      ${opcionesActuales.map((opcion, i) => `
        <button onclick="responder(${i})">
          ${String.fromCharCode(65 + i)}) ${opcion}
        </button>
      `).join("")}
    </div>
  `;
}

function responder(indice) {
  const preguntas = enemigoActual === "Mark"
    ? preguntasMark
    : preguntasVirus;

  const pregunta = preguntas[preguntaActual];
  const respuesta = opcionesActuales[indice];

  if (respuesta === pregunta.correcta) {
  respuestasCorrectasAmir++;
  vidaEnemigo--;

    if (vidaEnemigo === 0) {
      if (enemigoActual === "Mark") {
        derrotarMark();
      } else {
        derrotarVirus();
      }
      return;
    }

    document.querySelector(".game").innerHTML = `
      <h2>¡RESPUESTA CORRECTA!</h2>
      <p>¡Mark ha recibido daño!</p>
      <p>AMIR: ${mostrarVidas()}</p>
      <p>ENEMIGO: ${mostrarVidaEnemigo()}</p>
      <button onclick="siguientePregunta()">CONTINUAR</button>
    `;

  } else {
    respuestasIncorrectasAmir++;
    vidasAmir--;

    if (vidasAmir <= 0) {
      finDePartida();
      return;
    }

    document.querySelector(".game").innerHTML = `
      <h2>¡RESPUESTA INCORRECTA!</h2>
      <h3>${enemigoActual}</h3>
      <p>${pregunta.burla}</p>
      <p>AMIR: ${mostrarVidas()}</p>
      <p>ENEMIGO: ${mostrarVidaEnemigo()}</p>
      <button onclick="siguientePregunta()">CONTINUAR</button>
    `;
  }
}

function siguientePregunta() {
  preguntaActual++;

  const preguntas = enemigoActual === "Mark"
    ? preguntasMark
    : preguntasVirus;

  if (preguntaActual >= preguntas.length) {
    finDePartida();
    return;
  }

  mostrarPregunta();
}

// DERROTA DE MARK

function derrotarMark() {
  document.querySelector(".game").innerHTML = `
    <h1>¡MARK DERROTADO!</h1>
    <h2>😈</h2>
    <p>Soy un inservible... No pude detenerte.
    Sos excelente, Amir...</p>
    <p>Mark se retira del pueblo.</p>
    <button onclick="iniciarVirus()">CONTINUAR</button>
  `;
}

// APARICIÓN DE 8-BIT VIRUS

function iniciarVirus() {
  enemigoActual = "8-Bit Virus";
  vidaEnemigo = 3;
  preguntaActual = 0;

  document.querySelector(".game").innerHTML = `
    <h2>⚠️ SEÑAL DETECTADA ⚠️</h2>
    <h1>👾</h1>
    <h2>8-BIT VIRUS</h2>
    <p>¡LISTO PARA UNA NUEVA PARTIDA!</p>
    <p>AMIR: ${mostrarVidas()}</p>
    <p>8-BIT VIRUS: ${mostrarVidaEnemigo()}</p>
    <button onclick="mostrarPregunta()">INICIAR COMBATE</button>
  `;
}

// DERROTA Y TRANSFORMACIÓN DE VIRUS

function derrotarVirus() {
  document.querySelector(".game").innerHTML = `
    <h1>¡VIRUS DERROTADO!</h1>
    <h2>⚡ ERROR DEL SISTEMA ⚡</h2>
    <p>8-Bit Virus está perdiendo el control...</p>
    <button onclick="transformarVirus()">CONTINUAR</button>
  `;
}

function transformarVirus() {
  document.querySelector(".game").innerHTML = `
    <h2>⚡ ¡TRANSFORMACIÓN COMPLETADA! ⚡</h2>

    <div class="glitch-effect">
      <p>ERROR... ERROR...</p>
      <p>RESTAURANDO SISTEMA...</p>
    </div>

    <img
      src="https://image.pngaaa.com/759/8524759-middle.png"
      alt="8-Bit original"
      class="enemy-image"
    >

    <h1>¡SISTEMA RESTAURADO!</h1>
    <h2>🕹️ 8-BIT</h2>

    <p>S-SISTEMA RESTAURADO... ¡POR FIN!</p>
    <p>Toma, esta bebida te devolverá tus tres vidas.</p>

    <button onclick="recibirBebida()">RECIBIR BEBIDA</button>
  `;
}

function recibirBebida() {
  vidasAntesBebida = vidasAmir;
  vidasAmir = 3;

  document.querySelector(".game").innerHTML = `
    <h2>❤️ ¡VIDAS RESTAURADAS!</h2>
    <p>AMIR: ${mostrarVidas()}</p>

    <p>Pero escucha... Monika puede ser muy obsesiva.
    Ten mucho cuidado con ella.</p>

    <p>Ella fue quien le pagó a Mark para detenerte
    y también fue quien me corrompió.</p>

    <p>No sé qué está planeando, pero no será nada bueno...</p>

    <p>¡Mucha suerte, Amir! La vas a necesitar.</p>

    <p>8-Bit se despide y desaparece.</p>

    <button onclick="desbloquearCasa()">CONTINUAR</button>
  `;
}

// DESBLOQUEAR NIVEL 2

function desbloquearCasa() {
  iniciarAventuraMonika();
}

function iniciarAventuraMonika() {
  decisionesMonika = 0;
puntosMonika = 0;
  erroresMonika = 0;

  mostrarDialogoMonika(
    "¡Oh! Hola, qué sorpresa. No esperaba visitas. Espera... ¿Tú eres quien vino a buscar a Daniel?",
    [
      "Porque Daniel tiene amigos que lo están esperando.",
      "Porque no puedes obligarlo a quedarse.",
      "¡Déjalo salir ahora mismo!",
      "Solo queremos pasar un rato con él."
    ]
  );
}

function finDePartida() {
  document.querySelector(".game").innerHTML = `
    <h1>GAME OVER</h1>
    <h2>💔</h2>
    <p>Amir ha perdido todas sus vidas.</p>
    <p>La aventura ha terminado.</p>
    <button onclick="location.reload()">VOLVER A INTENTAR</button>
  `;
}

function mostrarDialogoMonika(texto, opciones) {
  document.querySelector(".game").innerHTML = `
    <h2>🏠 CASA DE MONIKA</h2>

    <h3>MONIKA</h3>

    <p>${texto}</p>

    <div id="opciones">
      ${opciones.map((opcion, i) => `
        <button onclick="responderMonika(${i})">
          ${String.fromCharCode(65 + i)}) ${opcion}
        </button>
      `).join("")}
    </div>

    <p>Decisión ${decisionesMonika + 1} de 10</p>
  `;
}

function responderMonika(indice) {
  const escena = escenasMonika[decisionesMonika];

  puntosMonika += puntuacionesMonika[decisionesMonika][indice];

  if (puntuacionesMonika[decisionesMonika][indice] < 0) {
    erroresMonika++;
  }

  const reaccion = escena.reacciones[indice];

  decisionesMonika++;

  if (decisionesMonika >= escenasMonika.length) {
    finalizarAventuraMonika();
    return;
  }

  

  mostrarDialogoMonika(
    reaccion + "\n\n" + escenasMonika[decisionesMonika].pregunta,
    escenasMonika[decisionesMonika].opciones
  );
}

let puntosMonika = 0;
let erroresMonika = 0;
let decisionesMonikaMel = 0;
let puntosMonikaMel = 0;
let erroresMonikaMel = 0;
const escenasMonika = [
  {
    pregunta: "¿Por qué debería dejarlo salir?",
    opciones: [
      "Porque Daniel tiene amigos que lo están esperando.",
      "Porque no puedes obligarlo a quedarse.",
      "¡Déjalo salir ahora mismo!",
      "Solo queremos pasar un rato con él."
    ],
    reacciones: [
      "¿Sus amigos? Mmm... ¿Y por qué debería compartirlo?",
      "¿Estás diciendo que no puedo decidir por él?",
      "¡Vaya! No hace falta ponerse así.",
      "¿Solo pasar un rato con él? Qué considerado..."
    ]
  },
  {
    pregunta: "¿Por qué tendría que compartir mi tiempo con Daniel?",
    opciones: [
      "Daniel también necesita pasar tiempo con sus amigos.",
      "¿Tienes miedo de que Daniel te abandone?",
      "Porque no eres su única compañía.",
      "Está bien, podemos esperar."
    ],
    reacciones: [
      "Supongo que también necesita a sus amigos.",
      "¿Miedo? No necesito tener miedo...",
      "Qué respuesta tan atrevida...",
      "Qué paciente eres. Aunque tengo una pregunta..."
    ]
  },
  {
    pregunta: "Si Daniel tuviera que elegir entre quedarse conmigo o salir contigo, ¿qué crees que elegiría?",
    opciones: [
      "Deberíamos dejar que Daniel decida.",
      "Obviamente nos elegiría a nosotros.",
      "No importa, queremos que sea feliz.",
      "Seguramente te elegiría a ti."
    ],
    reacciones: [
      "¿Dejar que él decida? Qué interesante...",
      "¡Ja! Qué confianza tienes.",
      "¿Que sea feliz? Mmm...",
      "¿En serio? Parece que me entiendes bastante bien..."
    ]
  },
  {
    pregunta: "¿Debería dejarlo salir un rato, aunque tenga que separarse de mí?",
    opciones: [
      "Sí, puede salir y después regresar si quiere.",
      "No, debería quedarse contigo para siempre.",
      "No tienes derecho a decidir por él.",
      "Solo serán unos minutos, no es para tanto."
    ],
    reacciones: [
      "Quizá unos minutos no serían tan malos...",
      "¿Para siempre? Je, je...",
      "No necesito que me des órdenes.",
      "Unos minutos... Supongo que podría considerarlo."
    ]
  },
  {
    pregunta: "Si dejo salir a Daniel, ¿me prometes que no intentarás alejarlo de mí?",
    opciones: [
      "No queremos separarlos, solo queremos verlo.",
      "No puedo prometerte eso.",
      "Daniel debería poder decidir con quién estar.",
      "¡Claro que sí, lo prometo!"
    ],
    reacciones: [
      "Mmm... Eso es tranquilizador.",
      "Vaya... No esperaba esa respuesta.",
      "¿Que decida por sí mismo? Interesante...",
      "¡Qué alivio! Quizá me equivoqué contigo..."
    ]
  },
  {
    pregunta: "¿Qué harías si Daniel decidiera quedarse conmigo por voluntad propia?",
    opciones: [
      "Respetaríamos su decisión.",
      "Intentaríamos convencerlo de salir.",
      "Nos enfadaríamos contigo.",
      "No te creo, seguramente lo estás reteniendo."
    ],
    reacciones: [
      "Eso es bastante maduro. Creo que puedo confiar un poquito más en ti.",
      "¿Intentarías convencerlo? Mmm...",
      "¡Vaya! No parece una buena respuesta.",
      "¿Todavía desconfías de mí?"
    ]
  },
  {
    pregunta: "Si te dejo llevarte a Daniel, ¿cuánto tiempo piensas estar con él?",
    opciones: [
      "Solo un rato, después puede volver contigo.",
      "Todo el tiempo que él quiera.",
      "No tenemos por qué darte explicaciones.",
      "Cinco minutos serán suficientes."
    ],
    reacciones: [
      "Solo un rato y después puede volver... Supongo que puedo aceptar eso.",
      "¿Todo el tiempo que quiera? Eso no me gusta demasiado...",
      "Qué manera tan desagradable de responder.",
      "¿Cinco minutos? ¡Eso es muy poco!"
    ]
  },
  {
    pregunta: "¿Qué es lo que más te importa de Daniel?",
    opciones: [
      "Que sea feliz y pueda decidir por sí mismo.",
      "Que nunca nos abandone.",
      "Que nos acompañe en nuestras aventuras.",
      "Que haga siempre lo que nosotros queremos."
    ],
    reacciones: [
      "Que sea feliz... Quizá he sido un poquito egoísta.",
      "¿Que nunca los abandone? Qué interesante...",
      "Parece que disfrutas mucho de su compañía.",
      "¿Que haga lo que ustedes quieren? Eso no está bien..."
    ]
  },
  {
    pregunta: "Si Daniel sale de esta habitación, ¿qué le dirías?",
    opciones: [
      "¡Gracias por venir! Te estábamos esperando.",
      "¡Por fin escapaste de Monika!",
      "¡Vámonos rápido antes de que cambie de opinión!",
      "¿Ves? Te dije que conseguiríamos sacarte."
    ],
    reacciones: [
      "Qué bonito. Se nota que realmente quieres pasar tiempo con él.",
      "¿Escapar? No me gusta cómo suena eso...",
      "¡Oye! Todavía estoy aquí.",
      "Vaya, qué presumido..."
    ]
  },
  {
    pregunta: "¿Prometes que Daniel podrá volver a visitarme cuando quiera, sin que tenga que pedirme permiso para salir?",
    opciones: [
      "¡Por supuesto! Daniel puede visitarte cuando quiera.",
      "No podemos prometer eso.",
      "Eso depende de Daniel, no de nosotros.",
      "Mejor olvídate de Daniel."
    ],
    reacciones: [
      "¿De verdad? Entonces Daniel podrá visitarme cuando quiera... Está bien, puedes salir.",
      "Mmm... No estoy convencida.",
      "Supongo que Daniel debe decidirlo.",
      "¡¿Que me olvide de Daniel?!"
    ]
  }
];

const puntuacionesMonika = [
  [2, 1, -1, 1],
  [2, -1, 0, 1],
  [2, -1, 2, 1],
  [2, -1, 0, 1],
  [2, -1, 2, 1],
  [2, 1, -1, 0],
  [2, 1, -1, 1],
  [2, 0, 1, -1],
  [2, -1, 0, 1],
  [2, -1, 2, -1]
];

function clasificarMonika() {
  if (erroresMonika === 0 && puntosMonika >= 15) {
    return "perfecto";
  }

  if (erroresMonika === 10) {
    return "malo";
  }

  if (puntosMonika >= 7) {
    return "promedio";
  }

  return "malo";
}

function finalizarAventuraMonika() {
  const resultado = clasificarMonika();

  let titulo = "";
  let dialogo = "";

  const finalUnaVida = vidasAntesBebida === 1;

  if (finalUnaVida) {
    titulo = "FINAL — UNA VIDA";
    dialogo = `
      <p>MONIKA: Vaya... apenas conseguiste llegar hasta aquí.</p>
      <p>MONIKA: Creo que será mejor que vuelvas al principio.</p>
      <p>Has regresado con una sola vida.</p>
    `;

  } else if (
    personajeElegido === "Amir" &&
    resultado === "perfecto" &&
    respuestasIncorrectasAmir === 0
  ) {
    titulo = "FINAL AMIR — VOLVERÉ POR TI";
    dialogo = `
      <p>MONIKA: Está bien, Amir... puedes llevarte a Daniel.</p>
      <p>MONIKA: Pero recuerda que volveré por él.</p>
      <p>DANIEL: ¡Muchas gracias, Amir!</p>

      <div class="carta-amir">
  <h2>💌 Una carta para Amir</h2>

  <p>Amir, mi querido amigo, aquel que nunca me abandonó te quiero mucho amigo, muchas gracias por ser leal, siempre estar conmigo y confiar en mí, eres el mejor.</p>

  <p>Te quiero mucho Amir y espero que la estés pasando bien, que sigas adelante y logres todos tus objetivos, sé feliz y nunca olvides a tu amigo.</p>

  <p class="firma-amir">Con cariño, Daniel.</p>
</div>
    `;

  } else if (resultado === "perfecto") {
    titulo = "FINAL — BUEN INTENTO";
    dialogo = `
      <p>MONIKA: Buen intento, pero inténtalo de nuevo.</p>
    `;

  } else if (resultado === "promedio") {
    titulo = "FINAL PROMEDIO — DANIEL ESTÁ OCUPADO";
    dialogo = `
      <p>MONIKA: Daniel está ocupado. Vuelve otro día.</p>
    `;

  } else {
    titulo = "FINAL MALO — NO ERES DE FIAR";
    dialogo = `
      <p>MONIKA: Sabía que no podía confiar en ti.</p>
      <p>¡Vuelve al principio!</p>
   `;
  }

  document.querySelector(".game").innerHTML = `
    <h1>🏠 CASA DE MONIKA</h1>
    <h2>${titulo}</h2>
    ${dialogo}

    <button onclick="${finalUnaVida ? 'reiniciarConUnaVida()' : 'location.reload()'}">
      VOLVER AL MENÚ
    </button>
  `;
}

function clasificarMonikaMel() {
  if (erroresMonikaMel === 0 && puntosMonikaMel >= 15) {
    return "perfecto";
  }

  if (erroresMonikaMel === 10) {
    return "malo";
  }

  if (puntosMonikaMel >= 7) {
    return "promedio";
  }

  return "malo";
}

function reiniciarConUnaVida() {
  vidasAntesBebida = 1;
  iniciarCampanaAmir();
}

function iniciarCampanaMel() {
  vidasMel = 3;
  vidaShooky = 3;
  preguntaShooky = 0;

  document.querySelector(".game").innerHTML = `
    <h2>🎄 CAMPAÑA DE MEL 🎄</h2>
    <h3>🍪 PUEBLO CONGELADO</h3>

    <p>Mel ha llegado al pueblo congelado...</p>

    <h2>SHOOKY</h2>
    <p>¡Alto ahí! ¡No puedes pasar!</p>
    <p>¿Por qué? ¡Porque tengo un contrato!
    ¡Y porque me van a pagar muchísimo! JAJAJA.</p>

    <p>❤️ MEL: 3 vidas</p>
    <p>🍪 SHOOKY: 3 vidas</p>

    <button onclick="comenzarBatallaShooky()">
      COMENZAR BATALLA
    </button>
  `;
}
const preguntasShooky = [
  {
    pregunta: "A ver, Mel... ¿Quién es Adi?",
    incorrectas: [
      "Un random",
      "Un personaje no jugable",
      "El universo",
      "Una marca de zapatos",
      "A10s"
    ],
    correcta: "Mi novio",
    burla: "¿Acaso Adrián no es tu novio? JAJAJAJA",
    acierto: "¡Esta estuvo fácil! Vamos con una más compleja"
  },
  {
    pregunta: "Si escogieras algo, ¿qué sería?",
    incorrectas: [
      "Un millón de dólares",
      "El mundo entero",
      "Una Navidad",
      "Poder infinito"
    ],
    correcta: "BTS",
    burla: "¿Cómo nos cambiaste...? ¿Dónde quedó el BTS forever?",
    acierto: "¡Obvio, BTS por siempre!"
  },
  {
    pregunta: "Si te digo que no respondas esta pregunta, ¿qué haces?",
    incorrectas: [
      "No responder",
      "Preguntar por qué",
      "Ignorarme"
    ],
    correcta: "Responder",
    burla: "¡JAJAJA! ¡Caíste en la trampa!"
  },
  {
    pregunta: "Si adelantas al segundo en una carrera, ¿en qué posición quedas?",
    incorrectas: ["Primero", "Tercero", "Último"],
    correcta: "Segundo",
    burla: "¡JAJAJA! ¡Te adelantaste demasiado!"
  },
  {
    pregunta: "¿Cuántos meses tienen 28 días?",
    incorrectas: ["Uno", "Dos", "Seis"],
    correcta: "Todos",
    burla: "¡JAJAJA! ¡Todos tienen al menos 28 días!"
  }
];
function comenzarBatallaShooky() {
  mostrarPreguntaShooky();
}
function mostrarPreguntaShooky() {
  const pregunta = preguntasShooky[preguntaShooky];

  const opciones = mezclarOpciones([
    ...pregunta.incorrectas,
    pregunta.correcta
  ]);

  document.querySelector(".game").innerHTML = `
    <h2>🍪 PUEBLO CONGELADO</h2>
    <h3>SHOOKY</h3>

    <p>❤️ MEL: ${vidasMel}</p>
    <p>🍪 SHOOKY: ${vidaShooky}</p>

    <h3>Pregunta ${preguntaShooky + 1} de ${preguntasShooky.length}</h3>
    <p>${pregunta.pregunta}</p>

    <div id="opciones">
      ${opciones.map((opcion, i) => `
        <button onclick="responderShooky('${opcion.replace(/'/g, "\\'")}')">
          ${String.fromCharCode(65 + i)}) ${opcion}
        </button>
      `).join("")}
    </div>
  `;
}

function responderShooky(opcion) {
  const pregunta = preguntasShooky[preguntaShooky];

  if (
    pregunta.pregunta === "Si te digo que no respondas esta pregunta, ¿qué haces?" &&
    opcion !== pregunta.correcta
  ) {
    mostrarTrampaMonika();
    return;
  }

  if (opcion === pregunta.correcta) {
    vidaShooky--;

    mostrarMensajeDecorado(
      pregunta.acierto || "¡Correcto!",
      "continuarShooky"
    );
    return;
  } else {
    vidasMel--;

    if (vidasMel <= 0) {
      location.reload();
      return;
    }

    mostrarMensajeDecorado(
      pregunta.burla,
      "continuarShooky"
    );
    return;
  }
}

function mostrarMensajeDecorado(texto, continuar) {
  document.querySelector(".game").innerHTML = `
    <div class="mensaje-decorado">
      <h2>🍪 ¡SHOOKY! 🍪</h2>
      <p>${texto}</p>
      <button onclick="${continuar}()">CONTINUAR</button>
    </div>
  `;
}

function continuarShooky() {
  preguntaShooky++;

  if (vidaShooky <= 0) {
    finalizarShooky();
    return;
  }

  if (preguntaShooky >= preguntasShooky.length) {
    alert("¡Se acabaron las preguntas!");
    return;
  }

  mostrarPreguntaShooky();
}

function finalizarShooky() {
  document.querySelector(".game").innerHTML = `
    <h2>🍪 ¡SHOOKY ESTÁ DERROTADO!</h2>

    <p>SHOOKY: ¡NOOO! ¡¿Y MI DINERO?!
    ¡MONIKA ME VA A MATAR!</p>

    <p>Oye, Mel... ¡espera! Podemos negociar.</p>

    <p>¿Aceptas el trato?</p>

    <button onclick="negociarShooky()">
      Aceptar el trato
    </button>

    <button onclick="continuarTrasShooky()">
      No negociar
    </button>
  `;
}
function negociarShooky() {
  document.querySelector(".game").innerHTML = `
    <h2>🍪 SHOOKY</h2>

    <p>¿Aceptas el trato? ¡Genial!
    Entonces escucha...</p>

    <p>Existe un final oculto. Monika no quiere
    que nadie lo descubra. Hay algo extraño
    detrás de todo esto...</p>

    <p>¿Eh? ¡¿Qué está pasando?!</p>

    <p>¡MONIKA, ESPERA!</p>

    <h1>JUST MONIKA</h1>

    <p>MONIKA: Qué interesante...
    Shooky estaba hablando demasiado.</p>

    <p>No tienes por qué preocuparte por él, Mel.
    Continuemos.</p>

    <button onclick="iniciarMrPuzzles()">
      CONTINUAR
    </button>
  `;
}
function continuarTrasShooky() {
  iniciarMrPuzzles();
}
const preguntasMrPuzzles = [
  {
    pregunta: "¿Cuál es el color favorito de Daniel?",
    incorrectas: [
      "Negro", "Morado", "Azul", "Violeta",
      "Amarillo", "Café", "Esmeralda", "Perla",
      "Cyan", "8-bit", "Bodrio", "Help", "Hello"
    ],
    correcta: "Rojo",
    acierto: "¿Estaba fácil, verdad?",
    burla: "¿Cómo pudiste elegir eso jajaja, menos una vida corazón :3"
  },
  {
    pregunta: "¿Qué sucedió en el cumpleaños de Mel?",
    incorrectas: [
      "Un Brawl Pass",
      "Mi show",
      "No sé",
      "Adivina",
      "Soy un perdedor"
    ],
    correcta: "Fiesta sorpresa",
    acierto: "¡Bien, Mel! La fiesta sorpresa, que no fue tan sorpresa porque descubriste la sorpresa por la falta de disimulo.",
    burla: "¡Pero celebramos tu cumpleaños, Ash! Bueno, ¡igual pierdes una vida!"
  },
  {
    pregunta: "¿Qué se celebra hoy?",
    incorrectas: [
      "Halloween", "Cumpleaños", "Carnaval", "Pascua",
      "Hanukkah", "Diwali", "Oktoberfest", "Holi",
      "Inti Raymi", "San Juan", "Año Nuevo", "Mardi Gras",
      "Thanksgiving", "Vesak", "Hina Matsuri"
    ],
    correcta: "Navidad",
    acierto: "¡Ese es el espíritu navideño! Pero no te emociones, sé que no podrás con las siguientes.",
    burla: "¡Pero si hoy es Navidad! ¡Pierdes una vida!"
  },
  {
    pregunta: "¿Cuántos animales metió Moisés en el arca?",
    incorrectas: ["Dos", "Siete", "Catorce"],
    correcta: "Ninguno",
    acierto: "¡JAJAJA! ¡Moisés no tenía ningún arca!"
  },
  {
    pregunta: "Un avión cae justo en la frontera entre dos países. ¿Dónde entierran a los supervivientes?",
    incorrectas: [
      "En el primer país",
      "En el segundo país",
      "En ambos",
      "Todos"
    ],
    correcta: "En ningún lugar",
    acierto: "¡JAJAJA! ¡A los supervivientes no se les entierra!"
  }
];
function iniciarMrPuzzles() {
  vidasMel = 3;
  vidaMrPuzzles = 3;
  preguntaMrPuzzles = 0;

  document.querySelector(".game").innerHTML = `
    <div class="pantalla-puzzles">

      <p class="senal-tv">● EN VIVO</p>

      <h1>📺 MR. PUZZLES</h1>

      <h2>¡BIENVENIDOS AL ESPECTÁCULO!</h2>

      <p>¡Y ahora, después de una pequeña interrupción publicitaria, tenemos un nuevo episodio!</p>

      <h2>¡Nuestra concursante de hoy es... MEL!</h2>

      <p>Monika me ha dado una segunda oportunidad.
      Y yo soy un hombre de palabra.</p>

      <p>Lo siento, querida, pero tu aventura termina aquí.</p>

      <h2>¡QUE COMIENCE EL ESPECTÁCULO!</h2>

      <p>❤️ MEL: ${vidasMel} vidas</p>
      <p>📺 MR. PUZZLES: ${vidaMrPuzzles} vidas</p>

      <button onclick="mostrarPreguntaMrPuzzles()">
        ▶️ COMENZAR ESPECTÁCULO
      </button>

    </div>
  `;
}
function mostrarPreguntaMrPuzzles() {
  const pregunta = preguntasMrPuzzles[preguntaMrPuzzles];

  const opciones = mezclarOpciones([
    ...pregunta.incorrectas,
    pregunta.correcta
  ]);

  document.querySelector(".game").innerHTML = `
    <h2>📺 MR. PUZZLES</h2>

    <p>❤️ MEL: ${vidasMel}</p>
    <p>📺 MR. PUZZLES: ${vidaMrPuzzles}</p>

    <h3>Pregunta ${preguntaMrPuzzles + 1} de ${preguntasMrPuzzles.length}</h3>

    <p>${pregunta.pregunta}</p>

    <div id="opciones">
      ${opciones.map((opcion, i) => `
        <button onclick="responderMrPuzzles('${opcion.replace(/'/g, "\\'")}')">
          ${String.fromCharCode(65 + i)}) ${opcion}
        </button>
      `).join("")}
    </div>
  `;
}
function responderMrPuzzles(opcion) {
  const pregunta = preguntasMrPuzzles[preguntaMrPuzzles];

  let mensaje = "";

  if (opcion === pregunta.correcta) {
    vidaMrPuzzles--;
    mensaje = pregunta.acierto || "¡Correcto!";
  } else {
    vidasMel--;
    mensaje = pregunta.burla || "¡Respuesta incorrecta! Pierdes una vida.";
  }

  mostrarMensajePuzzles(mensaje);
}

function mostrarMensajePuzzles(texto) {
  document.querySelector(".game").innerHTML = `
    <div class="pantalla-mensaje-puzzles">
      <p class="senal-tv">● TRANSMISIÓN EN VIVO</p>
      <h2>📺 MR. PUZZLES</h2>
      <p>${texto}</p>
      <button onclick="continuarMrPuzzles()">
        ▶️ CONTINUAR PROGRAMA
      </button>
    </div>
  `;
}

function continuarMrPuzzles() {
  if (vidasMel <= 0) {
    location.reload();
    return;
  }

  if (vidaMrPuzzles <= 0) {
    finalizarMrPuzzles();
    return;
  }

  preguntaMrPuzzles++;

  if (preguntaMrPuzzles >= preguntasMrPuzzles.length) {
    alert("¡Se acabaron las preguntas!");
    return;
  }

  mostrarPreguntaMrPuzzles();
}
function finalizarMrPuzzles() {
  document.querySelector(".game").innerHTML = `
    <h2>📺 ¡MR. PUZZLES HA SIDO DERROTADO!</h2>

    <p>MR. PUZZLES: ¡¿Por qué, por qué lo hiciste, Mel?! ¡AHHH!</p>

    <p>Su cuerpo comienza a transformarse en una poción.</p>

    <h2>🧪 ¡POCIÓN DE 3 VIDAS!</h2>

    <p>Mel recoge la poción y recupera sus tres vidas.</p>

    <button onclick="recibirPocionMel()">
      TOMAR POCIÓN
    </button>
  `;
}
function recibirPocionMel() {
  vidasMel = 3;

  document.querySelector(".game").innerHTML = `
    <div class="pantalla-mensaje-puzzles">
      <p class="senal-tv">● TRANSMISIÓN EN VIVO</p>
      <h2>📺 MR. PUZZLES</h2>
      <h2>¡TRES VIDAS RECUPERADAS!</h2>
      <p>¡Nuestra concursante vuelve a estar en plena forma!</p>
      <button onclick="iniciarMonikaMel()">
        ▶️ CONTINUAR PROGRAMA
      </button>
    </div>
  `;
}

function iniciarMonikaMel() {
  decisionesMonikaMel = 0;
  puntosMonikaMel = 0;
  erroresMonikaMel = 0;

  mostrarDialogoMonikaMel(
    "¡Oh! Así que tú eres Mel... He oído mucho de ti. Dime, ¿por qué Daniel pasa tanto tiempo contigo? ¿Acaso intentas alejarlo de mí?",
    escenasMonika[0].opciones
  );
}
function mostrarDialogoMonikaMel(texto, opciones) {
  document.querySelector(".game").innerHTML = `
    <h2>🏠 CASA DE MONIKA</h2>
    <h3>MONIKA</h3>
    <p>${texto}</p>

    <div id="opciones">
      ${opciones.map((opcion, i) => `
        <button onclick="responderMonikaMel(${i})">
          ${String.fromCharCode(65 + i)}) ${opcion}
        </button>
      `).join("")}
    </div>

    <p>Decisión ${decisionesMonikaMel + 1} de 10</p>
  `;
}

function responderMonikaMel(indice) {
  const escena = escenasMonika[decisionesMonikaMel];
  console.log("Índice:", decisionesMonikaMel, "Filas:", puntuacionesMonika.length, "Opción:", indice);

  puntosMonikaMel += puntuacionesMonika[decisionesMonikaMel][indice];

  if (puntuacionesMonika[decisionesMonikaMel][indice] < 0) {
    erroresMonikaMel++;
  }

  const reaccion = escena.reacciones[indice];

  decisionesMonikaMel++;
  console.log("Decisión actual:", decisionesMonikaMel);
  if (decisionesMonikaMel >= escenasMonika.length) {
    finalizarMonikaMel();
    return;
  }

  mostrarDialogoMonikaMel(
    reaccion + "\n\n" + escenasMonika[decisionesMonikaMel].pregunta,
    escenasMonika[decisionesMonikaMel].opciones
  );
}
function finalizarMonikaMel() {
  const resultado = clasificarMonikaMel();

  if (resultado === "perfecto" && erroresMonikaMel === 0) {
    document.querySelector(".game").innerHTML = `
      <h1>🎄 FINAL PERFECTO 🎄</h1>

      <p>MONIKA: Está bien, Mel... puedes llevarte a Daniel.</p>
      <p>MONIKA: Pero no creas que voy a dejar de vigilarte.</p>
      <p>MONIKA: ¡No me gusta compartirlo contigo!</p>

      <h2>DANIEL</h2>
      <p>¡Mel! Antes de irte, tengo algo para ti.</p>
      <p>Te preparé una pequeña sorpresa de Navidad.</p>

      <button onclick="abrirCartaNavidadMel()">
        💌 ABRIR CARTA
      </button>
    `;
    return;
  }

  let dialogo = "";

  if (resultado === "perfecto") {
    dialogo = "MONIKA: Lo hiciste bastante bien, Mel... pero todavía no confío en ti.";
  } else if (resultado === "promedio") {
    dialogo = "MONIKA: Daniel se queda conmigo. Quizá algún día te deje visitarlo.";
  } else {
    dialogo = "MONIKA: ¡Sabía que no podía confiar en ti! ¡Aléjate de Daniel!";
  }

  document.querySelector(".game").innerHTML = `
    <h1>🏠 CASA DE MONIKA</h1>
    <h2>FINAL DE MONIKA</h2>
    <p>${dialogo}</p>
    <button onclick="location.reload()">VOLVER AL INICIO</button>
  `;
}

function abrirCartaNavidadMel() {
  document.querySelector(".game").innerHTML = `
    <h1>💌 UNA CARTA PARA MEL</h1>

    <div class="carta-navidad">
      <h2>🎄 Feliz Navidad, Mel 🎄</h2>

      <p>Hola Mel, gracias por todo por ser una excelente amiga. Te aprecio mucho, eres la mejor, te aprecio mucho y gracias por cada día haberme apoyado, gracias por todo, espero que este día la continúes pasando bien y tengas una excelente Navidad llena de felicidad.</p>

      <h3>Con cariño, Daniel ❤️</h3>
    </div>

    <button onclick="location.reload()">VOLVER AL MENÚ</button>
  `;
}
function mostrarTrampaMonika() {
  document.querySelector(".game").innerHTML = `
    <div class="mensaje-decorado">
      <h2>🍪 ¡SHOOKY! 🍪</h2>
      <p>¡JAJAJA! ¡Caíste en la trampa! Vuelves al inicio.</p>
      <button onclick="mostrarJustMonika()">ACEPTAR</button>
    </div>
  `;
}

function mostrarJustMonika() {
  document.querySelector(".game").innerHTML = `
    <div class="pantalla-just-monika">
      <h1>JUST MONIKA</h1>
    </div>
  `;

  setTimeout(() => {
    location.reload();
  }, 4000);
}