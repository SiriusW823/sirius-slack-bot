# Sirius Slack Bot 🤖

A Hack Club Stardance Slack bot built with Node.js and the Bolt framework. Deployed on Hack Club Nest for 24/7 uptime.

## Commands

| Command | Description | Example |
|---------|-------------|---------|
| `/sirius-hello` | Get a random motivational greeting | `/sirius-hello` |
| `/sirius-weather <city>` | Current weather for any city worldwide | `/sirius-weather Tokyo` |
| `/sirius-fact` | Random fun fact | `/sirius-fact` |
| `/sirius-calc <expression>` | Safe math calculator | `/sirius-calc (12 + 8) * 5` |
| `/sirius-8ball <question>` | Magic 8-ball answers | `/sirius-8ball Will I ship today?` |

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: [@slack/bolt](https://slack.dev/bolt-js/) with Socket Mode
- **APIs**: [wttr.in](https://wttr.in) (weather), [uselessfacts](https://uselessfacts.jsph.pl) (facts)
- **Hosting**: Hack Club Nest (24/7 via systemd)

## Setup

### 1. Create a Slack App

1. Go to [api.slack.com/apps](https://api.slack.com/apps) → **Create New App** → **From scratch**
2. Name it `Sirius Bot` and select your workspace
3. Under **Settings** → **Socket Mode** → enable it → generate an **App-Level Token** with `connections:write` scope → copy it (starts with `xapp-`)
4. Under **Features** → **OAuth & Permissions** → add these **Bot Token Scopes**:
   - `commands`
   - `chat:write`
5. Under **Features** → **Slash Commands** → create each command:
   - `/sirius-hello`, `/sirius-weather`, `/sirius-fact`, `/sirius-calc`, `/sirius-8ball`
   - Set Request URL to anything (Socket Mode ignores it)
6. Under **Settings** → **Install App** → install to workspace → copy the **Bot User OAuth Token** (starts with `xoxb-`)

### 2. Local Setup

```bash
git clone https://github.com/<your-username>/sirius-slack-bot
cd sirius-slack-bot
npm install
cp .env.example .env
# Edit .env and fill in your tokens
node index.js
```

### 3. Deploy to Hack Club Nest (24/7)

```bash
# SSH into Nest
ssh <username>@hackclub.app

# Upload your project (excluding node_modules and .env)
# Then on Nest:
cd slack-bot
npm install
cp .env.example .env
nano .env   # paste your tokens

# Set up systemd service
mkdir -p ~/.config/systemd/user
cp slackbot.service ~/.config/systemd/user/
# Edit WorkingDirectory and EnvironmentFile paths in the service file
nano ~/.config/systemd/user/slackbot.service

systemctl --user enable slackbot.service
systemctl --user start slackbot.service
loginctl enable-linger $USER

# Check logs
journalctl --user -u slackbot.service -f
```

## License

MIT
