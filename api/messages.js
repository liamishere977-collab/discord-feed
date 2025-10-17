export default async function handler(req, res) {
  const TOKEN = process.env.DISCORD_BOT_TOKEN;
  const CHANNEL_ID = process.env.DISCORD_CHANNEL_ID;

  const response = await fetch(
    `https://discord.com/api/v10/channels/${CHANNEL_ID}/messages?limit=10`,
    {
      headers: { Authorization: `Bot ${TOKEN}` },
    }
  );

  const data = await response.json();
  res.status(200).json(data);
}
