const dotenv = require('dotenv');
dotenv.config();

function auth(req, res, next) {
  const apiKey = req.header('x-api-key');
  if (!apiKey) {
    return res.status(401).json({ error: 'Missing API key' });
  }

  const apiKeys = process.env.API_KEYS ? process.env.API_KEYS.split(',') : [];
  const found = apiKeys.find(k => k.includes(apiKey));

  if (!found) {
    return res.status(401).json({ error: 'Invalid API key' });
  }const dotenv = require('dotenv');
dotenv.config();

function auth(req, res, next) {
  const apiKey = req.header('x-api-key');

  if (!apiKey) {
    return res.status(401).json({ error: 'Missing API key' });
  }

  const apiKeys = process.env.API_KEYS ? process.env.API_KEYS.split(',') : [];
  const found = apiKeys.find(k => k.includes(apiKey));

  if (!found) {
    return res.status(401).json({ error: 'Invalid API key' });
  }

  const [userId, key, role] = found.split(':');
  req.user = { id: userId, role };
  next();
}


module.exports = auth;


  const [userId, key, role] = found.split(':');
  req.user = { id: userId, role };
  next();
}

module.exports = auth;
