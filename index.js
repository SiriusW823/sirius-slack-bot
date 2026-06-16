require('dotenv').config();
const { App } = require('@slack/bolt');
const fetch = require('node-fetch');

// ─── App Initialization ──────────────────────────────────────────────────────
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
});

// ─── /sirius-hello ───────────────────────────────────────────────────────────
// Greets the user with a random motivational message
app.command('/sirius-hello', async ({ command, ack, respond }) => {
  await ack();
  const messages = [
    `Hey <@${command.user_id}>! 👋 Ready to build something awesome today?`,
    `Hello <@${command.user_id}>! ✨ The best time to ship is right now!`,
    `Hi <@${command.user_id}>! 🚀 Every line of code gets you closer to launch!`,
    `Greetings <@${command.user_id}>! 🌟 You're a Hack Club superstar!`,
    `Hey <@${command.user_id}>! 💡 What cool thing are you shipping today?`,
  ];
  const msg = messages[Math.floor(Math.random() * messages.length)];
  await respond({ text: msg, response_type: 'in_channel' });
});

// ─── /sirius-weather ─────────────────────────────────────────────────────────
// Fetches current weather for a given city (no API key needed via wttr.in)
app.command('/sirius-weather', async ({ command, ack, respond }) => {
  await ack();
  const city = command.text.trim();
  if (!city) {
    await respond('Usage: `/sirius-weather <city>` — e.g. `/sirius-weather Tokyo`');
    return;
  }
  try {
    const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('City not found');
    const data = await res.json();
    const current = data.current_condition[0];
    const desc = current.weatherDesc[0].value;
    const tempC = current.temp_C;
    const tempF = current.temp_F;
    const humidity = current.humidity;
    const feelsC = current.FeelsLikeC;
    const wind = current.windspeedKmph;
    await respond({
      response_type: 'in_channel',
      text: `🌤️ Weather in *${city}*`,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `🌤️ *Weather in ${city}*\n*${desc}*\n🌡️ ${tempC}°C / ${tempF}°F  |  Feels like ${feelsC}°C\n💧 Humidity: ${humidity}%  |  💨 Wind: ${wind} km/h`,
          },
        },
      ],
    });
  } catch {
    await respond(`❌ Couldn't find weather for *${city}*. Check the city name and try again.`);
  }
});

// ─── /sirius-fact ────────────────────────────────────────────────────────────
// Returns a random fun fact
app.command('/sirius-fact', async ({ ack, respond }) => {
  await ack();
  try {
    const res = await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random?language=en');
    const data = await res.json();
    await respond({
      response_type: 'in_channel',
      text: `🧠 *Fun Fact*\n${data.text}`,
    });
  } catch {
    // Fallback facts if API is down
    const fallback = [
      'Honey never spoils — archaeologists have found 3,000-year-old honey in Egyptian tombs that was still good.',
      'A group of flamingos is called a "flamboyance."',
      'Octopuses have three hearts and blue blood.',
      'The shortest war in history lasted only 38–45 minutes (Anglo-Zanzibar War, 1896).',
      'Bananas are berries, but strawberries are not.',
    ];
    const fact = fallback[Math.floor(Math.random() * fallback.length)];
    await respond({ response_type: 'in_channel', text: `🧠 *Fun Fact*\n${fact}` });
  }
});

// ─── /sirius-calc ────────────────────────────────────────────────────────────
// Evaluates a safe math expression
app.command('/sirius-calc', async ({ command, ack, respond }) => {
  await ack();
  const expr = command.text.trim();
  if (!expr) {
    await respond('Usage: `/sirius-calc <expression>` — e.g. `/sirius-calc 2 + 2 * 10`');
    return;
  }
  // Allow only safe math characters
  if (!/^[\d\s\+\-\*\/\.\(\)\%\^]+$/.test(expr)) {
    await respond('❌ Only numbers and operators `+ - * / ( ) % .` are allowed.');
    return;
  }
  try {
    // Safe eval: only math characters passed the regex above
    // eslint-disable-next-line no-eval
    const result = Function(`"use strict"; return (${expr})`)();
    if (!isFinite(result)) throw new Error('Result is not finite');
    await respond({
      response_type: 'in_channel',
      text: `🧮 \`${expr}\` = *${result}*`,
    });
  } catch {
    await respond(`❌ Couldn't calculate \`${expr}\`. Check your expression and try again.`);
  }
});

// ─── /sirius-8ball ───────────────────────────────────────────────────────────
// Magic 8-ball: answers any yes/no question
app.command('/sirius-8ball', async ({ command, ack, respond }) => {
  await ack();
  const question = command.text.trim();
  if (!question) {
    await respond('Usage: `/sirius-8ball <your question>` — e.g. `/sirius-8ball Will I ship today?`');
    return;
  }
  const answers = [
    '🎱 It is certain.',
    '🎱 Without a doubt.',
    '🎱 Yes, definitely!',
    '🎱 You may rely on it.',
    '🎱 Most likely.',
    '🎱 Signs point to yes.',
    '🎱 Reply hazy, try again.',
    '🎱 Ask again later.',
    '🎱 Better not tell you now.',
    '🎱 Cannot predict now.',
    '🎱 Don\'t count on it.',
    '🎱 My reply is no.',
    '🎱 Very doubtful.',
    '🎱 Outlook not so good.',
  ];
  const answer = answers[Math.floor(Math.random() * answers.length)];
  await respond({
    response_type: 'in_channel',
    text: `❓ *${question}*\n${answer}`,
  });
});

// ─── Start the bot ────────────────────────────────────────────────────────────
(async () => {
  await app.start();
  console.log('⚡️ Sirius Slack Bot is running!');
  console.log('Commands: /sirius-hello, /sirius-weather, /sirius-fact, /sirius-calc, /sirius-8ball');
})();
