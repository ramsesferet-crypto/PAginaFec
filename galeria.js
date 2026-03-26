/* ============================================================
   GALERÍA FER ET CIMENT — SISTEMA COMPLETO
   ============================================================ */

const swipers = [];

/* ============================================================
   INICIALIZAR TODOS LOS SWIPERS
   ============================================================ */

document.querySelectorAll('.mySwiper').forEach((el) => {

    const swiperInstance = new Swiper(el, {
        slidesPerView: "auto",
        spaceBetween: 60,
        freeMode: true,
        grabCursor: true,
        centeredSlides: false,
        allowTouchMove: false, // bloqueado al inicio

        on: {
            init: function () {
                this.wrapperEl.style.transform = 'none';
            }
        }
    });

    swipers.push(swiperInstance);
});


/* ============================================================
   EXPANDIR PROYECTO (TIPO BIG)
   ============================================================ */

function toggleProject(row) {

    // En móvil no hacer nada — el carrusel siempre está visible
    if (window.innerWidth <= 768) return;

    // Si ya está activo no hacemos nada
    if (row.classList.contains('active')) return;

    // Cerrar otros proyectos abiertos
    document.querySelectorAll('.project-item.active')
        .forEach(item => item.classList.remove('active'));

    row.classList.add('active');

    const currentSwiperEl = row.querySelector('.mySwiper');
    const currentSwiper = swipers.find(s => s.el === currentSwiperEl);

    if (currentSwiper) {

        // Activar movimiento
        currentSwiper.allowTouchMove = true;

        // Soltar centrado
        currentSwiper.wrapperEl.style.justifyContent = 'flex-start';

        // Scroll suave hacia el proyecto
        setTimeout(() => {
            row.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 300);

        // Actualizar y posicionar
        setTimeout(() => {
            currentSwiper.update();
            currentSwiper.slideTo(0, 800);
        }, 600);
    }
}


/* ============================================================
   FILTRO POR CATEGORÍA
   ============================================================ */

document.querySelectorAll('.filter-btn').forEach(btn => {

    btn.addEventListener('click', () => {

        // Activar botón
        document.querySelectorAll('.filter-btn')
            .forEach(b => b.classList.remove('active'));

        btn.classList.add('active');

        const filter = btn.dataset.filter;

        document.querySelectorAll('.project-item').forEach(project => {

            if (filter === 'all' || project.dataset.category === filter) {
                project.style.display = 'block';
            } else {
                project.style.display = 'none';
            }

        });

        // Recalcular scroll animation después de filtrar
        setTimeout(() => {
            handleScrollAnimation();
        }, 300);

    });

});


/* ============================================================
   ANIMACIÓN  HACER SCROLL
   ============================================================ */

function handleScrollAnimation() {
    if (window.innerWidth <= 768) return;

    const projects = document.querySelectorAll('.project-item');

    projects.forEach(project => {

        const rect = project.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight * 0.7 && rect.bottom > windowHeight * 0.3) {
            project.classList.add('in-view');
            project.classList.remove('out-view');
        } else {
            project.classList.add('out-view');
            project.classList.remove('in-view');
        }

    });
}

// Ejecutar al cargar
window.addEventListener('load', handleScrollAnimation);

// Ejecutar en scroll
window.addEventListener('scroll', handleScrollAnimation);


/* ============================================================
   SCALE DINÁMICO 
   ============================================================ */

window.addEventListener('scroll', () => {

    document.querySelectorAll('.project-item').forEach(project => {

        const rect = project.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const distanceFromCenter =
            Math.abs((rect.top + rect.height / 2) - windowHeight / 2);

        const maxDistance = windowHeight / 1.2;

        let scale = 1 - (distanceFromCenter / maxDistance) * 0.08;

        if (scale < 0.92) scale = 0.92;
        if (scale > 1) scale = 1;

        if (window.innerWidth > 768) project.style.transform = `scale(${scale})`;

    });

}); 
/* =========================
   TOGGLE MENU MOBILE
========================= */

function toggleMenu() {
    document.querySelector('.nav-desktop').classList.toggle('active');
}

const filterBtns = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const filter = btn.dataset.filter;

        filterBtns.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");

        projects.forEach(project => {

            const category = project.dataset.category;

            if(filter === "all" || category === filter){

                project.style.display = "block";

                setTimeout(()=>{
                    project.classList.remove("hide");
                    project.classList.add("show");
                },50)

            }else{

                project.classList.remove("show");
                project.classList.add("hide");

                setTimeout(()=>{
                    project.style.display="none";
                },400)

            }

        })

    })

})