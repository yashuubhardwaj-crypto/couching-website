module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { email, password } = req.body || {};
  const expectedEmail = process.env.ADMIN_EMAIL || 'admin@academyelite.com';
  const expectedPassword = process.env.ADMIN_PASSWORD || 'admin123';

  if (email === expectedEmail && password === expectedPassword) {
    return res.status(200).json({ success: true, role: 'admin' });
  }

  return res.status(401).json({ success: false, error: 'Invalid admin credentials' });
};
