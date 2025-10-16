window.addEventListener('scroll', function() {
   let elementos = document.querySelectorAll('.revelar');
   elementos.forEach(el => {
     let pos = el.getBoundingClientRect().top;
     if (pos < window.innerHeight - 100) {
         el.classList.add('activo');
     }
   });
});
