function normalizeText(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function includesPhrase(text, phrase) {
  return new RegExp(`(^| )${escapeRegExp(phrase)}( |$)`).test(text);
}

const aliases = {
  'gta v': 'Grand Theft Auto V',
  'gta 5': 'Grand Theft Auto V',
  gtav: 'Grand Theft Auto V',
  ps2: 'PCSX2',
  stardew: 'Stardew Valley',
  cyberpunk: 'Cyberpunk 2077',
  'red dead': 'Red Dead Redemption 2'
};

function findRequirement(message, database) {
  const normalizedMessage = normalizeText(message);

  for (const [alias, canonical] of Object.entries(aliases)) {
    if (includesPhrase(normalizedMessage, normalizeText(alias))) {
      return database.find((item) => normalizeText(item.nome) === normalizeText(canonical));
    }
  }

  return database.find((item) => includesPhrase(normalizedMessage, normalizeText(item.nome)));
}

module.exports = { findRequirement, normalizeText };
