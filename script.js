let password = "";
let correctPass = "1506";

function press(num){
  if(password.length < 4){
    password += num;
    updateDots();
  }

  if(password.length === 4){
    if(password === correctPass){
  showScreen("menuScreen");

  const music = document.getElementById("bgMusic");
  music.volume = 0.5;
  music.play();

  startMenuHearts(); // tim bay
}
else{
      alert("Sai mật khẩu ròi vk oiiiii 😢");
      clearPass();
    }
  }
}

function clearPass(){
  password = "";
  updateDots();
}

function updateDots(){
  let dots=document.querySelectorAll(".dots span");

  dots.forEach((dot,index)=>{
    if(index < password.length){
      dot.classList.add("active-dot");
    }else{
      dot.classList.remove("active-dot");
    }
  });
}

function showScreen(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  // Nếu rời khỏi letter thì dừng typing
  if(id !== "letterScreen"){
    if(typingTimeout){
      clearTimeout(typingTimeout);
    }
    typingIndex = 0;
    const container = document.getElementById("letterContent");
    if(container) container.innerHTML = "";
  }
}
function shake(){
let card=document.querySelector(".lock-card");
card.style.animation="shake 0.3s";
card.style.boxShadow="0 0 20px red";

setTimeout(()=>{
card.style.animation="";
card.style.boxShadow="";
},300);
}
function openLetter(){
  showScreen("letterScreen");
  setTimeout(startTypingLetter, 300);
}

function openImage(){
  showScreen("imageScreen");
}

function openGift(){
    showScreen("giftScreen");
    startGiftHearts();
    createHeart();
}

function startGiftHearts(){
  setInterval(()=>{
    let heart=document.createElement("div");
    heart.innerHTML="💖";
    heart.style.position="absolute";
    heart.style.left=Math.random()*100+"%";
    heart.style.top="80%";
    heart.style.fontSize="25px";
    heart.style.animation="floatGift 4s linear";
    document.querySelector("#giftScreen").appendChild(heart);
    setTimeout(()=>heart.remove(),4000);
  },500);
}

// `./images/(${i}).jpg`
// Tráitim
const imgUrls = [];
for (let i = 1; i <= 50; i++) {
  imgUrls.push("./images/" + i + ".jpg");
}

const messages = [
  'I Love You ❤️',
  'My Love 🎁',
  'Hong iu ai ngoài emmmm 🥰',
  'Ck yêu vk nhiều lắm 💖',
  'Cảm ơn vk vì đã đến bên ck ❣️',
    'Ck sẽ luôn yêu thương và bảo vệ vk 💕',
    'Mỗi ngày bên vk đều là ngày hạnh phúc nhất của ck 🌹',
    'Ck yêu nụ cười của vk và sẽ luôn làm vk cười 😘',
    'Ck hứa sẽ luôn bên vk dù có chuyện gì xảy ra đi nữa 💑',
];

function showFallingMessage() {
  const container = document.getElementById('messageContainer');
  const count = Math.floor(Math.random() * 3) + 2;
  for (let i = 0; i < count; i++) {
    const msg = document.createElement('div');
    msg.className = 'falling-message';
    msg.textContent = messages[Math.floor(Math.random() * messages.length)];
    const left = Math.random() * 80 + 5;
    const duration = Math.random() * 3 + 3;
    const fontSize = Math.random() * 8 + 14;
    msg.style.left = `${left}%`;
    msg.style.top = `-50px`;
    msg.style.animationDuration = `${duration}s`;
    msg.style.fontSize = `${fontSize}px`;
    container.appendChild(msg);
    setTimeout(() => msg.remove(), duration * 1000 + 1000);
  }
}

const isMobile = window.innerWidth < 600;
let scale = isMobile ? 8 : 18;
const step = 0.2;
const imgSize = isMobile ? 60 : 80;
const delay = 200;
const heartPoints = [];

for (let t = 0; t < 2 * Math.PI; t += step) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  heartPoints.push({ x, y });
}

const container = document.getElementById('heartContainer');
const heartGroup = document.createElement('div');
heartGroup.style.transformStyle = 'preserve-3d';
heartGroup.style.position = 'absolute';
heartGroup.style.top = '50%';
heartGroup.style.left = '50%';
heartGroup.style.transform = 'translate(-50%, -50%)';
container.appendChild(heartGroup);

function createHeart() {
  heartPoints.forEach((point, i) => {
    setTimeout(() => {
      const img = document.createElement('img');
      img.src = imgUrls[i % imgUrls.length];
      img.className = 'photo';
      img.dataset.index = i;
      img.style.left = `calc(50% + ${point.x * scale}px - ${imgSize / 2}px)`;
      img.style.top = `calc(50% - ${point.y * scale}px - ${imgSize / 2}px)`;
      heartGroup.appendChild(img);
      setTimeout(() => img.classList.add('show'), 10);
    }, i * delay);
  });
}

const totalDelay = heartPoints.length * (delay - 100);
setTimeout(() => {
  setInterval(showFallingMessage, 3000);
}, totalDelay + 1000);

let rotateX = 0;
let rotateY = 0;
let isDragging = false;
let lastX, lastY;

container.addEventListener('mousedown', (e) => {
  isDragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
});
container.addEventListener('mouseup', () => isDragging = false);
container.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  rotateY += dx * 0.3;
  rotateX -= dy * 0.3;
});

container.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1) {
    isDragging = true;
    lastX = e.touches[0].clientX;
    lastY = e.touches[0].clientY;
  }
});
container.addEventListener('touchend', () => isDragging = false);
container.addEventListener('touchmove', (e) => {
  if (!isDragging || e.touches.length !== 1) return;
  const dx = e.touches[0].clientX - lastX;
  const dy = e.touches[0].clientY - lastY;
  lastX = e.touches[0].clientX;
  lastY = e.touches[0].clientY;
  rotateY += dx * 0.3;
  rotateX -= dy * 0.3;
});



function createStars(count = 150) {
  const starField = document.getElementById('starField');
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;
    starField.appendChild(star);
  }
}

function createShootingStar() {
  const starField = document.getElementById('starField');
  const shootingStar = document.createElement('div');
  shootingStar.className = 'shooting-star';
  shootingStar.style.top = `${Math.random() * window.innerHeight}px`;
  shootingStar.style.left = `${Math.random() * window.innerWidth / 2}px`;
  starField.appendChild(shootingStar);
  setTimeout(() => shootingStar.remove(), 1000);
}

function createStarBurst(x, y) {
  const count = 12;
  const starField = document.getElementById('starField');
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star-burst';
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 150 + 50;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    star.style.setProperty('--dx', `${dx}px`);
    star.style.setProperty('--dy', `${dy}px`);
    starField.appendChild(star);
    setTimeout(() => star.remove(), 800);
  }
}

createStars();
setInterval(() => {
  if (Math.random() < 0.6) createShootingStar();
}, 500);

document.addEventListener('click', (e) => createStarBurst(e.clientX, e.clientY));
document.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1) {
    createStarBurst(e.touches[0].clientX, e.touches[0].clientY);
  }
});
//letter
let typingTimeout = null;
let typingIndex = 0;
const fullLetter = `
Nhân ngày 8/3 thì chồng có món quà nhỏ muốn tặng vợ iu và chồng mong là vợ thích nó 💕

Anh cảm ơn em vì đã luôn yêu thương, bên cạnh và mang lại hơi ấm cho trái tim anh.

Từ ngày có em bên cạnh thì anh thấy anh được em yêu thương rất nhiều 
Thời gian em đồng hành với anh thì anh thấy mình trở nên tốt hơn mỗi ngày, anh cảm thấy anh rất may mắn khi có em ạ 💕.
Anh yêu thương em rất nhiều ❤️ và anh hứa sẽ luôn ở bên cạnh em dù có chuyện gì xảy ra đi nữa 💑.


Anh chúc em 1 ngày 8/3 thật nhiều niềm vui, mãi mãi hạnh phúc bên cạnh gia đình và anh nha 🌷.
Anh thương em 💕

Chồng iu của vợ ❤️
`;

function startTypingLetter() {
  const container = document.getElementById("letterContent");

  // Reset nội dung & trạng thái
  container.innerHTML = "";
  typingIndex = 0;

  // Nếu đang gõ dở thì dừng lại
  if (typingTimeout) {
    clearTimeout(typingTimeout);
  }

  function type() {
    if (typingIndex < fullLetter.length) {
      container.innerHTML += fullLetter.charAt(typingIndex);
      typingIndex++;
      typingTimeout = setTimeout(type, 35);
    }
  }

  type();
}

// Tim bay
function startMenuHearts(){

  const menu = document.getElementById("menuScreen");

  setInterval(()=>{

    const heart = document.createElement("div");
    heart.innerHTML = "💖";

    heart.style.position = "absolute";
    heart.style.left = Math.random()*100 + "%";
    heart.style.bottom = "-20px";

    heart.style.fontSize = (Math.random()*15 + 18) + "px";

    heart.style.pointerEvents = "none";

    heart.style.animation = "menuHeartFloat 5s linear";

    menu.appendChild(heart);

    setTimeout(()=>{
      heart.remove();
    },5000);

  },900); // tạo tim chậm lại
}
function startLockHearts(){

  const lock = document.getElementById("lockScreen");

  setInterval(()=>{

    const heart = document.createElement("div");
    heart.innerHTML = "💗";

    heart.style.position = "absolute";
    heart.style.left = Math.random()*100 + "%";
    heart.style.bottom = "-20px";

    heart.style.fontSize = (Math.random()*12 + 16) + "px";
    heart.style.pointerEvents = "none";

    heart.style.animation = "lockHeartFloat 6s linear";

    lock.appendChild(heart);

    setTimeout(()=>{
      heart.remove();
    },6000);

  },1200); // ít tim hơn để không lag
}
startLockHearts();