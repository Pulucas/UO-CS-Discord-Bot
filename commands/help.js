import { EmbedBuilder, Message } from "discord.js"
const prefix = process.env.prefix

export async function help(message) {
  const embed = new EmbedBuilder()
    .setTitle(`${message.client.user} Help Page`)
    .setColor("#ffff00")
    .setDescription(`Prefix "${prefix}"

    **Commands:**
    Help = Typing "Help" In Chat Will Bring Up This Page! Which Is What You Just Did! Congrats!
    
    Ping = Just Type "Ping" In Chat And You'll Recieve Back "Pong"! It's Just That Easy!

    Uptime = Tells You How Long The Bot's Been Up And Running For!

    Rng = A Random Number Generator That Works By Typing "rng <min> <max>", Which Will Give You A Random Number Between <min>-<max>. Not giving min or max returns a number between 1-100. Giving only one number returns a random number between 1-<max>.

    Coinflip = Test your luck and flip that coin!

    Animal = "${prefix}animals" show you a list of animals you can fetch. "${prefix}animal <your choice of animal>" sends a picture of the chosen animal in the channel

    Role: Give yourself one of the self service roles

    **Not A Command:**

    Member Greeter = Sends A Hello Message In "welcome-messages" Channel When Someone Joins The Server!
  `)
  await message.channel.send({ embeds: [embed] })
}