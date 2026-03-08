'use strict';
let devAccess = false;
const password = '2000';

function requestAccess() {
  const input = prompt('Restricted Access. Enter developer password:');

  if (input === password) {
    devAccess = true;
    alert('Developer access granted. Try again.');
  } else {
    alert('Access denied.');
  }
}

// Right click
document.addEventListener('contextmenu', (e) => {
  if (devAccess) return; // allow if password entered

  e.preventDefault();
  requestAccess();
});

// Key restrictions
document.addEventListener('keydown', function (e) {
  if (devAccess) return; // allow shortcuts after password

  // Ctrl+U
  if (e.ctrlKey && e.key.toLowerCase() === 'u') {
    e.preventDefault();
    requestAccess();
  }

  // Ctrl+Shift+I
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') {
    e.preventDefault();
    requestAccess();
  }

  // F12
  if (e.key === 'F12') {
    e.preventDefault();
    requestAccess();
  }

  // Ctrl+Shift+C
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    requestAccess();
  }

  // Ctrl+Shift+J
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'j') {
    e.preventDefault();
    requestAccess();
  }

  // Ctrl+S
  if (e.ctrlKey && e.key.toLowerCase() === 's') {
    e.preventDefault();
    requestAccess();
  }

  // Ctrl+P
  if (e.ctrlKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    requestAccess();
  }
});

const elementToggleFunc = function (elem) {
  elem.classList.toggle('active');
};

const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

sidebarBtn.addEventListener('click', function () {
  elementToggleFunc(sidebar);
});

const select = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-selecct-value]');
const filterBtn = document.querySelectorAll('[data-filter-btn]');

select.addEventListener('click', function () {
  elementToggleFunc(this);
});

for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener('click', function () {
    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

const filterItems = document.querySelectorAll('[data-filter-item]');

const filterFunc = function (selectedValue) {
  for (let i = 0; i < filterItems.length; i++) {
    if (selectedValue === 'all') {
      filterItems[i].classList.add('active');
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add('active');
    } else {
      filterItems[i].classList.remove('active');
    }
  }
};

let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener('click', function () {
    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove('active');
    this.classList.add('active');
    lastClickedBtn = this;
  });
}

const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');

for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener('input', function () {
    if (form.checkValidity()) {
      formBtn.removeAttribute('disabled');
    } else {
      formBtn.setAttribute('disabled', '');
    }
  });
}

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

navigationLinks.forEach((link) => {
  link.addEventListener('click', function () {
    const targetPage = this.innerHTML.toLowerCase();

    pages.forEach((page) => {
      if (page.dataset.page === targetPage) {
        page.classList.add('active');
      } else {
        page.classList.remove('active');
      }
    });

    navigationLinks.forEach((nav) => nav.classList.remove('active'));
    this.classList.add('active');

    window.scrollTo(0, 0);
  });
});
const projectItems = document.querySelectorAll('[data-project]');
const projectInput = document.getElementById('projectName');
const projectCategoryInput = document.getElementById('projectCategory');
const flipCard = document.querySelector('.projects-flip-card');
const backBtn = document.getElementById('backToProjects');

projectItems.forEach((project) => {
  project.addEventListener('click', function (e) {
    e.preventDefault();

    const projectName = this.dataset.project;
    const projectCategory = this.dataset.category;

    projectInput.value = projectName;
    projectCategoryInput.value = projectCategory.toUpperCase();

    flipCard.classList.add('flipped');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

backBtn.addEventListener('click', function () {
  flipCard.classList.remove('flipped');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
