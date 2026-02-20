/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function App() {
  const feedText = 'Initializing neural link... Syncing data streams from sector 7G. Quantum entanglement matrix stable. All systems operating within nominal parameters. Welcome, operative.';
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (isTyping) {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(feedText.substring(0, i));
        i++;
        if (i > feedText.length) {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isTyping]);

  return (
    <div className="min-h-screen bg-black text-cyan-400 font-sans p-4 md:p-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-5xl mx-auto p-4 md:p-8 border rounded-lg bg-black/50 backdrop-blur-sm animate-pulse-glow">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-cyan-300 tracking-widest uppercase" style={{ textShadow: '0 0 10px #0ff, 0 0 20px #0ff' }}>
            System Interface
          </h1>
          <p className="text-cyan-500 text-sm md:text-base mt-2 tracking-wider">Status: <span className="text-green-400">ONLINE</span></p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          <div className="md:col-span-2 p-4 border border-cyan-400/30 rounded-md">
            <h2 className="text-xl md:text-2xl text-cyan-200 mb-4 border-b border-cyan-400/30 pb-2">Primary Feed</h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-sm md:text-base leading-relaxed font-mono"
            >
              {displayedText}
              <span className="animate-ping">_</span>
            </motion.p>
          </div>

          <div className="p-4 border border-cyan-400/30 rounded-md">
            <h2 className="text-xl md:text-2xl text-cyan-200 mb-4 border-b border-cyan-400/30 pb-2">Diagnostics</h2>
            <ul className="text-sm md:text-base space-y-2">
              <li>Core Temp: <span className="text-green-400">37.5Â°C</span></li>
              <li>Energy Levels: <span className="text-yellow-400">92.8%</span></li>
              <li>Subspace Comms: <span className="text-green-400">Active</span></li>
            </ul>
          </div>
        </main>

        <footer className="text-center mt-8 pt-4 border-t border-cyan-400/30">
          <p className="text-xs text-cyan-600/80 tracking-widest">SYSTEM VER. 2.0.42</p>
        </footer>
      </div>
    </div>
  );
}
