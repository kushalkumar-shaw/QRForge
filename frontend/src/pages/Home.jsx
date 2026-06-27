import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { QrCode, Zap, Shield, Layout } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center relative z-10 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl pt-20 pb-32 sm:pt-48 sm:pb-40 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="bg-primary/20 p-4 rounded-3xl backdrop-blur-xl border border-primary/30 inline-block">
              <QrCode className="text-primary w-16 h-16" />
            </div>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
            The Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">QR Code</span> Engine
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl mx-auto">
            Generate, customize, and track beautiful QR codes in seconds. Designed for modern teams and creators who demand perfection.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link to="/register" className="btn-primary py-3 px-8 text-lg">
              Start Building Free
            </Link>
            <Link to="/login" className="btn-secondary py-3 px-8 text-lg font-semibold text-white">
              View Dashboard
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-32 grid grid-cols-1 gap-8 sm:grid-cols-3 max-w-5xl mx-auto text-left"
        >
          <div className="glass-card p-8 rounded-2xl">
            <div className="bg-primary/20 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Zap className="text-primary w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Lightning Fast</h3>
            <p className="text-slate-400">Generate high-quality QR codes instantly with our optimized engine.</p>
          </div>
          <div className="glass-card p-8 rounded-2xl">
            <div className="bg-secondary/20 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Layout className="text-secondary w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Customizable</h3>
            <p className="text-slate-400">Match your brand with custom colors, shapes, and logo integration.</p>
          </div>
          <div className="glass-card p-8 rounded-2xl">
            <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Shield className="text-blue-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Secure Storage</h3>
            <p className="text-slate-400">All your QR codes are securely stored in the cloud for easy retrieval.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
