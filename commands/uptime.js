export async function uptime(message) {
  const uptime = formatUptime(message.client.uptime)
  await message.channel.send(`I have been online for ${uptime}`)
}

function formatUptime(miliseconds) {
  const seconds = Math.floor(miliseconds / 1000)
  const d = Math.floor(seconds / (3600*24))
  const h = Math.floor(seconds % (3600*24) / 3600)
  const m = Math.floor(seconds % 3600 / 60)
  const s = Math.floor(seconds % 60)
  const ms = miliseconds % 1000
  return `${d}d ${h}h ${m}m ${s}s ${ms}ms`
}