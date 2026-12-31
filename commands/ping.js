// if the message says "ping" (case insensitive), then reply with "Pong!"
export async function ping(message) {
  await message.reply("Pong!")
}