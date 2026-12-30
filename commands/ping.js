export function ping(message) {
  // if the message says "ping" (case insensitive), then reply with "Pong!"
  if (message.content.toLowerCase() === "ping") {
    message.reply("Pong!")
  }
}