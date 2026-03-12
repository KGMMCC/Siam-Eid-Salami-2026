import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Moon, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

export default function AdminLogin() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user.email === 'akonsiam45@gmail.com') {
        toast.success('Welcome back, Siam!');
        navigate('/admin/dashboard');
      } else {
        toast.error('Unauthorized email address');
        await auth.signOut();
      }
    } catch (err) {
      console.error('Login Error:', err);
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-primary flex items-center justify-center p-6 islamic-pattern">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass p-12 rounded-[3rem] text-center"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="bg-gold-primary p-5 rounded-full mb-6 shadow-xl">
            <Moon className="text-emerald-primary fill-emerald-primary" size={40} />
          </div>
          <h1 className="text-3xl font-islamic font-bold text-emerald-primary mb-2">Admin Portal</h1>
          <p className="text-emerald-secondary/60 font-medium">Secure access for Siam Mahmud Mukti</p>
        </div>

        <div className="space-y-6">
          <p className="text-emerald-secondary/80 text-sm mb-8">
            Please sign in with your authorized Google account to access the dashboard.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-4 bg-white text-emerald-primary font-bold py-5 rounded-2xl shadow-lg hover:bg-neutral-50 transition-all border-2 border-emerald-primary/5"
          >
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Moon size={24} />
              </motion.div>
            ) : (
              <>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
                Google দিয়ে লগইন করুন
              </>
            )}
          </motion.button>
        </div>
        
        <div className="mt-12">
          <button 
            onClick={() => navigate('/')}
            className="text-emerald-primary/60 hover:text-emerald-primary text-sm font-bold transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            &larr; পাবলিক সাইটে ফিরে যান
          </button>
        </div>
      </motion.div>
    </div>
  );
}
