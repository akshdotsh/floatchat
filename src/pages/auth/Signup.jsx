import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { supabase } from '../../lib/supabaseClient';
import Icon from '../../components/AppIcon';

const Signup = () => {
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const { error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: { full_name: form.name },
          emailRedirectTo: window.location.origin + '/login'
        }
      });
      if (error) throw error;
      setMessage({ type: 'success', text: 'Check your email to confirm your account.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Signup failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 px-6 flex justify-center">
        <div className="w-full max-w-md bg-card border border-border rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Icon name="UserPlus" size={20} className="text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
              <p className="text-sm text-muted-foreground">Start exploring ocean intelligence</p>
            </div>
          </div>

          {message && (
            <div className={`mb-3 text-sm rounded-md px-3 py-2 border ${
              message.type === 'success' ? 'bg-success/10 text-success border-success/30' : 'bg-error/10 text-error border-error/30'
            }`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <Input
              type="email"
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <Input
              type="password"
              label="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <Button type="submit" fullWidth loading={loading} className="bg-accent text-accent-foreground hover:bg-accent/90">
              Sign Up
            </Button>
          </form>

          <div className="mt-4 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <a href="/login" className="text-primary hover:underline">Log in</a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Signup;


