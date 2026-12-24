import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (username.trim().length < 3) return setError('Username minimal 3 karakter.');
    if (password.length < 6) return setError('Password minimal 6 karakter.');
    setSubmitting(true);
    try {
      if (mode === 'login') await login(username.trim(), password);
      else await register(username.trim(), password);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2 }}>
      <Card sx={{ width: '100%', maxWidth: 420 }}>
        <CardContent sx={{ display: 'grid', gap: 2.5, p: { xs: 3, sm: 4 } }}>
          <Box>
            <Typography variant="h5" component="h1">Kas Saku</Typography>
            <Typography color="text.secondary">Data transaksi tersimpan di server tugas 4.</Typography>
          </Box>
          <ToggleButtonGroup exclusive fullWidth value={mode} onChange={(_, value) => value && setMode(value)} aria-label="Mode autentikasi">
            <ToggleButton value="login">Masuk</ToggleButton>
            <ToggleButton value="register">Daftar</ToggleButton>
          </ToggleButtonGroup>
          {error && <Alert severity="error">{error}</Alert>}
          <Box component="form" onSubmit={submit} sx={{ display: 'grid', gap: 2 }} noValidate>
            <TextField label="Username" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required fullWidth />
            <TextField label="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} helperText="Minimal 6 karakter" required fullWidth />
            <Button type="submit" variant="contained" size="large" disabled={submitting}>
              {submitting ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Buat akun'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
