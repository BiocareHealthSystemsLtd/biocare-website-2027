/** Reads a CSV file as Excel or Google Sheets saves it: quoted cells, line breaks inside cells. */
export function parseCsv(file: string): Record<string, string>[] {
  const text = file.replace(/^\uFEFF/, '')
  // Excel uses ; instead of , on computers set to some languages.
  const firstLine = text.slice(0, text.search(/[\r\n]|$/))
  const separator = firstLine.split(';').length > firstLine.split(',').length ? ';' : ','

  const rows: string[][] = [[]]
  let cell = ''
  let quoted = false
  const endCell = () => {
    rows[rows.length - 1].push(cell.trim())
    cell = ''
  }
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char !== '"') cell += char
      else if (text[i + 1] === '"') cell += text[++i]
      else quoted = false
    } else if (char === '"') quoted = true
    else if (char === separator) endCell()
    else if (char === '\n') {
      endCell()
      rows.push([])
    } else if (char !== '\r') cell += char
  }
  endCell()

  const [headings, ...lines] = rows
  const names = headings.map((heading) => heading.toLowerCase())
  return lines
    .filter((line) => line.some(Boolean))
    .map((line) => Object.fromEntries(names.map((name, index) => [name, line[index] ?? ''])))
}
