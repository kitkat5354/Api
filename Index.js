const data = require('./data.json');

export default async function handler(req, res) {
  const { key, num } = req.query;

  if (key !== 'Freetesting1day') {
    return res.status(403).json({
      success: false,
      error: 'Invalid API Key'
    });
  }

  const result = data.find(item => item.mobile === num);

  if (!result) {
    return res.status(404).json({
      success: false,
      endpoint: 'number',
      query: num,
      result: null
    });
  }

  return res.status(200).json({
    success: true,
    endpoint: 'number',
    query: num,
    total: 1,
    results: [result]
  });
}
