// Stranger Things Website Interactivity

document.addEventListener('DOMContentLoaded', () => {
  
  // --- Navigation Scroll Effect ---
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // --- Particle Effect Generation ---
  const createParticles = (containerId, particleCount, colorClass = '') => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = `particle ${colorClass}`;
      
      // Random properties
      const size = Math.random() * 4 + 1;
      const posX = Math.random() * 100;
      const posY = Math.random() * 100;
      const duration = Math.random() * 20 + 10;
      const delay = Math.random() * 5;
      
      // Styles
      particle.style.position = 'absolute';
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.background = colorClass === 'red' ? '#e50914' : colorClass === 'ash' ? '#555' : '#fff';
      particle.style.borderRadius = '50%';
      particle.style.left = `${posX}%`;
      particle.style.top = `${posY}%`;
      particle.style.opacity = Math.random() * 0.5 + 0.1;
      particle.style.pointerEvents = 'none';
      
      // Animation
      particle.animate([
        { transform: 'translateY(0) translateX(0)', opacity: 0 },
        { opacity: Math.random() * 0.5 + 0.2, offset: 0.2 },
        { opacity: Math.random() * 0.5 + 0.2, offset: 0.8 },
        { transform: `translateY(-${Math.random() * 200 + 100}px) translateX(${Math.random() * 100 - 50}px)`, opacity: 0 }
      ], {
        duration: duration * 1000,
        delay: delay * 1000,
        iterations: Infinity,
        easing: 'linear'
      });
      
      container.appendChild(particle);
    }
  };

  createParticles('particles', 100, 'red');
  createParticles('ud-particles', 150, 'ash');

  // --- Scroll Reveal Intersections ---
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Trigger number counter if it's the story section
        if (entry.target.classList.contains('story-text')) {
          startCounters();
        }
        
        // Unobserve after revealing for performance
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));

  // --- Number Counter Animation ---
  let countersStarted = false;
  
  const startCounters = () => {
    if (countersStarted) return;
    countersStarted = true;
    
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // lower is slower
    
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        
        const inc = target / speed;
        
        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      
      updateCount();
    });
  };

  // --- Parallax Effect ---
  const parallaxBg = document.getElementById('parallax-bg');
  
  window.addEventListener('scroll', () => {
    if (!parallaxBg) return;
    const scrollPos = window.scrollY;
    // Only animate if in view roughly
    const offsetTop = parallaxBg.parentElement.offsetTop;
    const windowHeight = window.innerHeight;
    
    if (scrollPos > offsetTop - windowHeight && scrollPos < offsetTop + windowHeight) {
      const relativeScroll = scrollPos - (offsetTop - windowHeight);
      parallaxBg.style.transform = `translateY(${relativeScroll * 0.3}px)`;
    }
  });

  // --- Typing Effect for Radio Section ---
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const messages = [
      "Code Red. I repeat, Code Red.",
      "The gate is opening.",
      "He's here.",
      "Friends don't lie.",
      "Running up that hill..."
    ];
    
    let msgIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    const type = () => {
      const currentMsg = messages[msgIndex];
      
      if (isDeleting) {
        typingElement.textContent = currentMsg.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentMsg.substring(0, charIndex + 1);
        charIndex++;
      }
      
      let typeSpeed = 100;
      if (isDeleting) {
        typeSpeed /= 2; // Delete faster
      }
      
      // Pause at end of word
      if (!isDeleting && charIndex === currentMsg.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        msgIndex = (msgIndex + 1) % messages.length;
        typeSpeed = 500;
      }
      
      // Randomize speed for realistic typing
      const finalSpeed = typeSpeed + (Math.random() * 50 - 25);
      
      setTimeout(type, finalSpeed);
    };
    
    // Start typing after a delay to ensure it's seen
    setTimeout(type, 3000);
  }

  // --- Vecna Spotlight Hover Effect ---
  const heroTitle = document.getElementById('hero-title');
  const vecnaBg = document.getElementById('vecna-bg');
  
  if (heroTitle && vecnaBg) {
    heroTitle.addEventListener('mousemove', (e) => {
      // Calculate mouse position relative to the window
      const x = e.clientX;
      const y = e.clientY;
      
      vecnaBg.style.setProperty('--mouse-x', `${x}px`);
      vecnaBg.style.setProperty('--mouse-y', `${y}px`);
    });

    heroTitle.addEventListener('mouseenter', () => {
      vecnaBg.style.setProperty('--mask-size', '300px');
    });

    heroTitle.addEventListener('mouseleave', () => {
      vecnaBg.style.setProperty('--mask-size', '0px');
    });
  }
});
