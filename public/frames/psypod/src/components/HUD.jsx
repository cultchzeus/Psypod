import React from 'react';
import { Compass, Menu } from 'lucide-react';

export default function HUD() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex flex-col justify-between p-8">
      {/* Top Bar */}
      <header className="flex justify-between items-center w-full">
         <div className="text-2xl font-black tracking-widest text-white drop-shadow-md">
            PsyPod
         </div>
         <div className="pointer-events-auto cursor-pointer bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-white/20 transition-colors">
            <Menu className="text-white" size={24} />
         </div>
      </header>

      {/* Bottom Bar / Scroll Indicator */}
      <div className="flex flex-col items-center justify-end w-full pb-8">
          <div className="animate-bounce mb-2">
             <Compass className="text-white opacity-70" size={32} />
          </div>
          <div className="text-sm uppercase tracking-[0.3em] text-white/70">
             Scroll to Explore
          </div>
      </div>
    </div>
  );
}
