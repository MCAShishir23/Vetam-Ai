import React, { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Button from '../../../components/global/Button/Button';
import Input from '../../../components/global/Input/Input';
import { setUser } from '../../../store/slices/userSlice';
import { useAppDispatch } from '../../../store';

const mockUser = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'admin' as const,
  avatar: undefined,
};

const Login = memo(() => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Pre-filled Email & Password
  const [email, setEmail] = useState('mcashishir23@gmail.com');
  const [password, setPassword] = useState('23032003');

  const dispatch = useAppDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // ✅ Values console me print hongi
    console.log("User Email:", email);
    console.log("User Password:", password);

    setTimeout(() => {
      setLoading(false);
      dispatch(setUser({ ...mockUser, email }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">V</span>
          </div>
          <h1 className="text-2xl font-bold text-secondary-900">Welcome to Vetram AI</h1>
          <p className="text-secondary-600 mt-2">Sign in to your account</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* ✅ Email Input */}
            <Input
              label="Email"
              type="email"
              placeholder="john.doe@example.com"
              leftIcon={<Mail size={18} />}
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              required
            />

            {/* ✅ Password Input */}
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              leftIcon={<Lock size={18} />}
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-1 hover:bg-secondary-100 rounded"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              required
            />

            <Button type="submit" variant="primary" fullWidth loading={loading}>
              Sign In
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
});

Login.displayName = 'Login';
export default Login;
