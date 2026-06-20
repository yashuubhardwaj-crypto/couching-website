module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { studentName, parentPhone } = req.body || {};
  const students = [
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

  const match = students.find(student =>
    student.name.toLowerCase() === String(studentName || '').trim().toLowerCase() &&
    student.parentPhone === String(parentPhone || '').trim()
  );

  if (!match) {
    return res.status(401).json({ success: false, error: 'No matching student record found' });
  }

  return res.status(200).json({
    success: true,
    role: 'student',
    studentId: match.id,
    studentName: match.name
  });
};
