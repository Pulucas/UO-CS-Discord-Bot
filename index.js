// All downloaded packages are imported at the top of the file
import { Events, Client, GatewayIntentBits, OAuth2Scopes, PermissionFlagsBits, ChannelType } from "discord.js"
const token = process.env.token
const prefix = process.env.prefix

// Importing custom functions from `command/`
/*
there are better ways of doing this, but for readability to beginner programmers, this will work fine
and it helps show the idea that putting functions into their own files make the main file go
from hundreds of lines of code, to a few lines.
*/
import { coinflip } from "./commands/coinflip.js"
import { help } from "./commands/help.js"
import { ping } from "./commands/ping.js"
import { prefixCommand } from "./commands/prefixCommand.js"
import { rng } from "./commands/rng.js"
import { role } from "./commands/role.js"
import { uptime } from "./commands/uptime.js"

// Importing custom functions from `utils/`
import { log } from "./utils/log.js"

// All global scope variables are set at the top of the file, after the imports
const bot_intents = [GatewayIntentBits.Guilds, // Allows you to get a list of guilds and guild channels and guild related events (like Events.GuildMemberAdd) that the bot has access to
                     GatewayIntentBits.GuildMembers, // ALlows you to get list of guild members, and get events for GUILD_MEMBER_ADD, GUILD_MEMBER_UPDATE, GUILD_MEMBER_REMOVE, "Server Members Intent" must be enabled in the discord developer portal
                     GatewayIntentBits.GuildMessages, // Allows you to receive messages from guild channels the bot can see
                     GatewayIntentBits.MessageContent] // Allows you to read the content of the message that was sent. "Message Content Intent" must be enabled in the discord developer portal
const client = new Client({ intents: bot_intents })

// This function runs the first time the discord bot says it's 'Ready' (ClientReady), meaning when it's connected to discord's servers
client.once(Events.ClientReady, async () => {
  const invite = client.generateInvite({
    permissions: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ManageRoles, PermissionFlagsBits.ManageMessages],
    scopes: [OAuth2Scopes.Bot],
  })
  log("INFO", "Ready!")
  log("INFO", "Logged in as:", client.user.username)
  log("INFO", "Invite:", invite)
  log("INFO", "Servers:", client.guilds.cache.map(server => server.name))
})

// This function runs every time someone joins a server (GuildMemeberAdd)
// It sends a message to the channel with the name "welcome", welcoming the user to the server
client.on(Events.GuildMemberAdd, async (member) => {
  log("INFO", `${member.guild.name} | ${member.user.username} (${member.id}) Joined`)
  const channel = member.guild.channels.cache.find(channel => channel.name.includes("welcome")) // find the welcome channel
  if (!channel || channel.type != ChannelType.GuildText) return // ignore if we don't have a channel to send the message in
  const members = (await member.guild.members.fetch()).filter(member => !member.user.bot) // list of members excluding bots
  const memberCount = members.size
  let memberCountSuffix = "th"
  if (memberCount % 10 === 1 && memberCount !== 11) memberCountSuffix = "st"
  if (memberCount % 10 === 2 && memberCount !== 12) memberCountSuffix = "nd"
  if (memberCount % 10 === 3 && memberCount !== 13) memberCountSuffix = "rd"
  try {
    await channel.send(`Welcome to the server ${member}! You are the ${memberCount}${memberCountSuffix} person to join the server.`)
  } catch (err) {
    log("ERROR", "Couldn't send welcome message to welcome channel:", err)
  }
})

// This function runs every time someone sends a message in a channel which the bot can see (MessageCreate)
/*
  Note: "GatewayIntentBits.MessageContent" and "GatewayIntentBits.GuildMessages" must be in the bot_intents variable
  as well as "Message Content Intent" must be enabled in the discord developer portal to receive messages
*/
client.on(Events.MessageCreate, async (message) => {
  // Log messages (which can help with debugging)
  log("USER", `${message.guild.name} | ${message.author.username} | ${message.content}`)
  const mLow = message.content.toLowerCase()

  // put everything in a try catch block because some things can fail due to not
  // having enough certain permissions and we don't want that to crash the program
  try {
    if (mLow === "ping" || mLow === prefix + "ping") await ping(message)
    if (mLow.startsWith(prefix + "role")) await role(message) // use of prefix to guarantee the message is meant for the bot
    if (mLow === prefix + "prefix" || mLow === `<@${client.user.id}>prefix` || mLow === `<@${client.user.id}> prefix`) await prefixCommand(message)
    if (mLow === "help" || mLow === prefix + "help" || mLow === `<@${client.user.id}>help` || mLow === `<@${client.user.id}> help`) await help(message)
    if (mLow === prefix + "uptime") await uptime(message)
    if (mLow.startsWith(prefix + "rng")) await rng(message)
    if (mLow === prefix + "coinflip") await coinflip(message)
  } catch (err) {
    log("ERROR", "failed to run command:", err)
  }
})

// It is required to login to the bot, this tells discord which bot you are using
// Note: NEVER give your bot token out to anyone. The bot token gives complete control over the bot, with no verification needed to login
client.login(token)
