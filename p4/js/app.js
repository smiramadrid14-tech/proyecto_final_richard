// MENÚ MÓVIL

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const abierto = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(abierto));

    menuToggle.textContent = abierto ? "✕" : "☰";

  });

  navLinks.querySelectorAll("a").forEach((enlace) => {

    enlace.addEventListener("click", () => {

      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.textContent = "☰";

    });

  });

}


// ANIMACIONES AL DESPLAZARSE

const elementos = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observador = new IntersectionObserver((entradas, observer) => {

    entradas.forEach((entrada) => {

      if (entrada.isIntersecting) {

        entrada.target.classList.add("visible");

        observer.unobserve(entrada.target);

      }

    });

  }, {
    threshold: 0.12
  });

  elementos.forEach((elemento) => {

    observador.observe(elemento);

  });

} else {

  elementos.forEach((elemento) => {

    elemento.classList.add("visible");

  });

}


// FILTROS DEL CATÁLOGO DE PRODUCTOS

const botonesFiltro = document.querySelectorAll(".filter-btn");

const productos = document.querySelectorAll(".product-card[data-category]");

botonesFiltro.forEach((boton) => {

  boton.addEventListener("click", () => {

    botonesFiltro.forEach((otro) => {

      otro.classList.remove("active");

    });

    boton.classList.add("active");

    const categoria = boton.dataset.filter;

    productos.forEach((producto) => {

      const coincide =
        categoria === "todos" ||
        producto.dataset.category === categoria;

      producto.classList.toggle("hide", !coincide);

    });

  });

});


// FORMULARIO DE CONTACTO

const formulario = document.querySelector("#contactForm");

if (formulario) {

  formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    if (!formulario.reportValidity()) return;

    const nombre = formulario.querySelector("#nombre").value.trim();

    const mensaje = formulario.querySelector(".form-message");

    mensaje.textContent =
      `¡Gracias, ${nombre}! Tu mensaje quedó validado. Para recibirlo de verdad, conecta el formulario a un servicio de envío.`;

    mensaje.classList.add("show");

    formulario.reset();

  });

}


// AÑO AUTOMÁTICO EN EL PIE DE PÁGINA

document.querySelectorAll("[data-year]").forEach((elemento) => {

  elemento.textContent = new Date().getFullYear();

});