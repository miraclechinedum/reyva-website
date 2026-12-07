(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('open');
    }));
  }

  // Portfolio items are explicitly presented as illustrative concept studies.
  const projectData = {
    orbit: {
      title: 'Orbit',
      description: 'An expressive identity and digital direction for a fictional culture label. This study explores how a distinctive visual world can move consistently from brand to screen.',
      tags: ['Brand identity', 'Art direction', 'Digital experience']
    },
    forma: {
      title: 'Forma',
      description: 'A considered e-commerce concept for a fictional homeware label, balancing calm product storytelling with a clean, useful shopping experience.',
      tags: ['Web design', 'E-commerce', 'Digital experience']
    },
    pulse: {
      title: 'Pulse',
      description: 'A fictional project-management product concept exploring how a focused interface can make complex work feel more connected and understandable.',
      tags: ['Product strategy', 'UX / UI', 'Web application']
    },
    common: {
      title: 'Common Ground',
      description: 'A brand world for a fictional modern food business. The concept explores naming, visual identity and a warm, recognisable creative direction.',
      tags: ['Naming', 'Visual identity', 'Creative direction']
    }
  };

  const filterButtons = document.querySelectorAll('.filter-button');
  const projectCards = document.querySelectorAll('.project-card');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projectCards.forEach(card => {
      const categories = (card.dataset.category || '').split(' ');
      card.hidden = filter !== 'all' && !categories.includes(filter);
    });
  }));

  document.querySelectorAll('.capability-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.capability-item');
      const open = button.getAttribute('aria-expanded') !== 'true';
      // Keep the capabilities list tidy: one expanded service at a time.
      document.querySelectorAll('.capability-toggle').forEach(other => {
        other.setAttribute('aria-expanded', 'false');
        other.closest('.capability-item').classList.remove('open');
      });
      button.setAttribute('aria-expanded', String(open));
      item.classList.toggle('open', open);
    });
  });

  document.querySelectorAll('.faq-item > button').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      item.classList.toggle('open', open);
    });
  });

  const dialog = document.getElementById('project-dialog');
  if (dialog) {
    document.querySelectorAll('.project-hit').forEach(button => button.addEventListener('click', () => {
      const key = button.closest('.project-card').dataset.project;
      const data = projectData[key];
      if (!data) return;
      document.getElementById('dialog-title').textContent = data.title;
      document.getElementById('dialog-description').textContent = data.description;
      const tags = document.getElementById('dialog-tags');
      tags.replaceChildren(...data.tags.map(tag => {
        const el = document.createElement('span');
        el.textContent = tag;
        return el;
      }));
      dialog.showModal();
    }));
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    document.getElementById('dialog-cta').addEventListener('click', () => dialog.close());
  }

  const form = document.getElementById('project-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      feedback.textContent = '';
      if (!form.reportValidity()) return;
      const email = document.getElementById('email').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = 'Please enter a valid email address.';
        document.getElementById('email').focus();
        return;
      }
      // No inbox or backend was provided. Do not pretend an enquiry has been sent.
      feedback.textContent = 'Thanks — your details are ready. Connect this form to Reyva’s inbox or CRM before accepting live enquiries.';
      feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
