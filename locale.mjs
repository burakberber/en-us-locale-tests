export function amount(input) {
  if (!/^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(input)) {
    throw new RangeError('Invalid US dollar amount')
  }
  const [whole, cents = ''] = input.replaceAll(',', '').split('.')
  return whole + '.' + cents.padEnd(2, '0')
}

export function date(input) {
  const parts = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input)
  if (!parts) throw new RangeError('Expected MM/DD/YYYY')
  const [, month, day, year] = parts
  const iso = [year, month, day].join('-')
  const stamp = new Date(iso + 'T00:00:00Z')
  if (Number.isNaN(stamp.getTime()) || stamp.toISOString().slice(0, 10) !== iso) {
    throw new RangeError('Invalid calendar date')
  }
  return iso
}

export function search(input) {
  return input.normalize('NFC').toLocaleLowerCase('en-US')
}
