const missions = [
  ["🛠️","Una fuga en la plaza","Una tubería rota pierde agua.",[
    ["Cerrar la llave y repararla",13,6,"Cerrar la llave evita el desperdicio mientras se repara."],
    ["Poner un recipiente debajo",6,4,"Recoger el agua ayuda, pero reparar la fuga evita pérdidas mayores."],
    ["Dejarla para después",-10,-4,"Las fugas desperdician agua y deben repararse pronto."]
  ]],
  ["🌻","Un jardín sediento","El jardín necesita cuidados.",[
    ["Plantar especies nativas",5,10,"Las plantas nativas necesitan menos riego."],
    ["Regar al mediodía",-5,4,"Regar temprano o al atardecer evita la evaporación."],
    ["Cubrir la tierra con hojas",5,7,"El acolchado conserva la humedad del suelo."]
  ]],
  ["🧼","Día de limpieza","La escuela quiere limpiar.",[
    ["Cerrar el grifo al enjabonarse",8,3,"Cerrar el grifo evita gastos innecesarios."],
    ["Usar una manguera abierta",-12,-4,"Una manguera abierta desperdicia mucha agua."],
    ["Juntar agua de lluvia",4,6,"La lluvia puede aprovecharse para limpiar o regar."]
  ]],
  ["🏞️","El río está en peligro","Hay residuos cerca del río.",[
    ["Limpiar y separar residuos",-4,14,"Retirar residuos protege el río y a sus animales."],
    ["Avisar a la comunidad y limpiar",3,9,"Organizarse ayuda a mantener limpio el entorno."],
    ["Esperar a que la corriente se los lleve",-9,-10,"La basura puede llegar a otros hábitats."]
  ]],
  ["🚿","Un baño consciente","La familia quiere ahorrar.",[
    ["Tomar duchas cortas",10,3,"Reducir la ducha ahorra muchos litros."],
    ["Dejar correr el agua",-12,-4,"Dejar el grifo abierto desperdicia agua."],
    ["Reutilizar agua para plantas",6,6,"El agua limpia sobrante puede servir para regar."]
  ]],
  ["💧","Agua para todos","Hay que repartir una reserva limitada.",[
    ["Reparar canales de riego",8,7,"Los canales sin fugas reducen las pérdidas."],
    ["Regar todo el día",-11,-4,"El riego prolongado desperdicia agua."],
    ["Acordar turnos de riego",6,8,"Los turnos permiten repartir el agua."]
  ]],
  ["🌳","El futuro del valle","Elijan una acción para proteger el valle.",[
    ["Cuidar la ribera con árboles",-4,12,"Los árboles protegen el suelo y ofrecen refugio."],
    ["Compartir consejos de ahorro",3,7,"Compartir hábitos ayuda a toda la comunidad."],
    ["Usar toda la reserva",-12,-8,"Planificar el consumo conserva agua para todos."]
  ]],
  ["🚰","El grifo gotea","Un grifo continúa goteando.",[
    ["Instalar una llave nueva",8,2,"Arreglar un grifo evita pérdidas constantes."],
    ["Colocar una botella debajo",3,1,"Recolectar gotas ayuda, pero no arregla la causa."],
    ["Ignorar el goteo",-7,-3,"Muchos goteos pequeños representan una gran pérdida."]
  ]],
  ["🥗","Restos en la cocina","El agua para lavar verduras tiene restos.",[
    ["Usarla para plantas",4,5,"El agua limpia sobrante puede reutilizarse."],
    ["Escurrir verduras una a una",6,2,"Usar agua una sola vez reduce el consumo."],
    ["Lavar todo con el grifo abierto",-8,-2,"El grifo abierto aumenta mucho el consumo."]
  ]],
  ["👕","La ropa sucia","Hay una carga pequeña de ropa.",[
    ["Esperar y usar carga completa",7,2,"Una carga completa aprovecha mejor el agua."],
    ["Lavar con poco contenido",-4,-1,"Usar la lavadora a medias desperdicia recursos."],
    ["Reutilizar agua segura",5,4,"Reutilizar agua segura puede ahorrar recursos."]
  ]],
];

const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = items => {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
};
const clamp = value => Math.max(0, Math.min(100, value));
const impact = value => value > 0 ? random(value - 1, value + 2) : value < 0 ? random(value - 2, value + 1) : 0;

const state = {
  day: 0,
  water: random(60, 75),
  health: random(45, 60),
  selected: false,
  missions: shuffle([...missions]).slice(0, 7)
};

const el = Object.fromEntries([
  "water-value","health-value","day-value","water-fill","health-fill",
  "water-meter","health-meter","mission-tag","mission-step","mission-content",
  "mission-emoji","mission-title","mission-description","choices","result-panel",
  "result-icon","result-title","score-summary","water-score","health-score",
  "result-message","learning-tip","next-button"
].map(id => [id, document.querySelector("#" + id)]));

function dashboard() {
  el["water-value"].textContent = state.water;
  el["health-value"].textContent = state.health;
  el["day-value"].textContent = state.day + 1;
  el["water-fill"].style.width = state.water + "%";
  el["health-fill"].style.width = state.health + "%";
  el["water-meter"].setAttribute("aria-valuenow", state.water);
  el["health-meter"].setAttribute("aria-valuenow", state.health);
}

function render() {
  state.selected = false;
  const [emoji, title, description, choices] = state.missions[state.day];
  el["mission-tag"].textContent = "RETO DEL DÍA";
  el["mission-step"].textContent = String(state.day + 1).padStart(2, "0") + " — 07";
  el["mission-emoji"].textContent = emoji;
  el["mission-title"].textContent = title;
  el["mission-description"].textContent = description;
  el["choices"].replaceChildren();
  el["result-panel"].hidden = true;
  el["mission-content"].hidden = false;

  shuffle([...choices]).forEach(([text, water, health, tip]) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.innerHTML = `<span class="choice-title"></span>`;
    button.querySelector("span").textContent = text;
    button.onclick = () => choose(water, health, tip);
    el["choices"].append(button);
  });
  dashboard();
}

function score(value) {
  return value > 0 ? "+" + value : value < 0 ? "−" + Math.abs(value) : "0";
}

function choose(waterValue, healthValue, tip) {
  if (state.selected) return;
  state.selected = true;

  const waterEarned = impact(waterValue);
  const healthEarned = impact(healthValue);
  const beforeWater = state.water;
  const beforeHealth = state.health;
  state.water = clamp(state.water + waterEarned - 4);
  state.health = clamp(state.health + healthEarned);
  const waterChange = state.water - beforeWater;
  const healthChange = state.health - beforeHealth;

  dashboard();
  el["mission-content"].hidden = true;
  el["result-panel"].hidden = false;
  el["score-summary"].hidden = false;
  el["water-score"].textContent = score(waterChange);
  el["health-score"].textContent = score(healthChange);
  el["water-score"].className = "score-value " + (waterChange > 0 ? "positive" : waterChange < 0 ? "negative" : "neutral");
  el["health-score"].className = "score-value " + (healthChange > 0 ? "positive" : healthChange < 0 ? "negative" : "neutral");

  const positive = waterChange >= 0 && healthChange >= 0;
  el["result-icon"].textContent = positive ? "✨" : "💡";
  el["result-title"].textContent = positive ? "¡El valle te lo agradece!" : "Cada decisión es una oportunidad";
  el["result-message"].textContent = `Consumo diario: −4 de agua. Tu acción: ${waterEarned > 0 ? "+" : ""}${waterEarned} de agua y ${healthEarned > 0 ? "+" : ""}${healthEarned} de salud.`;
  el["learning-tip"].textContent = "¿Sabías que… " + tip;

  const last = state.day === state.missions.length - 1;
  el["next-button"].textContent = last ? "Ver resultado" : "Siguiente día";
  el["next-button"].setAttribute("aria-label", last ? "Ver resultado final" : "Ir al siguiente día");
}

function ending() {
  const won = state.water >= 80 && state.health >= 90;
  el["score-summary"].hidden = true;
  el["mission-tag"].textContent = won ? "MISIÓN CUMPLIDA" : "FIN DE LA AVENTURA";
  el["mission-step"].textContent = "07 — 07";
  el["mission-content"].hidden = true;
  el["result-panel"].hidden = false;
  el["result-icon"].textContent = won ? "🏆" : "🌱";
  el["result-title"].textContent = won ? "¡El valle está a salvo!" : "El valle necesita más ayuda";
  el["result-message"].textContent = won
    ? "Gracias a tus decisiones, la comunidad tiene agua y la naturaleza puede recuperarse."
    : "Tus decisiones ayudaron, pero el valle necesita más agua y cuidados.";
  el["learning-tip"].textContent = `Resultado final: ${state.water} de agua y ${state.health} de salud.`;
  el["next-button"].textContent = "Jugar de nuevo";
  el["next-button"].setAttribute("aria-label", "Reiniciar la aventura");
}

el["next-button"].onclick = () => {
  if (state.day === 6 && state.selected) {
    if (el["mission-tag"].textContent.includes("MISIÓN") || el["mission-tag"].textContent.includes("AVENTURA")) {
      state.day = 0;
      state.water = random(60, 75);
      state.health = random(45, 60);
      state.missions = shuffle([...missions]).slice(0, 7);
      render();
    } else {
      ending();
    }
  } else {
    state.day++;
    render();
  }
};

render();

};

render();
