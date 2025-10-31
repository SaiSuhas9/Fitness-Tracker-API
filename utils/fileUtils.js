const fs = require('fs').promises;

async function readJsonFile(filepath) {
  try {
    const raw = await fs.readFile(filepath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    
    if (err.code === 'ENOENT') return [];
    console.warn('Failed reading JSON; returning empty array', err.message);
    return [];
  }
}

async function writeJsonFile(filepath, data) {
  try {
    const json = JSON.stringify(data, null, 2);
    await fs.mkdir(require('path').dirname(filepath), { recursive: true });
    await fs.writeFile(filepath, json, 'utf8');
  } catch (err) {
    console.error('Failed to write file', err);
    throw err;
  }
}

module.exports = { readJsonFile, writeJsonFile };
