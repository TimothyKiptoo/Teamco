// Daraja API — M-Pesa STK Push
// Set these in Vercel environment variables:
// MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_SHORTCODE,
// MPESA_PASSKEY, MPESA_CALLBACK_URL

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { phone, amount, name } = req.body;

  // Format phone: 254XXXXXXXXX
  const formattedPhone = phone.startsWith('0')
    ? '254' + phone.slice(1)
    : phone.startsWith('+') ? phone.slice(1) : phone;

  try {
    // 1. Get OAuth token
    const auth = Buffer.from(
      `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
    ).toString('base64');

    const tokenRes = await fetch(
      'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
      { headers: { Authorization: `Basic ${auth}` } }
    );
    const tokenData = await tokenRes.json();
    const token = tokenData.access_token;

    // 2. Generate password
    const timestamp = new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14);
    const password = Buffer.from(
      `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
    ).toString('base64');

    // 3. STK Push
    const stkRes = await fetch(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          BusinessShortCode: process.env.MPESA_SHORTCODE,
          Password: password,
          Timestamp: timestamp,
          TransactionType: 'CustomerPayBillOnline',
          Amount: Math.ceil(amount),
          PartyA: formattedPhone,
          PartyB: process.env.MPESA_SHORTCODE,
          PhoneNumber: formattedPhone,
          CallBackURL: process.env.MPESA_CALLBACK_URL,
          AccountReference: 'TEAMCO-ORDER',
          TransactionDesc: `TEAMCO Order - ${name}`
        })
      }
    );
    const stkData = await stkRes.json();

    if (stkData.ResponseCode === '0') {
      return res.json({ success: true, checkoutRequestID: stkData.CheckoutRequestID });
    } else {
      return res.json({ success: false, message: stkData.errorMessage || stkData.ResponseDescription });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}