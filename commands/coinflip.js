export async function coinflip(message) {
  const result = Math.random() < 0.5
  await message.channel.send(result ? "Coinflip: Tails" : "Coinflip: Heads")
}