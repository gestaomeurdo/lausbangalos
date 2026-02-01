import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from './MagneticButton';

const LOGO_URL = "https://lausbangalos.com/wp-content/uploads/2024/10/Sem-Titulo-2.png";
const VIDEO_PLACEHOLDER = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; // Placeholder for slow-motion tropical water/surf

const HeroSection: React.FC = () => {
  const ref = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Parallax effect for the logo based on mouse movement
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { width, height, left, top } = (ref.current as HTMLDivElement).getBoundingClientRect();
    
    const x = e.clientX - (left + width / 2);
    const y = e.clientY - (top + height / 2);

    setMousePosition({ x: x * 0.05, y: y * 0.05 }); // 5% movement
  };

  // Scroll effect for the entire section (optional cinematic fade/scale)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.5]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);

  return (
    <motion.div
      ref={ref}
      className="relative h-[100vh] w-full overflow-hidden flex items-center justify-center"
      onMouseMove={handleMouseMove}
      style={{ opacity, scale }}
    >
      {/* Background Video Placeholder (Cinematic, slow motion) */}
      <div className="absolute inset-0">
        <img
          src={VIDEO_PLACEHOLDER}
          alt="Tropical Beach Cinematic Background"
          className="w-full h-full object-cover brightness-[0.8] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-primary/30 mix-blend-multiply"></div>
      </div>

      {/* Foreground Logo (Parallax) */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center p-4"
        animate={{ x: mousePosition.x, y: mousePosition.y }}
        transition={{ type: "spring", stiffness: 50, damping: 10 }}
      >
        <img
          src={LOGO_URL}
          alt="Laus Bangalôs Logo"
          className="w-3/4 max-w-xl h-auto filter invert dark:filter-none" 
        />
      </motion.div>

      {/* CTA Button (Magnetic) */}
      <div className="absolute bottom-10 md:bottom-20 z-20">
        <MagneticButton
          className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-secondary text-secondary-foreground text-lg font-sans font-medium tracking-wider uppercase shadow-xl hover:bg-opacity-90 transition-colors"
          onClick={() => console.log("Discover clicked")}
        >
          Descubra o Refúgio
        </MagneticButton>
      </div>
    </motion.div>
  );
};

export default HeroSection;