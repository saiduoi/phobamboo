// 2. Keyboard & Screen-Reader Accessible Dropdown Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const dropdownMenu = document.getElementById("dropdown-menu");

    menuToggle.addEventListener("click", function () {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", !isOpen);
      dropdownMenu.classList.toggle("open", !isOpen);
    });

    // Close dropdown with Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && dropdownMenu.classList.contains("open")) {
        menuToggle.setAttribute("aria-expanded", "false");
        dropdownMenu.classList.remove("open");
        menuToggle.focus();
      }
    });

    // 3. Scroll Animation (disabled automatically if user prefers reduced motion)
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.addEventListener("scroll", function () {
        const title = document.querySelector(".menu-title");
        if (!title) return;
        let scroll = window.scrollY;
        title.style.opacity = Math.max(0, 1 - scroll / 400);
        title.style.transform = `translateY(${-scroll * 0.3}px)`;
      });
    }