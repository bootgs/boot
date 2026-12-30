/**
 * Sends one request to the GitHub REST API.
 *
 * @param   {typeof fetch} send - The function that sends the request: `fetch`, or a stand-in in a test.
 * @param   {string} token - The token of the request.
 * @param   {string} method - The HTTP method.
 * @param   {string} path - Path after `https://api.github.com`, with the leading `/`.
 * @param   {unknown} [body] - The body, sent as JSON; none when it is left out.
 * @returns {Promise<unknown>} The answer, parsed from JSON; `null` when the status is 404.
 * @throws  {Error} When the status is another one outside 200–299; the message names the method, the
 *   path and the status.
 */
export async function request(send, token, method, path, body) {
  const response = await send(`https://api.github.com${path}`, {
    method,
    headers: {
      "Accept": "application/vnd.github+json",
      "Authorization": `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(body === undefined ? {} : { "Content-Type": "application/json" })
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) })
  });

  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${method} ${path} answered ${response.status}`);

  return response.json();
}
