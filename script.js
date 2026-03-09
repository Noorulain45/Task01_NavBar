    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');

    menuToggle.addEventListener('click', function () {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        mobileMenu.classList.add('hidden');
        menuIcon.className = 'fas fa-bars';
      } else {
        mobileMenu.classList.remove('hidden');
        menuIcon.className = 'fas fa-times';
      }
    });

    // Sub-nav tab switcher
    function setTab(clicked, name) {
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('text-white');
        btn.classList.add('text-[#999]');
      });
      clicked.classList.remove('text-[#999]');
      clicked.classList.add('text-white');
    }