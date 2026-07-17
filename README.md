# Sirius Slack Bot

Sirius is a small Slack bot built for Hack Club Stardance. It runs on Node.js with the Slack Bolt framework and is hosted on Hack Club Nest.

## Commands

| Command                     | What it does                         | Example                            |
| --------------------------- | ------------------------------------ | ---------------------------------- |
| `/sirius-hello`             | Sends a random motivational greeting | `/sirius-hello`                    |
| `/sirius-weather <city>`    | Shows the current weather for a city | `/sirius-weather Tokyo`            |
| `/sirius-fact`              | Sends a random fun fact              | `/sirius-fact`                     |
| `/sirius-calc <expression>` | Evaluates math, powers, and roots     | `/sirius-calc sqrt(81) + 2 ^ 3`    |
| `/sirius-8ball <question>`  | Gives a Magic 8-Ball-style answer    | `/sirius-8ball Will I ship today?` |

## Built With

* Node.js 18+
* [Slack Bolt for JavaScript](https://slack.dev/bolt-js/)
* Slack Socket Mode
* [wttr.in](https://wttr.in) for weather data
* [Useless Facts API](https://uselessfacts.jsph.pl) for random facts
* Hack Club Nest for hosting

## Setup

### 1. Create the Slack App

Open [Slack API Apps](https://api.slack.com/apps), select **Create New App**, and choose **From scratch**.

Name the app `Sirius Bot`, then select the workspace where you want to install it.

### 2. Enable Socket Mode

In the app settings:

1. Open **Settings → Socket Mode**.
2. Enable Socket Mode.
3. Create an app-level token with the `connections:write` scope.
4. Save the token beginning with `xapp-`.

### 3. Add Bot Permissions

Open **Features → OAuth & Permissions** and add these bot token scopes:

* `commands`
* `chat:write`

### 4. Create the Slash Commands

Open **Features → Slash Commands** and create the following commands:

```text
/sirius-hello
/sirius-weather
/sirius-fact
/sirius-calc
/sirius-8ball
```

Because the app uses Socket Mode, the request URL is not used. Slack may still require a valid URL in the form, so a placeholder URL can be entered.

### 5. Install the App

Open **Settings → Install App** and select **Install to Workspace**.

After installation, copy the bot token beginning with `xoxb-`.

## Running Locally

Clone the repository:

```bash
git clone <repository-url>
cd sirius-slack-bot
```

Create a `.env` file in the project directory:

```env
SLACK_BOT_TOKEN=xoxb-your-bot-token-here
SLACK_APP_TOKEN=xapp-your-app-token-here
PORT=3000
```

Install the dependencies and start the bot:

```bash
npm install
npm start
```

## Deploying on Hack Club Nest

Clone the repository onto your Nest account and create the same `.env` file used for local development.

Create the following systemd user service:

```text
~/.config/systemd/user/sirius-bot.service
```

Add this configuration:

```ini
[Unit]
Description=Sirius Slack Bot
After=network.target

[Service]
Type=simple
WorkingDirectory=/home/your-username/sirius-slack-bot
ExecStart=/usr/bin/node index.js
Restart=on-failure
EnvironmentFile=/home/your-username/sirius-slack-bot/.env

[Install]
WantedBy=default.target
```

Replace `your-username` with your Nest username, then reload systemd and start the service:

```bash
systemctl --user daemon-reload
systemctl --user enable --now sirius-bot
```

Check whether the bot is running:

```bash
systemctl --user status sirius-bot
```

View recent logs:

```bash
journalctl --user -u sirius-bot -n 100
```

Follow the logs in real time:

```bash
journalctl --user -u sirius-bot -f
```

## License

This project is available under the [MIT License](LICENSE).
