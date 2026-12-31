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
  // check to make sure arguments were passed, otherwise tell the user how to use the `role` command
  if (message.content.split(' ').length !== 3 || // role command needs to have 2 arguments
      message.mentions.roles.size === 0 || // needs to have more than 1 role mentioned
      (message.content.split(' ')[1] !== "add" &&
       message.content.split(' ')[1] !== "remove") // action needs to be either "add" or "remove"
     ) {
    const sentMessage = await message.reply(`Command usage: ${prefix}role <add/remove> <@role>`)
    message.delete() // delete user's message
    log("INFO", "Deleted user's message")
    await sleep(10000) // wait 10 seconds before...
    sentMessage.delete() // deleting bot's reply
    log("INFO", "Deleted bots's message")
    return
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
    message.reply(`Not allowed to give yourself ${roleAsked}`)
    return
  }

  // check if the user wanted to add or remove the role
  const action = message.content.split(' ')[1].toLowerCase()
  if (action === "add")
    message.member.roles.add(roleAsked)

  if (action === "remove")
    message.member.roles.remove(roleAsked)

  const sentMessage = await message.reply(`Role ${roleAsked} given to ${message.member}`)
  message.delete()
  await sleep(10000)
  sentMessage.delete()
}