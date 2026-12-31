import { log } from "../utils/log.js"
import { sleep } from "../utils/sleep.js"

const prefix = process.env.prefix

// Sets the current channel as the channel to watch for reactions
/*
  for a simplistic role distribution function, we'll have the user
  ask for the role in the channel instead of clicking on an emoji.
  then we will delete their message to keep the channel looking clean.
*/
export async function role(message) {
  // I only want this command to run when in the `roles` channel in the uocs discord server
  if (message.channelId !== "1587652971532124213") return

  // check to make sure arguments were passed, otherwise tell the user how to use the `role` command
  const args = message.content.split(' ')
  args.splice(0, 1)
  if (args.length !== 2 || // role command needs to have 2 arguments
      message.mentions.roles.size === 0 || // needs to have more than 1 role mentioned
      (args[0] !== "add" &&
       args[0] !== "remove") // action needs to be either "add" or "remove"
     ) {
    const sentMessage = await message.reply(`Command usage: ${prefix}role <add/remove> <@role>`)
    return await removeMessages(message, sentMessage) // remove messages so channel stays clean
  }

  // check the role they want
  const roleAsked = message.mentions.roles.first()
  
  // make sure it's in the list of allowed roles
  /*
    in my example these are the IDs of the 100, 200, 300, and 400 level roles in the CS community server.
    hardcoding them is the simplest way. a better way would be to get them dynamically by asking the user,
    then saving them to some file like a json or .env or even a database if you are so inclined.
  */
  const allowedRoles = [
    "1587650544955297842", // 100 Level Classes
    "1587650493969334292", // 200 Level Classes
    "1587650716850462771", // 300 Level Classes
    "1587650753047044106", // 400 Level Classes
    "1588013467401715792", // Freshman
    "1588013494111043705", // Sophmore
    "1588013502642266183", // Junior
    "1588013503250174082", // Senior
    "1588013945921212526", // Graduate
  ]
  if (!allowedRoles.includes(roleAsked.id)) {
    const sentMessage = await message.reply(`Not allowed to give yourself ${roleAsked}`)
    return await removeMessages(message, sentMessage)
  }

  // check if the user wanted to add or remove the role
  const action = args[0].toLowerCase()
  if (action === "add") {
    await message.member.roles.add(roleAsked)
    log("INFO", `Given role "${roleAsked.name}" (${roleAsked.id}) to ${message.author.username}`)
  }
  
  if (action === "remove") {
    await message.member.roles.remove(roleAsked)
    log("INFO", `Removed role "${roleAsked.name}" (${roleAsked.id}) from ${message.author.username}`)
  }

  const sentMessage = await message.reply(`Role ${roleAsked} ${action === "add" ? "given to" : "removed from"} ${message.member}`)
  await removeMessages(message, sentMessage)
}

// removes messages so the channel stays clean
async function removeMessages(message, sentMessage) {
  log("INFO", "Deleting user's message")
  await message.delete() // delete user's message
  await sleep(10000) // wait 10 seconds before...
  log("INFO", "Deleting bots's message")
  await sentMessage.delete() // deleting bot's reply
}