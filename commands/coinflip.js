export function coinflip(message) {
  const result = Math.random() < 0.5
  message.channel.send(result ? "Coinflip: Tails" : "Coinflip: Heads")
}