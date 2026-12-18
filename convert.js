// Convert a CSV file (id,name,qty) to JSON on stdout.
// Usage: node convert.js data/items.csv
const fs = require('fs');

function parse(text) {
  const [head, ...lines] = text.trim().split(/\r?\n/);
  const cols = head.split(',');
  return lines.map(l => {
    const v = l.split(',');
    return Object.fromEntries(cols.map((c, i) => [c, v[i]]));
  });
}

function convert(rows) {
  return rows.map(r => ({
    id: Number(r.id),
    name: r.name,
    qty: Number(r.qty),
  }));
}

module.exports = { parse, convert };

if (require.main === module) {
  const file = process.argv[2] || 'data/items.csv';
  const out = convert(parse(fs.readFileSync(file, 'utf8')));
  process.stdout.write(JSON.stringify(out, null, 2) + '\n');
}
