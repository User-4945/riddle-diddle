// Serverless function: fetches a riddle from API Ninjas on the server,
// so the API key never reaches the browser. The key comes from the
// API_NINJAS_KEY environment variable set in Vercel.
module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.API_NINJAS_KEY;
  if (!key) {
    return res.status(500).json({ error: 'API key is not configured' });
  }

  try {
    const upstream = await fetch('https://api.api-ninjas.com/v1/riddles', {
      headers: { 'X-Api-Key': key },
    });
    if (!upstream.ok) {
      return res.status(502).json({ error: 'Riddle service returned an error' });
    }
    const data = await upstream.json();
    const riddle = Array.isArray(data) ? data[0] : null;
    if (!riddle) {
      return res.status(502).json({ error: 'No riddle returned' });
    }
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ question: riddle.question, answer: riddle.answer });
  } catch (err) {
    return res.status(502).json({ error: 'Could not reach the riddle service' });
  }
};
