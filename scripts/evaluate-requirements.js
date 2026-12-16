const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { findRequirement, normalizeText } = require('../requirements');

const databasePath = path.join(__dirname, '..', 'data', 'requisitos-jogos.json');
const database = JSON.parse(fs.readFileSync(databasePath, 'utf8'));
const requiredFields = ['cpu', 'gpu', 'ram', 'armazenamento'];

assert.ok(Array.isArray(database), 'A base deve ser uma lista JSON.');
assert.ok(database.length > 0, 'A base não pode estar vazia.');

const names = new Set();
for (const item of database) {
  assert.ok(item.nome && item.categoria && item.plataforma, 'Cada registro precisa de nome, categoria e plataforma.');
  assert.ok(!names.has(normalizeText(item.nome)), `Nome duplicado: ${item.nome}`);
  names.add(normalizeText(item.nome));

  for (const level of ['requisitos_minimos', 'requisitos_recomendados']) {
    assert.ok(item[level], `${item.nome}: campo ${level} ausente.`);
    for (const field of requiredFields) {
      assert.ok(
        typeof item[level][field] === 'string' && item[level][field].trim(),
        `${item.nome}: ${level}.${field} deve ser texto não vazio.`
      );
    }
  }
}

const cases = [
  { query: 'Minecraft roda?', expected: true },
  { query: 'gta v roda?', expected: true },
  { query: 'gta 5 roda?', expected: true },
  { query: 'GTAV roda?', expected: true },
  { query: 'Grand Theft Auto V', expected: true },
  { query: 'PS2 no meu computador', expected: true },
  { query: 'PCSX2 requisitos', expected: true },
  { query: 'Dolphin funciona?', expected: true },
  { query: 'YUZU', expected: true },
  { query: 'RetroArch', expected: true },
  { query: 'Valorant', expected: true },
  { query: 'Stardew', expected: true },
  { query: 'Cyberpunk', expected: true },
  { query: 'Red Dead Redemption 2', expected: true },
  { query: 'GTA é uma sigla ambígua', expected: false },
  { query: 'GTAVILLE é um nome inventado', expected: false },
  { query: 'Meu processador é Intel Core i5', expected: false },
  { query: 'Tenho PS20 e preciso encontrar os requisitos', expected: false },
  { query: 'Preciso de ajuda com o computador', expected: false },
  { query: 'Quais jogos são divertidos?', expected: false }
];

const matrix = { truePositive: 0, falsePositive: 0, falseNegative: 0, trueNegative: 0 };

for (const testCase of cases) {
  const found = Boolean(findRequirement(testCase.query, database));
  if (testCase.expected && found) matrix.truePositive += 1;
  else if (!testCase.expected && found) matrix.falsePositive += 1;
  else if (testCase.expected && !found) matrix.falseNegative += 1;
  else matrix.trueNegative += 1;
}

const total = cases.length;
const accuracy = (matrix.truePositive + matrix.trueNegative) / total;
const precision = matrix.truePositive / (matrix.truePositive + matrix.falsePositive) || 0;
const recall = matrix.truePositive / (matrix.truePositive + matrix.falseNegative) || 0;
const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);

console.log(`Schema JSON: ${database.length}/${database.length} registros válidos.`);
console.log(`Reconhecimento do nome na base: ${total - matrix.falsePositive - matrix.falseNegative}/${total} (${(accuracy * 100).toFixed(1)}%).`);
console.log(`Precisão: ${(precision * 100).toFixed(1)}% | Recall: ${(recall * 100).toFixed(1)}% | F1: ${(f1 * 100).toFixed(1)}%`);
console.log('Matriz de confusão (esperado x previsto):');
console.log('                  Previsto: encontrado | Previsto: não encontrado');
console.log(`Esperado: encontrado       ${String(matrix.truePositive).padStart(3)} | ${String(matrix.falseNegative).padStart(3)}`);
console.log(`Esperado: não encontrado   ${String(matrix.falsePositive).padStart(3)} | ${String(matrix.trueNegative).padStart(3)}`);
console.log('Escopo: benchmark determinístico de correspondência de nomes, não mede a precisão factual da IA nem a qualidade global do assistente.');
