const letters = document.querySelectorAll(".letter");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalImg = document.getElementById("modal-img");
const modalVideo = document.getElementById("modal-video");
const closeBtn = document.querySelector(".close");

// Mensajes, fotos y videos personalizados
const messages = {
  1: {
    title: "Cuando estés triste 😢",
    message: "Recuerda que todo pasa y siempre te subrepones ante todo, sabes que siempre estare aqui para apoyarte, escucharte y si quieres aconsejarte en lo que pueda Admiro Tu resilencia y tu fuerza para intentar cosas nuevas y recuerda que todos los obstaculos que te pongan te haran mas fuerte de lo que ya eres Hermanita ❤️.",
    img: "images/1.jpg",
    video: "",
  },
  2: {
    title: "Cuando me extrañes 🥺",
    message: "Observa tantos recuerdos que tenemos juntos cuando pienses en nosotros o nustra familia, Hay tantas anecdotas y momentos juntos que nunca bastaran para recordarlos cada dia de nuestras vidas y me gusta porque la mayoria por no decir todos son lindos recuerdos juntos lo que me alegra mucho mas de haber compartido mas de dos decadas ya juntos y siempre tener bonitos recuerdos que recordar🌙.",
    img: "images/2.jpg",
    video: "",
  },
  3: {
    title: "Cuando necesites reír 😂",
    message: "Recuerda la vez que echabamos agua en la piesa y jugabamos hasta la madrugada siempre no gustaba hacer esto por el calor nunca olvidare el dia que tu por correr creyendo que venia mi mamá te resbalaste y caiste muy chistoso es siempre un recuerdo gracioso que tengo de los dos a pesar de los años se que debe a ver muchos otros porque practicamente todas nuestras vidas han sido juntos pero este que ha pasado hace años es el que siempre viene a mi mente a pesar de tanto tiempo .",
    img: "images/3.jpg",
    video: "",
  },
  4: {
    title: "Cuando tengas un logro 🌟",
    message: "Estoy tan orgullos de ti de todo lo que haz logrado y hecho que me ayuda a querer ser mejor yo y tener un ejemplo de como poder y hacer las cosas a pesar de que tu seas la menor pienso que eres mas fuerte, mas inteligente y sobretodo un ejemplo a seguir para mi por todo lo que logres sabes que siempre estare orgullo de ti y en lo que planees estare alli para apoyarte 🎉",
    img: "images/4.jpeg",
    video: "",
  },
  5: {
    title: "Cuando tengas un mal día ☁️",
    message: "Recuerda que todo lo que atraviesas ahora te hara mas fuerte lo cual eres y mas de lo que piensas, Algun dia tendre la fortaleza que tu tienes para superar y sobreponerte de las cosas, tambien se que seras capaz con todo, aunque no lo creas llorar y sobrepensar sobre las cosas no tiene nada de malo porque tu siempre te sobrepones ante todo por eso te admiro mucho y siempre estre orgulloso y feliz de ser tu hermano 🌈.",
    img: "images/5.jpeg",
    video: "",
  },
  6: {
    title: "Cuando quieras sentirte amada 💕",
    message: "Nunca olvides que eres la persona que siempre esta para todos, por eso tanta gente te aprecia y te quiere, para mi siempre seras mi hermana y mi mejor amiga la perosna en la que puedo confiar en todo al igual que tu en mi y eso nunca va a cambiar ni por la distancia espero que nos vemoas pronto y pues si tu no viene yo ire para alla a verte de nuevo y pasar buenos momentos como lo hemos hecho siempre . 💖",
    img: "images/6.jpg",
    video: "",
  },
};

// Verificar cartas abiertas con localStorage
letters.forEach((btn) => {
  const id = btn.dataset.id;
  if (localStorage.getItem(`opened_${id}`) === "true") {
    btn.classList.add("opened");
  }

  btn.addEventListener("click", () => {
    const letter = messages[id];
    modalTitle.textContent = letter.title;
    modalMessage.textContent = letter.message;

    // Mostrar foto si existe
    if (letter.img) {
      modalImg.src = letter.img;
      modalImg.style.display = "block";
    } else {
      modalImg.style.display = "none";
    }

    // Mostrar video si existe
    if (letter.video) {
      modalVideo.src = letter.video;
      modalVideo.style.display = "block";
    } else {
      modalVideo.style.display = "none";
    }

    modal.style.display = "block";
    btn.classList.add("opened");
    localStorage.setItem(`opened_${id}`, "true");
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  modalVideo.pause();
});

window.addEventListener("click", (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
    modalVideo.pause();
  }
});