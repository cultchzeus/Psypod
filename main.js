import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

gsap.registerPlugin(ScrollTrigger);

// Setup Lenis Smooth Scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Header glassmorphism on scroll
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Canvas & Image Sequence Logic
const canvas = document.getElementById('hero-lightpass');
const context = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
});

// Calculate total frames - Assuming ~100 frames per sequence * 6 sequences = 600 total (Adjust based on actual folders)
// We'll create a single continuous array mapping all sequences
// For this MVP, we map an index from 1 to N to the corresponding folder and frame.
const totalFramesPerSeq = 100; // Found via dir command
const totalSequences = 6;
const totalFrames = totalFramesPerSeq * totalSequences;

const currentFrame = (index) => {
  // Determine which sequence directory it belongs to
  let sequenceIndex = Math.floor((index - 1) / totalFramesPerSeq) + 1;
  if(sequenceIndex > 6) sequenceIndex = 6;
  
  // Determine frame number within that sequence
  let frameNumber = ((index - 1) % totalFramesPerSeq) + 1;
  const paddedFrame = frameNumber.toString().padStart(3, '0');
  
  return `/frames/Sequence ${sequenceIndex}/ezgif-frame-${paddedFrame}.jpg`;
};

const images = [];
const imageSequence = {
  frame: 1,
};

// Preloader logic
// Loading the first sequence immediately, and lazy loading the rest to improve initial performance.
function preloadImages() {
  for (let i = 1; i <= totalFrames; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
  }
}

// Draw the first frame on load
const firstImage = new Image();
firstImage.src = currentFrame(1);
firstImage.onload = () => {
  context.drawImage(firstImage, 0, 0, canvas.width, canvas.height);
};

// Setup background preload
preloadImages();

// GSAP ScrollTrigger to scrub through frames
gsap.to(imageSequence, {
  frame: totalFrames - 1,
  snap: 'frame',
  ease: 'none',
  scrollTrigger: {
    target: canvas,
    trigger: '#scroll-content', // The entire scrolling container
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.5, // 0.5 seconds of smoothing on the scrub for cinematic feel
    // pin: true, // we don't pin here because canvas is position: fixed
  },
  onUpdate: render,
});

function render() {
  if(images[imageSequence.frame]) {
    // Draw using "cover" logic to ensure it fills screen
    const img = images[imageSequence.frame];
    
    // Safety check if image is loaded
    if(img.complete && img.naturalHeight !== 0) {
      // Calculate aspect ratios
      const canvasAspect = canvas.width / canvas.height;
      const imgAspect = img.width / img.height;
      
      let renderWidth, renderHeight, xOffset, yOffset;
      
      if(canvasAspect > imgAspect) {
        renderWidth = canvas.width;
        renderHeight = canvas.width / imgAspect;
        xOffset = 0;
        yOffset = (canvas.height - renderHeight) / 2;
      } else {
        renderHeight = canvas.height;
        renderWidth = canvas.height * imgAspect;
        xOffset = (canvas.width - renderWidth) / 2;
        yOffset = 0;
      }
      
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, xOffset, yOffset, renderWidth, renderHeight);
    }
  }
}

// Fade in/out UI content, rigidly fixed perfectly in center
const sections = gsap.utils.toArray('.seq-section');
sections.forEach((section) => {
  const contentDiv = section.querySelector('.content');
  if(!contentDiv) return;

  // Set initial state: translated left 50% for centering, slightly lower
  gsap.set(contentDiv, { xPercent: -50, yPercent: 0, autoAlpha: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 60%', // Trigger starts fading in before center
      end: 'bottom 40%', // Ends fading out after passing center
      scrub: 1, 
    }
  });

  tl.to(contentDiv, { autoAlpha: 1, yPercent: -50, duration: 1, ease: 'power2.out' })
    .to(contentDiv, { autoAlpha: 1, yPercent: -50, duration: 2 }) // hold perfectly centered
    .to(contentDiv, { autoAlpha: 0, yPercent: -100, duration: 1, ease: 'power2.in' });
});

// Lightweight Client-Side Router
import { initRouter } from './router.js';
initRouter();
