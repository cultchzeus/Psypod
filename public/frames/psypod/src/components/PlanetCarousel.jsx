import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const planetsData = [
  { id: 1, name: 'Terminus', color: '#ff4d4d', size: 100 },
  { id: 2, name: 'Oasis', color: '#4dff4d', size: 120 },
  { id: 3, name: 'Nova', color: '#4d4dff', size: 90 },
  { id: 4, name: 'Zenith', color: '#ffff4d', size: 150 },
  { id: 5, name: 'Vortex', color: '#ff4dff', size: 110 },
  { id: 6, name: 'Aether', color: '#4dffff', size: 130 },
];

export default function PlanetCarousel() {
  const containerRef = useRef(null);
  const ringRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [activePlanet, setActivePlanet] = useState(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    let ctx = gsap.context(() => {
        // Map vertical scroll (5000px height) to rotate the ring in 3D
        gsap.to(ringRef.current, {
            rotationY: -360,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1,
            }
        });
        
        // Counter-rotate planets to face camera
        gsap.utils.toArray('.planet-wrapper').forEach(planet => {
             gsap.to(planet, {
                 rotationY: 360,
                 ease: 'none',
                 scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1,
                }
             });
        });

        // Setup Keyboard Navigation binding to snap scroll
        const handleKeyDown = (e) => {
            if (activePlanet) return; // Disable when zoomed in
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                const totalScroll = ScrollTrigger.maxScroll(window);
                const currentScroll = window.scrollY;
                const step = totalScroll / planetsData.length;
                let targetScroll = e.key === 'ArrowRight' ? currentScroll + step : currentScroll - step;
                gsap.to(window, { scrollTo: targetScroll, duration: 0.5, ease: 'power2.out' });
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);

    }, containerRef);
    
    return () => ctx.revert();
  }, [prefersReducedMotion, activePlanet]);

  const handlePlanetClick = (planet, e) => {
      e.stopPropagation();
      if (activePlanet) return;
      
      setActivePlanet(planet);

      // We animate the Rocket and the Ring
      gsap.to('#rocket-3d-wrapper', {
         scale: 0.3,
         y: -200, // moves 'up' screen visually
         duration: 1.5,
         ease: 'power3.inOut'
      });

      gsap.to(ringRef.current, {
         scale: 5,
         duration: 1.5,
         ease: 'power3.inOut' // Zoom entire ring in
      });

      // Fade out non-selected planets
      gsap.utils.toArray('.planet-wrapper').forEach((el, index) => {
          if (planetsData[index].id !== planet.id) {
             gsap.to(el, { opacity: 0, duration: 0.5 });
          }
      });
  };

  const closePlanet = (e) => {
      e.stopPropagation();
      setActivePlanet(null);

      gsap.to('#rocket-3d-wrapper', {
         scale: 1,
         y: 0,
         duration: 1.5,
         ease: 'power3.inOut'
      });

      gsap.to(ringRef.current, {
         scale: 1,
         duration: 1.5,
         ease: 'power3.inOut'
      });

      gsap.to('.planet-wrapper', { opacity: 1, duration: 0.5, delay: 0.5 });
  };

  if (prefersReducedMotion) {
      return (
        <div className="w-full min-h-screen py-24 bg-[#0B0D17] flex flex-col items-center pointer-events-auto">
            <h2 className="text-4xl mb-12">Universe (Reduced Motion)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
                {planetsData.map(p => (
                    <div key={p.id} className="flex flex-col items-center justify-center p-8 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                        <div style={{ width: p.size, height: p.size, backgroundColor: p.color, borderRadius: '50%' }}></div>
                        <h3 className="mt-6 text-2xl font-semibold">{p.name}</h3>
                    </div>
                ))}
            </div>
        </div>
      );
  }

  return (
    <div ref={containerRef} className="w-full relative bg-[#0B0D17]" style={{ height: '5000px' }}>
      
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center perspective-[1200px]">
        
        <div ref={ringRef} className="relative w-[300px] h-[300px]" style={{ transformStyle: 'preserve-3d' }}>
          {planetsData.map((planet, i) => {
            const angle = (i * 60) * (Math.PI / 180);
            const radius = 400; // Orbit radius
            const x = Math.sin(angle) * radius;
            const z = Math.cos(angle) * radius;

            return (
              <div 
                key={planet.id} 
                className="planet-wrapper absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center cursor-pointer pointer-events-auto group"
                style={{ 
                    transform: `translate3d(${x}px, 0, ${z}px)`,
                    transformStyle: 'preserve-3d'
                }}
                onClick={(e) => handlePlanetClick(planet, e)}
              >
                <div 
                   className="rounded-full shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-transform duration-500 group-hover:scale-110"
                   style={{ 
                       width: planet.size, height: planet.size, 
                       backgroundColor: planet.color, boxShadow: `0 0 20px ${planet.color}`
                   }}
                />
                <div className="mt-4 text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {planet.name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Overlay Content when a planet is active */}
        <div 
            className={`absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto transition-opacity duration-1000 ${activePlanet ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={closePlanet}
        >
            <div className="bg-white/10 p-12 rounded-3xl border border-white/20 max-w-2xl text-center transform translate-y-[-10%]" onClick={e => e.stopPropagation()}>
                <h1 className="text-5xl font-black mb-6" style={{ color: activePlanet?.color }}>
                    Welcome to {activePlanet?.name}
                </h1>
                <p className="text-xl text-white/80 leading-relaxed mb-8">
                    Discover the vast landscapes and the deep craters of {activePlanet?.name}. This is where the blog articles or tools directory will appear.
                </p>
                <button onClick={closePlanet} className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-opacity-80 transition-opacity">
                    Return to Orbit
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}
