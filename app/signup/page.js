// /app/page.js
'use client';

import { signIn, signOut, useSession } from 'next-auth/react';
import { useState } from 'react';

export default function HomePage() {
  const { data: session, status } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const isLoading = status === 'loading';

  // --- 1. Registration Handler ---
  async function handleRegister(e) {
    e.preventDefault();
    setMessage('Registering...');
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (response.ok) {
        setMessage('Registration successful! Please log in now.');
        // Optionally, sign the user in immediately after registration
        signIn('credentials', { email, password, callbackUrl: '/' });
      } else {
        const data = await response.json();
        setMessage(`Registration failed: ${data.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Registration fetch error:', error);
      setMessage('Registration failed due to a network error.');
    }
  }

  // --- 2. Credentials Sign-In Handler ---
  async function handleCredentialsLogin(e) {
    e.preventDefault();
    setMessage('Logging in with credentials...');
    const result = await signIn('credentials', {
      redirect: false, // Prevents full page redirect
      email,
      password,
      callbackUrl: '/', // Redirect back to the home page on success
    });

    if (result.error) {
      setMessage(`Login failed: ${result.error}`);
    } else {
      setMessage('Login successful!');
    }
  }

  // --- 3. Google Sign-In Handler ---
  function handleGoogleLogin() {
    signIn('google', { callbackUrl: '/' });
  }

  if (isLoading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading session...</div>;
  }

  if (session) {
    // --- AUTHENTICATED VIEW ---
    return (
      <div style={{ padding: '20px', border: '1px solid green', borderRadius: '5px' }}>
        <h2>👋 Welcome, {session.user.name || session.user.email}!</h2>
        <p>You are signed in via **{session.user.email.includes('@') ? 'Google OAuth' : 'Credentials'}**.</p>
        <p>User ID (from JWT/Session): **{session.user.id}**</p>
        {session.user.image && <img src={session.user.image} alt="User profile" style={{ width: '50px', borderRadius: '50%' }} />}
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          style={{ padding: '10px 20px', backgroundColor: 'red', color: 'white', border: 'none', cursor: 'pointer', marginTop: '10px' }}
        >
          Sign Out
        </button>
      </div>
    );
  }

  // --- UN-AUTHENTICATED VIEW (Login/Register Forms) ---
  return (
    <div style={{ display: 'flex', gap: '40px', padding: '20px' }}>

      {/* Message Area */}
      {message && <p style={{ color: message.includes('failed') ? 'red' : 'green', fontWeight: 'bold' }}>{message}</p>}

      {/* Login Form */}
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
        <h3>🔐 Credentials Login</h3>
        <form onSubmit={handleCredentialsLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Log In</button>
        </form>
      </div>

      {/* Registration Form */}
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
        <h3>📝 Register New User</h3>
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password (min 5 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Register</button>
        </form>
      </div>

      {/* Divider */}
      <div style={{ width: '1px', backgroundColor: '#ccc' }}></div>

      {/* Google Login */}
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
        <h3>🌐 Social Login</h3>
        <button
          onClick={handleGoogleLogin}
          style={{ padding: '10px 20px', backgroundColor: '#db4437', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
}
