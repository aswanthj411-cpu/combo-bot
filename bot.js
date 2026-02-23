const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

/* ==============================
   STRONG META COMBO DATABASE
============================== */

const combos = {

  // MYTHICAL / META FRUITS
  dragon: "🐉 Dragon Combo:\nGodhuman C → Dragon C → Dragon X → CDK Z → CDK X → Dragon V",

  dough: "🍩 Dough Combo:\nGodhuman C → Dough C → Dough V → Dough X → CDK Z → CDK X",

  kitsune: "🦊 Kitsune Combo:\nSharkman X → Kitsune C → Kitsune Z → CDK Z → CDK X → Kitsune X",

  portal: "🌀 Portal Combo:\nPortal V → Godhuman C → CDK Z → CDK X → Portal Z → Portal X",

  spirit: "👻 Spirit Combo:\nGodhuman C → Spirit V → Spirit C → CDK Z → CDK X",

  leopard: "🐆 Leopard Combo:\nGodhuman C → Leopard C → Leopard X → CDK Z → CDK X",

  venom: "☠ Venom Combo:\nGodhuman C → Venom C → Venom V → CDK Z → CDK X",

  control: "🎮 Control Combo:\nControl V → Godhuman C → CDK Z → CDK X → Control C",

  shadow: "🌑 Shadow Combo:\nGodhuman C → Shadow C → Shadow V → CDK Z → CDK X",

  // ELEMENTAL FRUITS
  light: "⚡ Light Combo:\nGodhuman C → Light C → Light X → CDK Z → CDK X",

  magma: "🌋 Magma Combo:\nGodhuman C → Magma C → Magma V → CDK Z → CDK X",

  ice: "🧊 Ice Combo:\nIce V → Godhuman C → CDK Z → CDK X → Ice X",

  flame: "🔥 Flame Combo:\nGodhuman C → Flame C → Flame X → CDK Z → CDK X",

  rumble: "⚡ Rumble Combo:\nGodhuman C → Rumble C → Rumble V → CDK Z → CDK X",

  // SWORDS
  cdk: "⚔️ CDK Combo:\nGodhuman C → CDK Z → CDK X → Fruit C → Fruit V",

  gravity: "⚔️ Gravity Blade Combo:\nGravity Z → Gravity X → Godhuman C → Fruit C → Fruit V",

  tushita: "⚔️ Tushita Combo:\nGodhuman C → Tushita Z → Tushita X → Fruit C",

  yama: "⚔️ Yama Combo:\nGodhuman C → Yama Z → Yama X → Fruit C",

  // MELEE
  godhuman: "🥋 Godhuman Combo:\nGodhuman C → Godhuman Z → CDK Z → Fruit C → Fruit X",

  sharkman: "🥋 Sharkman Combo:\nSharkman X → Sharkman Z → CDK Z → Fruit C → Fruit X",

  superhuman: "🥋 Superhuman Combo:\nSuperhuman C → Superhuman Z → CDK Z → Fruit C",

  deathstep: "🥋 Death Step Combo:\nDeath Step C → Death Step Z → CDK Z → Fruit C"
};

/* ==============================
   MESSAGE DETECTION
============================== */

client.on("messageCreate", message => {
  if (message.author.bot) return;

  const msg = message.content.toLowerCase();

  for (let key in combos) {
    if (msg.includes(key)) {
      message.reply(combos[key]);
      return;
    }
  }
});

/* ==============================
   LOGIN (SAFE METHOD)
============================== */

client.login(process.env.TOKEN);
