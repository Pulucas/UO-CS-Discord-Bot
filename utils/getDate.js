// This function is used everytime I print to the console
// It gets the date from your computer and formats it nicely
export function getDate() {
  const date = new Date()
  return "[" + date.toDateString() + " " + date.getHours().toString().padStart(2, 0) + ":" + date.getMinutes().toString().padStart(2, 0) + "]"
}