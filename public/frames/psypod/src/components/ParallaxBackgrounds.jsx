import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxBackgrounds() {
    const containerRef = useRef(null);
    const layer1 = useRef(null); // Distant Nebula (0.05 speed)
    const layer2 = useRef(null); // Small Stars (0.15 speed)
    const layer3 = useRef(null); // Asteroids (0.40 speed)

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to(layer1.current, {
                yPercent: -5, // 0.05 speed loosely
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true
                }
            });

            gsap.to(layer2.current, {
                yPercent: -15, // 0.15 speed loosely
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true
                }
            });

            gsap.to(layer3.current, {
                yPercent: -40, // 0.40 speed loosely
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    // Helper functions to generate random star positions using CSS multiple box-shadows
    const generateStars = (count, size, color) => {
        let shadows = [];
        for (let i = 0; i < count; i++) {
            const x = Math.floor(Math.random() * 2000);
            const y = Math.floor(Math.random() * 2000);
            shadows.push(`${x}px ${y}px ${color}`);
        }
        return shadows.join(', ');
    };

    // Statically evaluate the shadows so they don't bounce around on re-renders
    const stars1 = useRef(generateStars(100, 1, '#FFF'));
    const stars2 = useRef(generateStars(50, 2, '#DDD'));
    const asteriods = useRef(generateStars(20, 4, '#888')); // Mocks

    return (
        <div ref={containerRef} className="fixed inset-0 pointer-events-none -z-10 overflow-hidden mix-blend-screen opacity-0" id="parallax-layers">
            {/* We will fade this in as background color moves to space (Stage B) */}

            {/* Layer 1: Distant Nebula / Stars */}
            <div 
               ref={layer1} 
               className="absolute top-0 left-0 w-full h-[150vh]"
               style={{ 
                   boxShadow: stars1.current, 
                   width: '1px', 
                   height: '1px', 
                   background: 'transparent'
               }} 
            />

            {/* Layer 2: Small Stars / Cosmic Dust */}
            <div 
               ref={layer2} 
               className="absolute top-0 left-0 w-full h-[200vh]"
               style={{ 
                   boxShadow: stars2.current, 
                   width: '2px', 
                   height: '2px', 
                   background: 'transparent' 
               }} 
            />

            {/* Layer 3: Asteroids mock */}
            <div 
               ref={layer3} 
               className="absolute top-0 left-0 w-full h-[300vh]"
               style={{ 
                   boxShadow: asteriods.current, 
                   width: '4px', 
                   height: '4px', 
                   background: '#888',
                   borderRadius: '50%'
               }} 
            />
        </div>
    );
}
