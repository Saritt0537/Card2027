// ==========================================
// EDIT YOUR NEW YEAR LETTER HERE
// เขียนข้อความจดหมายของคุณตรงนี้
// ==========================================
const letterContent = {
  title: "Happy New Year 2027",
  greeting: "Dear Someone Special,",
  message: `สวัสดีปีใหม่ 2027! 🎉 นะครับ ผมดล หวังว่าคนที่จับของขวัญของผมได้จะได้ใช้ของขวัญของผมบ้างนะครับ 555555
ของขวัญผมอาจจะไม่ได้หรูหราอะไรเพราะผมคิดไม่ออกแต่อยากให้เป็นของขวัญที่อาจจะพอใช้ได้บ้างนะครับและผมก็เลยคิดว่าไม่พอเลยเขียนเว็บนี้ขึ้นมาเพื่ออวยพรวันปีใหม่ให้กับคนที่จับของขวัญของผมได้ครับ
ก็ขอให้มีความสุขมาก ๆ สุขภาพแข็งแรง และสมหวังในทุกสิ่งที่ตั้งใจไว้ครับ ในปีต่อไป 2027 ขอให้มีแต่สิ่งดีๆเข้ามาในชีวิตเจอแต่สิ่งดีๆ ไม่เจอเรื่องแย่ๆ 
ไม่เจ็บไข้ได้ป่วย ขอให้มีเงินเข้ามาเยอะๆ เที่ยวเยอะๆ ขอให้ปีใหม่ 2027 เป็นปีที่ดีนะครับผม

Wish you all the best in the next year na kub!`,
  signature: "By Saritpon",
};

const stage = document.querySelector("#envelopeStage");
const scene = document.querySelector(".letter-scene");
const toggleButton = document.querySelector("#toggleLetter");
const buttonLabel = toggleButton.querySelector(".button-label");
const buttonHint = document.querySelector("#buttonHint");
const paper = document.querySelector("#letterPaper");

document.querySelector("#letterTitle").textContent = letterContent.title;
document.querySelector("#letterGreeting").textContent = letterContent.greeting;
document.querySelector("#letterMessage").textContent = letterContent.message.trim();
document.querySelector("#letterClosing").textContent = letterContent.closing;
document.querySelector("#letterSignature").textContent = letterContent.signature;

const sparkleField = document.querySelector(".sparkle-field");
const sparkleSymbols = ["✦", "✧", "·", "✳"];

for (let index = 0; index < 30; index += 1) {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  sparkle.textContent = sparkleSymbols[index % sparkleSymbols.length];
  sparkle.style.left = `${6 + Math.random() * 88}%`;
  sparkle.style.top = `${8 + Math.random() * 80}%`;
  sparkle.style.setProperty("--duration", `${2.7 + Math.random() * 2.5}s`);
  sparkle.style.setProperty("--delay", `${Math.random() * 4}s`);
  sparkle.style.fontSize = `${8 + Math.random() * 12}px`;
  sparkleField.append(sparkle);
}

function createOpeningParticles() {
  const symbols = ["♥", "✦", "✧", "✳", "·", "♥", "✦", "✧", "♥", "✳", "✦", "·"];

  symbols.forEach((symbol, index) => {
    const particle = document.createElement("span");
    particle.className = `particle${symbol === "♥" ? " is-heart" : ""}`;
    particle.textContent = symbol;
    particle.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    particle.style.setProperty("--rotation", `${Math.round(Math.random() * 100 - 50)}deg`);
    particle.style.setProperty("--size", `${12 + Math.random() * 10}px`);
    particle.style.animationDelay = `${index * 35}ms`;
    stage.append(particle);
    particle.addEventListener("animationend", () => particle.remove(), { once: true });
  });
}

toggleButton.addEventListener("click", () => {
  const isOpening = !stage.classList.contains("is-open");
  stage.classList.toggle("is-open", isOpening);
  scene.classList.toggle("is-open", isOpening);
  toggleButton.setAttribute("aria-expanded", String(isOpening));
  paper.setAttribute("aria-hidden", String(!isOpening));
  buttonLabel.textContent = isOpening ? "CLOSE LETTER" : "OPEN LETTER";
  buttonHint.textContent = isOpening
    ? "Your letter will be here whenever you need it"
    : "A little surprise is waiting inside";

  if (isOpening) {
    createOpeningParticles();
  } else {
    paper.scrollTop = 0;
  }
});
