// src/components/AuthModal.js
import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Tabs,
  Tab,
  Box,
} from '@mui/material';

export default function AuthModal({ open, onClose ,onLogin}) {
  const [tabIndex, setTabIndex] = useState(0); // 0 = התחברות, 1 = הרשמה
  const [form, setForm] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    country: '',
    city: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(`ברוך הבא ${data.email}`);
        onLogin && onLogin(data);
        onClose();
      })
      .catch((err) => alert('שגיאה בהתחברות'));
  };

  const handleRegister = () => {
    fetch('http://localhost:8080/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        alert('המשתמש נוצר בהצלחה');
        onClose();
      })
      .catch((err) => alert('שגיאה בהרשמה'));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle align="center">🔐 {tabIndex === 0 ? 'התחברות' : 'הרשמה'}</DialogTitle>
      <DialogContent>
        <Tabs value={tabIndex} onChange={(e, val) => setTabIndex(val)} centered>
          <Tab label="התחברות" />
          <Tab label="הרשמה" />
        </Tabs>
        <Box mt={2} display="flex" flexDirection="column" gap={2}>
          <TextField
            name="email"
            label="אימייל"
            fullWidth
            value={form.email}
            onChange={handleChange}
          />
          <TextField
            name="password"
            label="סיסמה"
            type="password"
            fullWidth
            value={form.password}
            onChange={handleChange}
          />
          {tabIndex === 1 && (
            <>
              <TextField
                name="firstName"
                label="שם פרטי"
                fullWidth
                value={form.firstName}
                onChange={handleChange}
              />
              <TextField
                name="lastName"
                label="שם משפחה"
                fullWidth
                value={form.lastName}
                onChange={handleChange}
              />
              <TextField
                name="phone"
                label="טלפון"
                fullWidth
                value={form.phone}
                onChange={handleChange}
              />
              <TextField
                name="country"
                label="מדינה"
                fullWidth
                value={form.country}
                onChange={handleChange}
              />
              <TextField
                name="city"
                label="עיר"
                fullWidth
                value={form.city}
                onChange={handleChange}
              />
            </>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>ביטול</Button>
        <Button
          onClick={tabIndex === 0 ? handleLogin : handleRegister}
          variant="contained"
          color="primary"
        >
          {tabIndex === 0 ? 'התחברות' : 'הרשמה'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
