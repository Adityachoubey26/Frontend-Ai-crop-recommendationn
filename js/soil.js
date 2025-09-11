// 🔹 Questions
const questions = [
  "Q1: Aapke khet ki mitti ka rang kaisa hai? (Kaali / Laal / Peeli / Baluwa / Bhuri)",
  "Q2: Mitti chipakti hai ya asaani se bikhar jaati hai?",
  "Q3: Baarish ke baad paani rukta hai ya turant nikal jaata hai?",
  "Q4: Jab khadda khodte ho, mitti geeli hoti hai ya sukhhi?",
  "Q5: Paani dene ke baad mitti kitni der me sukh jaati hai?",
  "Q6: Sabse acchi fasal aapke khet me kaunsi ugti hai?",
  "Q7: Pichle 2–3 saal me kaunsi fasal ugayi gayi hai?",
  "Q8: Fasal ugte waqt sabse badi dikkat kya aati hai? (paani rukna, paani ki kami, bimari, etc.)"
];

let currentQuestion = 0;
const answers = [];

function showQuestion() {
  document.getElementById("question-text").textContent = questions[currentQuestion];
  document.getElementById("answer").value = answers[currentQuestion] || "";
}

function nextQuestion() {
  answers[currentQuestion] = document.getElementById("answer").value;
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResult();
  }
}

function previousQuestion() {
  answers[currentQuestion] = document.getElementById("answer").value;
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
}

function showResult() {
  document.getElementById("question-container").style.display = "none";
  document.getElementById("result").style.display = "block";

  let soilType = "Loamy";
  if (answers[0]?.toLowerCase().includes("kaali")) soilType = "Clayey";
  if (answers[0]?.toLowerCase().includes("baluwa")) soilType = "Sandy";

  document.getElementById("result-text").innerHTML = `
    ✅ Analysis based on your answers:<br><br>
    🌱 Soil Type: <b>${soilType}</b><br>
    💧 Water Holding: Medium<br>
    ⚡ Fertility & pH: Balanced (Suggest soil test for accuracy)<br>
    🧪 Suggestion: Use organic fertilizers + crop rotation<br>
    📍 Nearby Soil Lab: <a href="https://www.google.com/maps/search/soil+testing+lab+near+me" target="_blank">Find on Google Maps</a><br>
  `;
}

// 🔹 Particles
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  const particleCount = 40;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = Math.random() * 4 + 2 + 'px';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particlesContainer.appendChild(particle);
  }
}

// 🔹 Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(0, 0, 0, 0.95)';
  } else {
    header.style.background = 'rgba(0, 0, 0, 0.8)';
  }
});

// 🔹 Init
document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  showQuestion();
});