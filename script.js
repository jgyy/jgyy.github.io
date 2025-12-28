const commonCoreProjects = [
  { name: "Libft", hours: 70, result: "Pass with bonus", skills: "Imperative programming, Rigor, Algorithms & AI", date: "September 12, 2023" },
  { name: "ft_printf", hours: 55, result: "Pass", skills: "Rigor, Algorithms & AI", date: "September 18, 2023" },
  { name: "get_next_line", hours: 55, result: "Pass with bonus", skills: "Rigor, Unix, Algorithms & AI", date: "September 28, 2023" },
  { name: "Born2beroot", hours: 50, result: "Pass with bonus", skills: "Rigor, Network & system administration", date: "September 30, 2023" },
  { name: "Exam Rank 02", hours: 0, result: "Pass", skills: "", date: "October 18, 2023" },
  { name: "minitalk", hours: 50, result: "Pass with bonus", skills: "Rigor, Unix", date: "October 21, 2023" },
  { name: "so_long", hours: 60, result: "Pass with bonus", skills: "Imperative programming, Graphics", date: "October 31, 2023" },
  { name: "push_swap", hours: 50, result: "Pass with bonus", skills: "Imperative programming, Rigor, Unix, Algorithms & AI", date: "November 10, 2023" },
  { name: "Philosophers", hours: 70, result: "Pass with bonus", skills: "Imperative programming, Rigor, Unix", date: "November 21, 2023" },
  { name: "Exam Rank 03", hours: 0, result: "Pass", skills: "", date: "November 25, 2023" },
  { name: "minishell", hours: 210, result: "Pass", skills: "Imperative programming, Rigor, Unix", date: "December 23, 2023" },
  { name: "NetPractice", hours: 50, result: "Pass", skills: "Rigor, Network & system administration", date: "December 26, 2023" },
  { name: "CPP Module 00", hours: 22, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "December 27, 2023" },
  { name: "CPP Module 01", hours: 12, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "December 31, 2023" },
  { name: "CPP Module 02", hours: 12, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "January 03, 2024" },
  { name: "CPP Module 03", hours: 12, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "January 06, 2024" },
  { name: "CPP Module 04", hours: 12, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "January 07, 2024" },
  { name: "Exam Rank 04", hours: 0, result: "Pass", skills: "", date: "January 17, 2024" },
  { name: "cub3d", hours: 280, result: "Pass with bonus", skills: "Imperative programming, Rigor, Algorithms & AI, Graphics", date: "January 18, 2024" },
  { name: "Exam Rank 05", hours: 0, result: "Pass", skills: "", date: "February 03, 2024" },
  { name: "Inception", hours: 150, result: "Pass with bonus", skills: "Rigor, Network & system administration", date: "February 04, 2024" },
  { name: "CPP Module 05", hours: 25, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "February 08, 2024" },
  { name: "CPP Module 06", hours: 25, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "February 12, 2024" },
  { name: "CPP Module 07", hours: 25, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "February 13, 2024" },
  { name: "CPP Module 08", hours: 25, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "February 18, 2024" },
  { name: "CPP Module 09", hours: 40, result: "Pass", skills: "Object-oriented programming, Imperative programming, Rigor", date: "February 20, 2024" },
  { name: "webserv", hours: 175, result: "Pass with bonus", skills: "Object-oriented programming, Rigor, Unix, Network & system administration", date: "April 02, 2024" },
  { name: "Exam Rank 06", hours: 0, result: "Pass", skills: "", date: "April 05, 2024" },
  { name: "fract-ol", hours: 60, result: "Pass with bonus", skills: "Imperative programming, Graphics", date: "April 22, 2024" },
  { name: "FdF", hours: 60, result: "Pass with bonus", skills: "Imperative programming, Rigor, Algorithms & AI, Graphics", date: "May 01, 2024" },
  { name: "pipex", hours: 50, result: "Pass with bonus", skills: "Imperative programming, Unix", date: "May 12, 2024" },
  { name: "ft_transcendence", hours: 245, result: "Pass with bonus", skills: "Rigor, Web, Group & interpersonal", date: "July 04, 2024" },
  { name: "42_Collaborative_resume", hours: 35, result: "Pass", skills: "Organization, Adaptation & creativity, Group & interpersonal", date: "May 05, 2025" }
];

const advancedProjects = [
  { name: "Inception-of-Things", hours: 200, result: "Pass with bonus", skills: "Rigor, Network & system administration", date: "July 25, 2024" },
  { name: "BGP At Doors of Autonomous Systems", hours: 200, result: "Pass", skills: "Rigor, Network & system administration", date: "August 18, 2024" },
  { name: "kfs-1", hours: 294, result: "Pass with bonus", skills: "Rigor, Unix, Group & interpersonal", date: "August 30, 2024" },
  { name: "Cybersecurity - arachnida", hours: 7, result: "Failed", skills: "Rigor, Web, Security", date: "September 20, 2024" },
  { name: "ft_linux", hours: 49, result: "Failed", skills: "Rigor, Unix, Technology integration", date: "September 23, 2024" },
  { name: "Abstract_data", hours: 290, result: "Failed", skills: "Object-oriented programming, Rigor, Algorithms & AI", date: "September 23, 2024" },
  { name: "avaj-launcher", hours: 50, result: "Failed", skills: "Object-oriented programming, Imperative programming", date: "September 23, 2024" },
  { name: "Django - 0 - Initiation", hours: 7, result: "Pass", skills: "Object-oriented programming, DB & Data, Web", date: "October 24, 2024" },
  { name: "RoR - 0 - Initiation", hours: 7, result: "Pass", skills: "Object-oriented programming, DB & Data, Web", date: "October 24, 2024" },
  { name: "Symfony - 0 - Initiation", hours: 7, result: "Pass", skills: "Object-oriented programming, DB & Data, Web", date: "October 24, 2024" },
  { name: "libasm", hours: 20, result: "Pass", skills: "Imperative programming, Rigor", date: "February 12, 2025" },
  { name: "Mobile - 0 - Basics", hours: 7, result: "Pass", skills: "Object-oriented programming, Technology integration", date: "March 11, 2025" },
  { name: "Mobile - 1 - Structure", hours: 7, result: "Pass", skills: "Object-oriented programming, Technology integration", date: "March 13, 2025" },
  { name: "Mobile - 2 - API", hours: 7, result: "Pass", skills: "Object-oriented programming, Technology integration", date: "March 31, 2025" },
  { name: "Mobile - 3 - Design", hours: 7, result: "Pass", skills: "Object-oriented programming, Technology integration", date: "April 03, 2025" },
  { name: "Mobile - 4 - Auth", hours: 7, result: "Pass", skills: "Object-oriented programming, Technology integration", date: "April 10, 2025" },
  { name: "Mobile - 5 - Data Display", hours: 7, result: "Pass", skills: "Object-oriented programming, Technology integration", date: "April 20, 2025" },
  { name: "Tokenizer", hours: 98, result: "Pass", skills: "Rigor, Adaptation & creativity, Technology integration", date: "May 20, 2025" },
  { name: "ft_linear_regression", hours: 70, result: "Pass with bonus", skills: "Rigor, DB & Data, Algorithms & AI", date: "June 22, 2025" },
  { name: "ft_hangouts", hours: 49, result: "Pass with bonus", skills: "Object-oriented programming, DB & Data", date: "July 17, 2025" },
  { name: "TokenizeArt", hours: 98, result: "Pass with bonus", skills: "Rigor, Adaptation & creativity", date: "July 26, 2025" },
  { name: "darkly", hours: 98, result: "Failed", skills: "Web, Security, Adaptation & creativity", date: "August 29, 2025" },
  { name: "music-room", hours: 196, result: "Pass", skills: "DB & Data, Organization, Web, Security", date: "August 30, 2025" },
  { name: "Python - 0 - Starting", hours: 7, result: "Pass", skills: "Object-oriented programming, Rigor", date: "September 06, 2025" },
  { name: "Data Science - 0", hours: 7, result: "Pass", skills: "Rigor, DB & Data, Algorithms & AI", date: "September 06, 2025" },
  { name: "Unity - 0 - Basics", hours: 7, result: "Pass", skills: "Object-oriented programming, Graphics", date: "September 13, 2025" },
  { name: "swifty-companion", hours: 49, result: "Pass with bonus", skills: "Object-oriented programming, DB & Data", date: "September 19, 2025" },
  { name: "Unity - 1 - 3D Physics", hours: 7, result: "Pass", skills: "Object-oriented programming, Graphics", date: "September 20, 2025" },
  { name: "Unity - 2 - 2D Environment", hours: 7, result: "Pass", skills: "Object-oriented programming, Graphics", date: "September 23, 2025" },
  { name: "swifty-proteins", hours: 147, result: "Pass with bonus", skills: "Adaptation & creativity, Graphics", date: "October 04, 2025" },
  { name: "Unity - 3 - Advanced Inputs", hours: 7, result: "Pass", skills: "Object-oriented programming, Graphics", date: "October 13, 2025" },
  { name: "Unity - 4 - Animations", hours: 7, result: "Pass", skills: "Object-oriented programming, Graphics", date: "October 18, 2025" },
  { name: "dslr", hours: 98, result: "Pass with bonus", skills: "DB & Data, Algorithms & AI", date: "October 18, 2025" },
  { name: "computorv1", hours: 49, result: "Pass with bonus", skills: "Rigor, Algorithms & AI", date: "October 21, 2025" },
  { name: "Unity - 5 - Singleton", hours: 7, result: "Pass", skills: "Object-oriented programming, Graphics", date: "October 26, 2025" },
  { name: "Python - 1 - Array", hours: 7, result: "Pass", skills: "Object-oriented programming, Rigor", date: "November 03, 2025" },
  { name: "Python - 2 - DataTable", hours: 7, result: "Pass", skills: "Object-oriented programming, Rigor", date: "November 08, 2025" },
  { name: "Python - 3 - OOP", hours: 7, result: "Pass", skills: "Object-oriented programming, Rigor", date: "November 08, 2025" },
  { name: "Python - 4 - Dod", hours: 7, result: "Pass", skills: "Object-oriented programming, Rigor", date: "November 08, 2025" },
  { name: "Data Science - 1", hours: 7, result: "Pass", skills: "Rigor, DB & Data, Algorithms & AI", date: "November 15, 2025" },
  { name: "Data Science - 2", hours: 7, result: "Pass", skills: "Rigor, DB & Data, Algorithms & AI", date: "November 15, 2025" },
  { name: "Data Science - 3", hours: 7, result: "Pass", skills: "Rigor, DB & Data, Algorithms & AI", date: "November 17, 2025" },
  { name: "Unity - 6 - Navmesh", hours: 7, result: "Pass", skills: "Object-oriented programming, Graphics", date: "November 22, 2025" },
  { name: "Data Science - 4", hours: 7, result: "Pass", skills: "Rigor, DB & Data, Algorithms & AI", date: "November 22, 2025" },
  { name: "Piscine Object - 00", hours: 7, result: "Pass with bonus", skills: "Object-oriented programming, Organization", date: "November 29, 2025" },
  { name: "Piscine Object - 01", hours: 7, result: "Pass with bonus", skills: "Object-oriented programming, Organization", date: "November 29, 2025" },
  { name: "Piscine Object - 02", hours: 7, result: "Pass with bonus", skills: "Object-oriented programming, Organization", date: "November 29, 2025" },
  { name: "Piscine Object - 03", hours: 7, result: "Pass", skills: "Object-oriented programming, Organization", date: "December 15, 2025" },
  { name: "Piscine Object - 04", hours: 7, result: "Pass", skills: "Object-oriented programming, Organization", date: "December 20, 2025" },
  { name: "computorv2", hours: 147, result: "Pass", skills: "Rigor, Algorithms & AI, Organization", date: "December 22, 2025" },
  { name: "Piscine Object - 05", hours: 14, result: "Pass", skills: "Object-oriented programming, Organization", date: "December 24, 2025" },
  { name: "Django - 0 - Starting", hours: 7, result: "Pass", skills: "Object-oriented programming, DB & Data, Web", date: "December 27, 2025" },
  { name: "RoR - 0 - Starting", hours: 7, result: "Pass", skills: "Object-oriented programming, DB & Data, Web", date: "December 27, 2025" },
  { name: "Symfony - 0 - Starting", hours: 7, result: "Pass", skills: "Object-oriented programming, DB & Data, Web", date: "December 27, 2025" },
  { name: "42sh", hours: 294, result: "In progress", skills: "Unix, Organization, Group & interpersonal", date: "-" },
  { name: "cloud-1", hours: 100, result: "In progress", skills: "DB & Data, Web, Network & system administration", date: "-" },
  { name: "corewar", hours: 196, result: "In progress", skills: "Algorithms & AI, Organization", date: "-" },
  { name: "doom-nukem", hours: 294, result: "In progress", skills: "Organization, Graphics", date: "-" },
  { name: "expert-system", hours: 98, result: "In progress", skills: "Rigor, Algorithms & AI", date: "-" },
  { name: "ft_ality", hours: 98, result: "In progress", skills: "Rigor, Functional programming", date: "-" },
  { name: "ft_turing", hours: 98, result: "In progress", skills: "Imperative programming, Rigor", date: "-" },
  { name: "guimp", hours: 147, result: "In progress", skills: "Imperative programming, Graphics", date: "-" },
  { name: "hypertube", hours: 196, result: "In progress", skills: "DB & Data, Web", date: "-" },
  { name: "krpsim", hours: 49, result: "In progress", skills: "Algorithms & AI", date: "-" },
  { name: "lem_in", hours: 98, result: "In progress", skills: "Imperative programming, Algorithms & AI", date: "-" },
  { name: "mod1", hours: 98, result: "In progress", skills: "Algorithms & AI, Graphics", date: "-" },
  { name: "n-puzzle", hours: 98, result: "In progress", skills: "Rigor, Algorithms & AI", date: "-" },
  { name: "Piscine ocaml", hours: 63, result: "In progress", skills: "Rigor, Functional programming", date: "-" },
  { name: "red-tetris", hours: 147, result: "In progress", skills: "Object-oriented programming, Web", date: "-" },
  { name: "rt", hours: 294, result: "In progress", skills: "Organization, Graphics", date: "-" },
  { name: "rubik", hours: 98, result: "In progress", skills: "Rigor, Algorithms & AI", date: "-" },
  { name: "snow-crash", hours: 147, result: "In progress", skills: "Unix, Security", date: "-" },
  { name: "taskmaster", hours: 98, result: "In progress", skills: "Rigor, Unix, Algorithms & AI", date: "-" },
  { name: "woody-woodpacker", hours: 49, result: "In progress", skills: "Imperative programming, Unix", date: "-" },
  { name: "zappy", hours: 294, result: "In progress", skills: "Unix, Organization", date: "-" },
  { name: "Open Project", hours: 4320, result: "In progress", skills: "Organization, Group & interpersonal", date: "-" }
];

function getStatusClass(result) {
  if (result.includes('bonus')) return 'bonus';
  if (result === 'Pass') return 'pass';
  if (result === 'Failed') return 'failed';
  if (result === 'In progress') return 'progress';
  return 'pass';
}

function getStatusText(result) {
  if (result.includes('bonus')) return 'BONUS';
  if (result === 'Pass') return 'PASS';
  if (result === 'Failed') return 'FAIL';
  if (result === 'In progress') return 'WIP';
  return result.toUpperCase();
}

function createProjectCard(project) {
  const statusClass = getStatusClass(project.result);
  const statusText = getStatusText(project.result);

  return `
        <div class="project-card status-${statusClass}" data-status="${statusClass}">
            <div class="project-header">
                <div class="project-name">${project.name}</div>
                <div class="project-status ${statusClass}">${statusText}</div>
            </div>
            <div class="project-meta">
                <span>${project.hours}H</span>
            </div>
            <div class="project-skills">${project.skills}</div>
            ${project.date !== '-' ? `<div class="project-date">${project.date}</div>` : ''}
        </div>
    `;
}

function renderProjects() {
  const commonCoreContainer = document.getElementById('commonCoreProjects');
  const advancedContainer = document.getElementById('advancedProjects');

  commonCoreContainer.innerHTML = commonCoreProjects.map(createProjectCard).join('');
  advancedContainer.innerHTML = advancedProjects.map(createProjectCard).join('');
}

function setupFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all') {
          card.classList.remove('hidden');
        } else {
          const status = card.dataset.status;
          if (status === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        }
      });
    });
  });
}

function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = Math.round(target);
      clearInterval(timer);
    } else {
      element.textContent = Math.round(current);
    }
  }, 16);
}

function setupCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.skill-category').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(el);
  });

  document.querySelectorAll('.project-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `all 0.4s ease ${(index % 12) * 0.05}s`;
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  setupFilters();
  setupCounters();
  setupScrollAnimations();

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  console.log('%c42 SINGAPORE PORTFOLIO', 'font-size: 20px; font-weight: bold; color: #00d9ff;');
  console.log('%cLevel 21.10 / 21.00', 'font-size: 14px; color: #00ff9f;');
  console.log('%cJeffrey Goh Yong Yu', 'font-size: 12px; color: #e6e6e6;');
});

if ('PerformanceObserver' in window) {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.loadTime > 3000) {
        console.warn('Slow resource detected:', entry.name);
      }
    }
  });
  observer.observe({ entryTypes: ['resource'] });
}
