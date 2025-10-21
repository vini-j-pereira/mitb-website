// src/components/Squares.tsx
"use client";

import React, { useRef, useEffect } from 'react';

interface SquaresProps {
  speed?: number;
  squareSize?: number;
  direction?: 'diagonal' | 'up' | 'right' | 'down' | 'left';
  borderColor?: string;
  hoverFillColor?: string;
}

const Squares: React.FC<SquaresProps> = ({
  speed = 0.5,
  squareSize = 40,
  direction = 'diagonal',
  borderColor = '#ffffff43',
  hoverFillColor = 'rgba(155, 155, 155, 0.318)'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const mousePosition = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configurar canvas para ocupar toda a tela
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Configurar eventos do mouse de forma GLOBAL
    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mousePosition.current = { x: -100, y: -100 };
    };

    // Usar window em vez de canvas para garantir captura
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Parâmetros da animação (usando as props)
    let offsetX = 0;
    let offsetY = 0;

    // Função para criar o gradiente de vignette
    const createVignette = () => {
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.8
      );
      
      gradient.addColorStop(0, 'rgba(32, 32, 32, 0)');
      gradient.addColorStop(0.7, 'rgb(32, 32, 32)');
      gradient.addColorStop(1, 'rgb(0, 0, 0)');
      
      return gradient;
    };

    const animate = () => {
      // Limpar canvas
      ctx.fillStyle = '#202020';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Atualizar offset para animação baseado na direção
      offsetX = (offsetX - speed) % squareSize;
      offsetY = (offsetY - speed) % squareSize;

      // Ajustar direção
      let moveX = offsetX;
      let moveY = offsetY;

      switch (direction) {
        case 'right':
          moveY = 0;
          break;
        case 'left':
          moveX = (offsetX + speed) % squareSize;
          moveY = 0;
          break;
        case 'up':
          moveX = 0;
          moveY = (offsetY + speed) % squareSize;
          break;
        case 'down':
          moveX = 0;
          break;
        case 'diagonal':
          // Já está configurado como padrão
          break;
        default:
          break;
      }

      // Desenhar grade
      for (let x = moveX; x < canvas.width + squareSize; x += squareSize) {
        for (let y = moveY; y < canvas.height + squareSize; y += squareSize) {
          
          // Verificar SE o mouse está sobre este quadrado específico
          const isMouseOver = 
            mousePosition.current.x >= x && 
            mousePosition.current.x <= x + squareSize &&
            mousePosition.current.y >= y && 
            mousePosition.current.y <= y + squareSize;

          // Se o mouse está sobre o quadrado, preencher com cor clara
          if (isMouseOver) {
            ctx.fillStyle = hoverFillColor;
            ctx.fillRect(x, y, squareSize, squareSize);
          }

          // Sempre desenhar a borda
          ctx.strokeStyle = borderColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, squareSize, squareSize);
        }
      }

      // Aplicar o efeito de vignette (gradiente nas bordas)
      ctx.fillStyle = createVignette();
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationRef.current = requestAnimationFrame(animate);
    };

    // Iniciar animação
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', setCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [speed, squareSize, direction, borderColor, hoverFillColor]); // Adicione as props às dependências

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'block',
        cursor: 'none',
        zIndex: -1
      }}
    />
  );
};

export default Squares;