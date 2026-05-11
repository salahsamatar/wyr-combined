// makes the fetch request to get a random question from the express server
// using just /wyr instead of the full url so it works on azure too
export async function getRandomQuestion() {
  const response = await fetch('/wyr')
  const data = await response.json()
  return data
}