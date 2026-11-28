const data = require('./data.json');
export default async function handler(req, res) {
const { key, id, num } = req.query;
if (key !== 'Freetesting1day') {
return res.status(403).json({ error: 'Invalid API Key' });
}
let result = data;
if (id) {
result = data.find(item => item.id === id);
} else if (num) {
result = data.find(item => item.mobile === num);
}
if (!result) {
return res.status(404).json({ error: 'Not found' });
}
return res.status(200).json(result);
}
