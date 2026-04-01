  const toggleBtn = document.getElementById("brxSidebarToggle");
    const sidebar = document.getElementById("brxSidebar");
    const overlay = document.getElementById("brxSidebarOverlay");

    toggleBtn.onclick = function () {
      sidebar.classList.toggle("active");
      overlay.classList.toggle("active");

      if (sidebar.classList.contains("active")) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "auto";
      }
    };

    overlay.onclick = function () {
      sidebar.classList.remove("active");
      overlay.classList.remove("active");

      document.body.style.overflow = "auto";
    };



    