export default function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { password } = req.body || {};
  if (password === 'bajuri39') {
    return res.status(200).json({ success: true, message: 'Akses Diberikan' });
  }

  return res.status(401).json({
    success: false,
    message: 'Akses Ditolak. Silakan masukkan password keamanan yang benar untuk menggunakan Algorimath Generator Engine.',
  });
}
