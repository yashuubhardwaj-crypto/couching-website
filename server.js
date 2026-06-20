import express from 'express';
import dotenv from 'dotenv';
import twilio from 'twilio';

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static('dist'));

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromPhone = process.env.TWILIO_PHONE_NUMBER;
const adminEmail = process.env.ADMIN_EMAIL || 'admin@academyelite.com';
const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

const demoStudents = [
  {
    id: 1,
    name: 'Aarav Singh',
    parentName: 'Mr. Singh',
    parentPhone: '+91 98765 43210'
  },
  {
    id: 2,
    name: 'Mia Johnson',
    parentName: 'Mrs. Johnson',
    parentPhone: '+91 91234 56789'
  },
  {
    id: 3,
    name: 'Noah Patel',
    parentName: 'Mr. Patel',
    parentPhone: '+91 99876 54321'
  }
];

const client = twilio(accountSid, authToken);

app.post('/api/auth/admin', (req, res) => {
  const { email, password } = req.body;

  if (email === adminEmail && password === adminPassword) {
    return res.json({ success: true, role: 'admin' });
  }

  return res.status(401).json({ success: false, error: 'Invalid admin credentials' });
});

app.post('/api/auth/student', (req, res) => {
  const { studentName, parentPhone } = req.body;

  const match = demoStudents.find(student =>
    student.name.toLowerCase() === studentName.trim().toLowerCase() &&
    student.parentPhone === parentPhone.trim()
  );

  if (!match) {
    return res.status(401).json({ success: false, error: 'No matching student record found' });
  }

  return res.json({
    success: true,
    role: 'student',
    studentId: match.id,
    studentName: match.name
  });
});

app.post('/api/send-sms', async (req, res) => {
  const { to, message } = req.body;

  if (!to || !message) {
    return res.status(400).json({ success: false, error: 'Missing to or message' });
  }

  try {
    const result = await client.messages.create({
      body: message,
      from: fromPhone,
      to
    });

    res.json({ success: true, sid: result.sid, status: result.status });
  } catch (error) {
    console.error('SMS delivery error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
