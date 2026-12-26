/** Splits a content file into its "name: value" lines between --- marks and the text below them. */
export function parseMarkdown(file: string): { fields: Record<string, string>; body: string } {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(file.replace(/\r\n/g, '\n'))
  if (!match) throw new Error('The file must start with its title and summary between --- lines.')
  const fields: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':')
    if (colon > 0) fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim()
  }
  return { fields, body: match[2].trim() }
}
