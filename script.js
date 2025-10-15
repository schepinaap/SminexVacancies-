const cookieBtn = document.querySelector(".cookie__close-btn");
const cookieBlock = document.querySelector(".cookie");

document.addEventListener("DOMContentLoaded", () => {
  const closeCookie = () => {
    cookieBtn.addEventListener("click", () => {
      cookieBlock.classList.remove("cookie--active");
    });
  };

  closeCookie();

});
