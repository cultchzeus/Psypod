import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LaunchPad = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas dimensions
    canvas.width = 1920;
    canvas.height = 1080;

    const frameCount = 120;
    const currentFrame = index => `/frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

    const images = [];
    const imageSequence = {
      frame: 0
    };

    // Preload images
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    // Render function
    const render = () => {
      if(images[imageSequence.frame]) {
        // Draw the image scaled to fit the canvas, centering it.
        const img = images[imageSequence.frame];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        
        ctx.drawImage(img, 0, 0, img.width, img.height,
                      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
      }
    };

    // Render first frame immediately once loaded
    images[0].onload = render;

    // Scroll trigger for the image sequence
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
      }
    });

    tl.to(imageSequence, {
      frame: frameCount - 1,
      snap: 'frame',
      ease: 'none',
      onUpdate: () => requestAnimationFrame(render)
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[200vh]">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="absolute top-0 left-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
            {/* Overlay indicators if necessary */}
        </div>
      </div>
    </div>
  );
};

export default LaunchPad;
