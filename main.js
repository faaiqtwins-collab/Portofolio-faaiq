/*==================== MENU SHOW & HIDDEN ====================*/

/*===== MENU SHOW =====*/
/* Validate if constant exists */

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */

/*==================== REMOVE MENU MOBILE ====================*/
const section = document.querySelectorAll('section[id]');

const scrolActive = () => {
  const scrollY = window.pageYOffset;

  section.forEach((current)  => {
    const sectionHeight = current.offsetHeight,
    sectionTop = current.offsetTop,
    sectionId = current.getAttribute('id'),
    sectionClass = document.querySelector('.nav-menu a [href*='+ sectionId + ']')
  
    if(scrollY > sectionTop && scrollY <= sectionTop + sectionTop) {
      sectionClass.classList.add('active-class');
    }

  });
};
/*==================== CHANGE BACKGROUND HEADER ====================*/
const scrollHeader = () => {
  const header = document.getElementById('header');

  this.scrollY >= 20  
 ? header.classList.add('scroll-header') 
 : header.classList.remove('scroll-header') ; 
};

window.addEventListener('scroll', scrollHeader)

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]'); // Pastikan 'sections' (jamak)

const scrollActive = () => {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
          sectionTop = current.offsetTop - 58, // Kurangi sedikit agar pas dengan header
          sectionId = current.getAttribute('id'),
          sectionsClass = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      sectionsClass.classList.add('active-link');
    } else {
      sectionsClass.classList.remove('active-link');
    }
  });
};

window.addEventListener('scroll', scrollActive); 
/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

/*==================== SCROLL ABOUT ANIMATION ====================*/
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".text-gradient").forEach((span) => {
  gsap.to(span, {
    backgroundSize: '100% 100%',
    ease: 'none',
    scrollTrigger: {
          trigger: span,
          start: 'top bottom',
          end: 'top center',
          scrub: true,
    },
});
});
/*==================== DARK LIGHT THEME ====================*/

/*==================== MIXITUP FILTER PORTFOLIO ====================*/
var mixer = mixitup('.work-container', {
  selectors: {
      target: '.mix'
  },
  animation: {
      duration: 300
  }
});
/* Active work */
const linkWork = document.querySelectorAll ('.work-item');

function activeWork() {
  linkWork.forEach((a) => {
    a.classList.remove('active-work');
  });

  this.classList.add('active-work');
}
 linkWork.forEach((a) => a.addEventListener('click', activeWork));
/*==================== EMAIL JS ====================*/
const contactForm = document.getElementById('contact-form'),
contactName = document.getElementById('contact-name'),
contactEmail = document.getElementById('contact-email'),
contactMessage= document.getElementById('contact-message'),
message = document.getElementById('message');

const sendEmail = (e) => {
  e.preventDefault();

  if(contactName.value === '' || 
    contactEmail.value === '' || 
    contactMessage.value === ''
  ){
    message.textContent = 'Write all the input fields';

    setTimeout(() => {
      message.textContent = ''
    }, 5000);
  } else {
    emailjs.sendForm(
      'service_jxzlmgl',
       'template_kpesrrx',
       '#contact-form', 
      'TQlhqTmn8WYkcp7F_'
    )
    .then(
      () => {
        message.textContent = 'Message sent ✔'

        setTimeout(() => {
          message.textContent = ''
        }, 5000);
      },
      (error) => {
       alert('OOPs! SOMETHING WENT WRONG...', error);
      }
    );

    contactName.value = '';
    contactEmail.value = '';
    contactMessage.value = '';
  }
};

contactForm.addEventListener('submit',sendEmail);
/*==================== SCROLL REVEAL ANIMATION ====================*/
