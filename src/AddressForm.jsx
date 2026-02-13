import { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function AddressForm({ onSubmit }) {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const sendEmail = async () => {
    if (!address.trim()) {
      alert('Address cannot be empty 😤');
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        'service_bjm44zh',
        'template_qyavs49',
        {
          message: address,
        },
        'w5LMmmvhEkfix46Nn'
      );

      onSubmit(address);
    } catch (err) {
      alert('Failed to send 😭');
    }

    setLoading(false);
  };

  return (
    <div className="card">
      <h2>
        PLease enter address
        <br />
      </h2>

      <textarea
        placeholder="Enter address..."
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button onClick={sendEmail} disabled={loading}>
        {loading ? 'Sending...' : 'ENTER'}
      </button>
    </div>
  );
}
