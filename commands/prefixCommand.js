const prefix = process.env.prefix

// sends the bot's current prefix to the currently channel
// had to name `prefixCommand` because `prefix` was already taken by the variable which stores the bot's prefix
export async function prefixCommand(message) {
  await message.channel.send(`My prefix is: \`${prefix}\``)
}