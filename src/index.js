import {
    DiscordHono,
    $channels$_$messages,
    $guilds$_$bans
} from "discord-hono"

const seen = new Set()

const app = new DiscordHono()
    .cron("* * * * *", async (c) => {
        console.log(c.env.DISCORD_APPLICATION_ID, c.env.DISCORD_TOKEN, c.env.CHANNEL_ID, c.env.GUILD_ID)
        const messages = await fetch("https://discord.com/api/v10/channels/" + c.env.CHANNEL_ID + "/messages?limit=10", {
            headers: {
                "Authorization": `Bot ${c.env.DISCORD_TOKEN}`
            }
        }).then(res => res.json()
        )
        for (const msg of messages.reverse()) {
            if (seen.has(msg.id)) continue

            seen.add(msg.id)

            if (msg.author.bot) continue

            await fetch(
                `https://discord.com/api/v10/channels/${c.env.CHANNEL_ID}/messages/${msg.id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bot ${c.env.DISCORD_TOKEN}`
                    }
                }
            )

            await fetch(`https://discord.com/api/v10/guilds/${c.env.GUILD_ID}/bans/${msg.author.id}`, {
                method: "PUT",
                headers: {
                    "Authorization": `Bot ${c.env.DISCORD_TOKEN}`
                },
                body: JSON.stringify({
                    reason: "Potentially Hacked Account"
                })
            }
            )
        }
        if (seen.size > 5000) {
            seen.clear()
        }
    })

export default app