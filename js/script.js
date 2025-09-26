// Control de música
const audio = document.getElementById('birthdaySong');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const volumeSlider = document.getElementById('volumeSlider');

playBtn.addEventListener('click', () => {
    audio.play();
});

pauseBtn.addEventListener('click', () => {
    audio.pause();
});

stopBtn.addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
});

volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
});

// Generador de corazones mejorado (toda la pantalla)
const heartsContainer = document.getElementById('heartsContainer');
const heartBtn = document.getElementById('heartBtn');

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Posición aleatoria en toda la pantalla
    const posX = Math.random() * window.innerWidth;
    const size = Math.random() * 25 + 10;
    const colors = ['#ff9a9e', '#ff6b6b', '#ff8e8e', '#ffafcc', '#ff80ab', '#ff4081'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    // Animación personalizada para cada corazón
    const fallDuration = Math.random() * 5 + 5; // 5-10 segundos
    const horizontalMovement = (Math.random() - 0.5) * 100; // Movimiento horizontal
    
    heart.style.left = `${posX}px`;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.background = color;
    heart.style.animation = `heartFall ${fallDuration}s linear forwards`;
    heart.style.setProperty('--move-x', `${horizontalMovement}px`);
    
    heartsContainer.appendChild(heart);
    
    // Eliminar después de la animación
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, fallDuration * 1000);
}

heartBtn.addEventListener('click', () => {
    // Crear muchos corazones para efecto de lluvia
    for (let i = 0; i < 100; i++) {
        setTimeout(createHeart, i * 50);
    }
});

// Generador de confeti
const confettiContainer = document.getElementById('confettiContainer');
const confettiBtn = document.getElementById('confettiBtn');

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    
    const posX = Math.random() * window.innerWidth;
    const size = Math.random() * 10 + 5;
    const colors = ['#ff6b6b', '#ff8e8e', '#ffafcc', '#ffd166', '#06d6a0', '#118ab2'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    confetti.style.left = `${posX}px`;
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    confetti.style.background = color;
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    
    confettiContainer.appendChild(confetti);
    
    // Animación
    const animationDuration = Math.random() * 3 + 2;
    confetti.style.animation = `float ${animationDuration}s ease-in-out forwards`;
    
    // Eliminar después de la animación
    setTimeout(() => {
        confetti.remove();
    }, animationDuration * 1000);
}

confettiBtn.addEventListener('click', () => {
    for (let i = 0; i < 50; i++) {
        setTimeout(createConfetti, i * 50);
    }
});

// Mensajes especiales
const messageBtn = document.getElementById('messageBtn');
const messages = [
    "Eres la persona más especial en mi vida 💖",
    "Tu sonrisa ilumina mis días ☀️",
    "Cada momento contigo es un tesoro 💎",
    "Te amo más con cada día que pasa 🌹",
    "Eres mi razón para sonreír cada día 😊",
    "Feliz cumpleaños mi amor 🎂",
    "23 años de pura perfección ✨",
    "Eres mi sueño hecho realidad 🌙",
    "Contigo quiero envejecer 👵👴",
    "Eres mi lugar favorito en el mundo 🗺️"
];

messageBtn.addEventListener('click', () => {
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Crear notificación bonita
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)';
    notification.style.background = 'linear-gradient(135deg, #ff6b6b, #ff8e8e)';
    notification.style.color = 'white';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '50px';
    notification.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    notification.style.zIndex = '1000';
    notification.textContent = randomMessage;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
});

// Modal para imágenes ampliadas
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.getElementById('closeModal');

// Función para abrir imagen en modal
function openModal(src, caption) {
    modal.style.display = 'block';
    modalImage.src = src;
    modalCaption.textContent = caption;
}

// Cerrar modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Cerrar modal al hacer clic fuera de la imagen
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Álbum de recuerdos con más fotos y zoom
const memoryBtn = document.getElementById('memoryBtn');
const memoryAlbum = document.getElementById('memoryAlbum');
const memoriesGrid = document.getElementById('memoriesGrid');
const closeAlbum = document.getElementById('closeAlbum');

// Datos de las fotos de recuerdos (12 fotos)
const memoryPhotos = [
    { src: 'images/recuerdo1.jpg', caption: 'Nuestro primer beso 💋' },
    { src: 'images/recuerdo2.jpg', caption: 'Esa cita inolvidable 🌟' },
    { src: 'images/recuerdo3.jpg', caption: 'Riéndonos sin parar 😂' },
    { src: 'images/recuerdo4.jpg', caption: 'Nuestro viaje soñado ✈️' },
    { src: 'images/recuerdo5.jpg', caption: 'Esa sorpresa que te di 🎁' },
    { src: 'images/recuerdo6.jpg', caption: 'Bailando nuestra canción 💃' },
    { src: 'images/recuerdo7.jpg', caption: 'Cocinando juntos 👩‍🍳' },
    { src: 'images/recuerdo8.jpg', caption: 'Paseos al atardecer 🌅' },
    { src: 'images/recuerdo9.jpg', caption: 'Celebrando logros juntos 🏆' },
    { src: 'images/recuerdo10.jpg', caption: 'Momentos de complicidad 🤫' },
    { src: 'images/recuerdo11.jpg', caption: 'Aventuras emocionantes 🏞️' },
    { src: 'images/recuerdo12.jpg', caption: 'Nuestro futuro juntos 💫' }
];

memoryBtn.addEventListener('click', () => {
    // Limpiar grid existente
    memoriesGrid.innerHTML = '';
    
    // Agregar fotos de recuerdos
    memoryPhotos.forEach((photo, index) => {
        const memoryItem = document.createElement('div');
        memoryItem.classList.add('memory-item');
        memoryItem.innerHTML = `
            <img src="${photo.src}" alt="${photo.caption}">
            <div class="memory-caption">${photo.caption}</div>
        `;
        
        // Agregar evento para abrir en modal
        memoryItem.addEventListener('click', () => {
            openModal(photo.src, photo.caption);
        });
        
        memoriesGrid.appendChild(memoryItem);
    });
    
    memoryAlbum.classList.remove('hidden');
});

closeAlbum.addEventListener('click', () => {
    memoryAlbum.classList.add('hidden');
});

// Agregar evento de clic a las fotos de la galería principal
document.querySelectorAll('.photo-item').forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.getAttribute('data-src');
        const caption = item.querySelector('.photo-overlay').textContent;
        openModal(imgSrc, caption);
    });
});

// Contador para próximo cumpleaños
function updateCountdown() {
    const now = new Date();
    const nextBirthday = new Date(now.getFullYear() + 1, 7, 15); // 15 de agosto del próximo año
    
    const diff = nextBirthday - now;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

// Actualizar contador cada segundo
setInterval(updateCountdown, 1000);
updateCountdown();

// Efectos iniciales al cargar la página
window.addEventListener('load', () => {
    // Crear algunos corazones al inicio
    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 300);
    }
    
    // Reproducir música automáticamente (con interacción del usuario)
    document.body.addEventListener('click', function initAudio() {
        audio.play();
        document.body.removeEventListener('click', initAudio);
    }, { once: true });
});