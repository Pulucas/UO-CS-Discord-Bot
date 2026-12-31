import { log } from "../utils/log.js"

export async function rng(message) {
  const args = message.content.split(' ')
  args.splice(0, 1)
  if (args.length > 2)
    return await message.reply("Too many arguments")
  for (const i in args) {
    args[i] = Number(args[i])
    if (!Number.isInteger(args[i]))
      return await message.reply("Arguments need to be integers")
  }

  let finalNumber
  if (args.length === 0) finalNumber = rngFunction(1, 100)
  if (args.length === 1) finalNumber = rngFunction(1, args[0])
  if (args.length === 2) finalNumber = rngFunction(args[0], args[1])

  if (!finalNumber) {
    log("WARN", "RNG: finalNumber has not been set, args.length must be a negative number!")
    finalNumber = "Did you break me? my computation has failed. What did you do!"
  }
  await message.channel.send(finalNumber.toString())
}

function rngFunction(min, max) {
  if (max - min < 0) {
    min = 1
    max = 100
  }
  const range = max - min
  return Math.floor(Math.random() * range) + 1 + min
}