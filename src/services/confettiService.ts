import confetti from 'canvas-confetti';

/**
 * Confetti effects for various victory states in City Detective.
 */
export const confettiService = {
  fireCorrectConfetti(combo = 1) {
    try {
      const particleCount = Math.min(45 + (combo - 1) * 30, 150);
      const spread = Math.min(70 + (combo - 1) * 20, 120);
      const colors = ['#22C55E', '#F59E0B', '#0EA5E9']; // Emerald, Gold, Sky-Teal

      confetti({
        particleCount,
        spread,
        origin: { y: 0.8 },
        colors,
        ticks: 200,
        gravity: 1.2,
        scalar: 0.8,
      });
    } catch (e) {
      console.warn('Confetti failed:', e);
    }
  },

  fireVictoryConfetti() {
    try {
      const duration = 900;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);

        // Left cannon
        confetti({ ...defaults, particleCount, origin: { x: 0.1, y: 0.6 } });
        // Right cannon
        confetti({ ...defaults, particleCount, origin: { x: 0.9, y: 0.6 } });
      }, 250);
    } catch (e) {
      console.warn('Victory confetti failed:', e);
    }
  },

  fireChestConfetti() {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#FCD34D', '#FFFFFF'], // Gold shades
        scalar: 1.2,
        shapes: ['circle'],
      });
    } catch (e) {
      console.warn('Chest confetti failed:', e);
    }
  },
};
