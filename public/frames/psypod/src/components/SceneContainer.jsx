import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import LaunchPad from './LaunchPad';
import RocketController from './RocketController';
import PlanetCarousel from './PlanetCarousel';
import ParallaxBackgrounds from './ParallaxBackgrounds';
import HUD from './HUD';

export default function SceneContainer() {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
        // Stage B: The Pivot 
        // Transitions background color from Sky to Space
        // We map this roughly between the end of Launchpad and start of Carousel
        // Launchpad is 200vh. Carousel is 5000px.
        gsap.to('.app-container', {
            backgroundColor: '#0B0D17', // Space color
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: '200vh top', // when Launchpad ends
                end: '+=500', // Pivot duration
                scrub: 1,
            }
        });
        
        // Fade in the 3D rocket to replace the canvas rocket
        gsap.to('#rocket-3d-wrapper', {
            opacity: 1,
            ease: 'power2.inOut',
            scrollTrigger: {
                trigger: containerRef.current,
                start: '180vh top',
                end: '220vh top',
                scrub: 1,
            }
        });

        // Fade in parallax layers as we transition to Space
        gsap.to('#parallax-layers', {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: '200vh top',
                end: '+=500', // same as background swap
                scrub: 1,
            }
        });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="scene-container relative">
      <ParallaxBackgrounds />
      
      {/* 3D Rocket Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 opacity-0 transition-opacity duration-300" id="rocket-3d-wrapper">
         <RocketController />
      </div>

      <LaunchPad />
      <PlanetCarousel />
      <HUD />
      
    </div>
  );
}
