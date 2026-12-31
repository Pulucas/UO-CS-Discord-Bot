import { getDate } from "./getDate.js"

// Custom log function
export function log(type, ...args) {
  // there will be 3 types: INFO, USER, ERROR
  const prefix = `${getDate()} [${type}]`

  if (type === "INFO" || type === "USER")
    console.log(prefix, ...args)
  else if (type === "WARN")
    console.error(prefix, ...args)
  else if (type === "ERROR")
    console.error(prefix, ...args)
  else
    console.error(`${getDate()} [ERROR] used log function incorrectly, type "${type} is not "INFO" or "ERROR"`)
}