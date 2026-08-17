import React, { useEffect, useRef } from 'react';

export const WaterRippleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Wave particle nodes
    const waves = [
      { y: height * 0.5, length: 0.008, amplitude: 18, speed: 0.015, color: 'rgba(0, 229, 255, 0.06)' },
      { y: height * 0.6, length: 0.005, amplitude: 25, speed: 0.01, color: 'rgba(0, 184, 212, 0.08)' },
      { y: height * 0.7, length: 0.012, amplitude: 12, speed: 0.02, color: 'rgba(2, 132, 199, 0.07)' },
      { y: height * 0.8, length: 0.006, amplitude: 30, speed: 0.008, color: 'rgba(6, 182, 212, 0.04)' }
    ];

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let step = 0;

    const render = () => {
      step += 1;
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse movement
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Draw background ambient caustic glow
      const radialGradient = ctx.createRadialGradient(mouseX, mouseY, 10, mouseX, mouseY, 400);
      radialGradient.addColorStop(0, 'rgba(0, 229, 255, 0.12)');
      radialGradient.addColorStop(0.5, 'rgba(3, 105, 161, 0.04)');
      radialGradient.addColorStop(1, 'rgba(5, 11, 20, 0)');

      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, width, height);

      // Render flowing wave curves
      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.moveTo(0, wave.y);

        for (let x = 0; x < width; x += 10) {
          const dx = x - mouseX;
          const dy = wave.y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const mouseDistInfluence = Math.max(0, (250 - dist) / 250) * 20;

          const sine = Math.sin(x * wave.length + step * wave.speed + mouseDistInfluence * 0.05);
          const y = wave.y + sine * wave.amplitude + (dist < 200 ? (200 - dist) * 0.08 : 0);

          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        ctx.fillStyle = wave.color;
        ctx.fill();
      });

      // Subtle light particle droplets
      ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
      for (let i = 0; i < 15; i++) {
        const px = (Math.sin(step * 0.01 + i * 137.5) * 0.5 + 0.5) * width;
        const py = ((step * 0.8 + i * 90) % height);
        const radius = (Math.sin(step * 0.03 + i) * 0.5 + 1) * 1.5;

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      id="webgl-bg"
    />
  );
};
