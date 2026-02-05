// GENUARY Day 28 - No libraries, no canvas, only HTML elements
// Prompt: No libraries, no canvas, only HTML elements.
// Credit: Piero
// Note: Use <div>'s and CSS to create your artwork!

// Créer l'artwork avec uniquement des éléments HTML
document.addEventListener('DOMContentLoaded', function() {
  const main = document.querySelector('main');
  main.style.width = '800px';
  main.style.height = '800px';
  main.style.position = 'relative';
  main.style.overflow = 'hidden';
  main.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)';
  
  // Créer des cercles concentriques avec des divs
  const centerX = 400;
  const centerY = 400;
  
  for (let i = 0; i < 20; i++) {
    const circle = document.createElement('div');
    const size = 40 + i * 35;
    
    circle.style.position = 'absolute';
    circle.style.left = (centerX - size / 2) + 'px';
    circle.style.top = (centerY - size / 2) + 'px';
    circle.style.width = size + 'px';
    circle.style.height = size + 'px';
    circle.style.borderRadius = '50%';
    circle.style.border = '2px solid';
    circle.style.borderColor = `hsl(${i * 18}, 70%, 60%)`;
    circle.style.animation = `pulse ${2 + i * 0.1}s ease-in-out infinite alternate`;
    circle.style.animationDelay = `${i * 0.1}s`;
    
    main.appendChild(circle);
  }
  
  // Créer des carrés flottants
  for (let i = 0; i < 30; i++) {
    const square = document.createElement('div');
    const size = 20 + Math.random() * 40;
    
    square.style.position = 'absolute';
    square.style.left = Math.random() * 760 + 'px';
    square.style.top = Math.random() * 760 + 'px';
    square.style.width = size + 'px';
    square.style.height = size + 'px';
    square.style.backgroundColor = `hsla(${Math.random() * 360}, 70%, 60%, 0.5)`;
    square.style.transform = `rotate(${Math.random() * 360}deg)`;
    square.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
    square.style.animationDelay = `${Math.random() * 2}s`;
    
    main.appendChild(square);
  }
  
  // Créer le titre
  const title = document.createElement('div');
  title.textContent = 'HTML ONLY';
  title.style.position = 'absolute';
  title.style.left = '50%';
  title.style.top = '50%';
  title.style.transform = 'translate(-50%, -50%)';
  title.style.fontSize = '48px';
  title.style.fontFamily = 'Arial, sans-serif';
  title.style.fontWeight = 'bold';
  title.style.color = 'white';
  title.style.textShadow = '0 0 20px rgba(255,255,255,0.5)';
  title.style.zIndex = '100';
  title.style.animation = 'glow 2s ease-in-out infinite alternate';
  
  main.appendChild(title);
  
  // Ajouter les keyframes d'animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0% { transform: scale(1); opacity: 0.8; }
      100% { transform: scale(1.05); opacity: 0.4; }
    }
    @keyframes float {
      0% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(180deg); }
      100% { transform: translateY(0) rotate(360deg); }
    }
    @keyframes glow {
      0% { text-shadow: 0 0 20px rgba(255,255,255,0.5); }
      100% { text-shadow: 0 0 40px rgba(255,255,255,0.9), 0 0 60px rgba(100,200,255,0.5); }
    }
  `;
  document.head.appendChild(style);
});
