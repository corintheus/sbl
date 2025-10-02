document.addEventListener("DOMContentLoaded", () => {
  const box = document.querySelector('.reveal-box');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        box.classList.add('revealed');
        observer.unobserve(box); 
  }, {
    threshold: 0.2
  });

  observer.observe(box);
});

.fade-in, .fade-in-up, .slide-in-left, .slide-in-right {
  opacity: 0;
  transition: opacity 3s ease, transform 2s ease;
}
.slide-in-left {
  transform: translateX(-30px);
}
.slide-in-right {
  transform: translateX(30px);
}
.fade-in-up {
  transform: translateY(30px);                                                                                                                                                                                                                                         /* Added this for the "up" fade-in effect */
}
.fade-in.visible, .fade-in-up.visible {
  transform: translateY(0);
  opacity: 1;
}
.slide-in-left.visible, .slide-in-right.visible {
  opacity: 1;
  transform: translateX(0);
}

.stagger-1 {
  transition-delay: 0.2s;
}
.stagger-2 {
  transition-delay: 0.4s;
}
.stagger-3 {
  transition-delay: 0.6s;
}
.stagger-4 {
  transition-delay: 0.8s;
}
.stagger-5 {
  transition-delay: 1.0s;
}
.stagger-6 {
  transition-delay: 1.2s;
}
.stagger-7 {
  transition-delay: 1.4s;
}
.stagger-8 {
  transition-delay: 1.6s;
}
.stagger-9 {
  transition-delay: 1.8s;
} 
         #submitMessage {
  opacity: 0;
  transition: opacity 4s ease-in-out;
}
#submitMessage.show {
  opacity: 1;
} 
         body {
  margin: 0;
  font-family: sans-serif;
  background: linear-gradient(to bottom, #e0eafc, #cfdef3); 

.spacer {
  height: 100vh;
}


.reveal-box {
  width: 80%;
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); 
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 0%);
  mask-image: linear-gradient(to right, transparent 0%, black 0%);
  -webkit-mask-size: 200% 100%;
  mask-size: 200% 100%;
  -webkit-mask-position: left;
  mask-position: left;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  transition: -webkit-mask-position 1s ease-out;
  transition: mask-position 1s ease-out;
}

.reveal-box.revealed {
  -webkit-mask-position: right;
  mask-position: right;
} 
         .selected-element {
  height: calc(100% + 15px) !important;
  min-height: calc(100% + 15px) !important;
  animation: none !important;
  transition: opacity 0.3s ease !important;
} 

        .fade-in-down {
            opacity: 0; 
            transform: translateY(-80px);                                                                                                                                    
            transition: opacity 03s ease-out, transform 3s ease-out;                                                                                                                                     /* Smooth transition if needed */
}

       
        .fade-in-down.visible {
            opacity: 1;                                                                                                                                 
            transform: translateY(0);                                                                                                                          
            animation: fadeInDown 1s ease-out forwards;                                                                                                                                     /* Apply the animation */
}

        /* Keyframes for the fade-in-down effect */
        @keyframes fadeInDown {
            from {
                        opacity: 0;                        transform: translateY(-80px);                                                                                                                                                 /* Start from above */
            }
            to {
                        opacity: 1;                        transform: translateY(0);                                                                                                                                                 /* End at normal position */
            }
} 
         #submitMessage.show {
  animation: fadeInScale 0.5s ease forwards;
}
@keyframes fadeInScale {
  from {
    opacity: 0;    transform: translate(-50%, -50%) scale(0.95);
  }
  to {
    opacity: 1;    transform: translate(-50%, -50%) scale(1);
  }
} 
         #faqAccordionLeft *, #faqAccordionRight * {
  font-family: 'Josefin Sans', sans-serif;
  color: #000000 !important;
} 
         .parallax-section {
  background-attachment: fixed;
  background-repeat: no-repeat;
  background-size: cover;
  min-height: 100vh;
  position: relative;
  z-index: 1;
  color: white;
} 
         .scroll-color-img {
  position: relative;                    
  display: inline-block;                       
  overflow: hidden;                          
  width: 100%;                             
  height: auto;
}

.scroll-color-img .grayscale {
  display: block;
  width: 100%;
  height: auto;
  filter: grayscale(100%);
  -webkit-filter: grayscale(100%);                                

  width: 100%;
  height: 100%;
  clip-path: circle(0% at 50% 50%);                                     
  -webkit-clip-path: circle(0% at 50% 50%);                                   
  transition: clip-path 5s ease, -webkit-clip-path 5s ease;                                
  will-change: clip-path;                              
  backface-visibility: hidden;                                  
}

.scroll-color-img.visible .color {
  clip-path: circle(71% at 50% 50%);                               
  -webkit-clip-path: circle(71% at 50% 50%);
} 