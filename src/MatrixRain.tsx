import { useEffect, useRef } from "react";

interface MatrixRainProps {
  /**
   * Color of the matrix rain (default: "#00ff41" - Matrix green)
   */
  color?: string;
  /**
   * Font size for the characters (default: 14)
   */
  fontSize?: number;
  /**
   * Speed of the animation in ms (default: 33 for ~30fps)
   */
  speed?: number;
  /**
   * Opacity of the background fade effect (default: 0.05)
   */
  fadeOpacity?: number;
  /**
   * Custom character set to use (defaults to Matrix-style characters)
   */
  characters?: string;
  /**
   * CSS class name for custom styling
   */
  className?: string;
  /**
   * Background color (default: "#0d1117")
   */
  backgroundColor?: string;
}

const MatrixRain: React.FC<MatrixRainProps> = ({
  color = "#00ff41",
  fontSize = 14,
  speed = 33,
  fadeOpacity = 0.05,
  characters = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/\\|_-+=!@#$%^&*()",
  className = "",
  backgroundColor = "#0d1117",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const columns = canvas.width / fontSize;

    // Array to track the y position of each column
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    // Draw function
    const draw = () => {
      // Fade effect - creates the trail
      ctx.fillStyle = `rgba(${hexToRgb(backgroundColor)}, ${fadeOpacity})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Get random character
        const char = characters[Math.floor(Math.random() * characters.length)];

        // Calculate opacity based on position
        const opacity = Math.min(1, (drops[i] * fontSize) / canvas.height);

        // Draw the character
        if (drops[i] * fontSize > 0) {
          const rgb = hexToRgb(color);
          ctx.fillStyle = `rgba(${rgb}, ${opacity})`;
          ctx.fillText(char, i * fontSize, drops[i] * fontSize);

          // Add a bright white glow for the very tip
          if (Math.random() > 0.98) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
            ctx.fillText(char, i * fontSize, drops[i] * fontSize);
          }
        }

        // Reset drop to top randomly after it reaches bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Move drop down
        drops[i]++;
      }
    };

    // Animation loop
    const interval = setInterval(draw, speed);

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, [color, fontSize, speed, fadeOpacity, characters, backgroundColor]);

  // Helper function to convert hex to rgb
  const hexToRgb = (hex: string): string => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : "13, 17, 23";
  };

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 ${className}`}
      style={{ background: backgroundColor }}
    />
  );
};

export default MatrixRain;
