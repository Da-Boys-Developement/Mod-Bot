import {Command, register, Option} from "discord-hono";

const commands = []

register(
    commands,
    process.env.DISCORD_APPLICATION_ID,
    process.env.DISCORD_TOKEN
)