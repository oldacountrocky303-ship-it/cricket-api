module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const apiKey = process.env.CRICKET_API_KEY;
  try {
    const response = await fetch(`https://api.cricapi.com/v1/matches?apikey=${apiKey}&offset=0`);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
}
