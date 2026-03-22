document.addEventListener ("DOMContentLoaded", function() {
    const botonSubir = document.getElementById("ir-arriba");
    botonSubir.addEventListener("click",function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
    });

   });
});