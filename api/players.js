module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const apiKey = process.env.CRICKET_API_KEY;
  const { name } = req.query;
  try {
    const response = await fetch(`https://api.cricapi.com/v1/players?apikey=${apiKey}&search=${name || ''}`);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch players' });
  }
}
