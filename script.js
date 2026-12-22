"use strict";

const CONFIG = {
  her: "Fabiola",
  finalQuestion: "will you be mine today, tomorrow, and every ridiculous day after?",
  from: "Yours, always",
  letterGreeting: "My dearest Fabiola,",
  letter: [
    "I’m not very good at saying big things out loud, so I built you this instead: a little corner of the internet that only exists because of you.",
    "You have this way of turning ordinary days into my favorite memories. The late-night talks, the songs you send me at 1 a.m., the way you laugh at your own jokes before you even finish them. I notice all of it. I keep all of it.",
    "You make me softer and braver at the same time. You call me out when I need it, you cheer for the smallest wins, and somehow you always know when something is wrong before I say a word.",
    "If I had to choose again, in a hundred different lifetimes, on a hundred different ordinary Tuesdays, I’d still choose you. And I’d still be the one who falls first.",
    "I know I don’t always get it right. Sometimes I go quiet when I should talk, or make a joke when I should just hold your hand. But please never mistake that for loving you less. I’m still learning how to love you as well as you deserve, and it’s my favorite thing I’ve ever had to learn.",
    "And on the days you’re tired, or doubting yourself, or convinced you’re too much, come back and read this part again: you are not too much. You never were. I’m so proud of you, and I’m on your side, even when you’re wrong about where we should eat.",
    "Thank you for being my favorite person, my safest place, and my favorite kind of chaos. I don’t need perfect. I just need you.",
    "I love you. Loudly, quietly, and every way in between."
  ],
  reasons: [
    {
      title: "Your laugh",
      text: "It starts quiet, then takes over your whole face. And somehow the entire room gets brighter."
    },
    {
      title: "The way you care",
      text: "You love people like it’s the most natural thing in the world. I’ve never seen anything like it."
    },
    {
      title: "Our 2 a.m. talks",
      text: "Half nonsense, half everything. You’ve asked me to take better care of these, and I hear you. So here’s my promise: no phone, no half-listening. Just us."
    },
    {
      title: "Your little rants",
      text: "You get so passionate about the smallest things. I could listen to you for hours. (And I have.)"
    },
    {
      title: "The way you look at me",
      text: "Like I’m worth looking at twice. You have no idea what that does to me."
    },
    {
      title: "Your heart",
      text: "Soft in a world that isn’t. Brave when it doesn’t have to be. It’s my favorite thing about you."
    },
    {
      title: "Your name on my phone",
      text: "One notification from you and I’m smiling at a screen like a fool. People have noticed. I’ve stopped denying it."
    },
    {
      title: "How you feel like home",
      text: "It was never about the place. Anywhere gets easier to breathe in the second you’re next to me."
    },
    {
      title: "You, winning arguments",
      text: "You’re right most of the time. I’m putting it in writing once, so enjoy it. This card will be denied in court."
    },
    {
      title: "Who I am with you",
      text: "You never asked me to be someone else. You just made me want to be better, and then stayed while I tried."
    },
    {
      title: "and 3,741 more",
      text: "I ran out of space, not reasons."
    }
  ],
  notes: [
    {
      label: "you miss me",
      text: "Close your eyes for a second. I’m probably thinking about you too, and pretending to be busy while I do it. Call me. Don’t check the time first. There is no hour when I’d rather not hear your voice."
    },
    {
      label: "you had a bad day",
      text: "Put everything down for a minute. You don’t have to be strong here, and you don’t have to explain it well. Tell me all of it, or tell me nothing and let me sit with you. Today was heavy. You don’t have to carry it alone."
    },
    {
      label: "you’re mad at me",
      text: "Okay. You might be right. (You’re probably right.) I would rather have a hard conversation with you than an easy one with anyone else. Tell me what hurt, and I’ll listen before I defend myself. I’m not going anywhere."
    },
    {
      label: "you can’t sleep",
      text: "Breathe in slowly. Now let it out. Whatever your mind is replaying can wait until morning. Imagine my arm around you and my terrible attempt at a lullaby. You are safe, you are loved, and you are still stealing the blanket."
    },
    {
      label: "you need a smile",
      text: "Official report: Fabiola is still the prettiest person in every room, including rooms she has not entered yet. Side effects of looking at her include forgetting my own sentence halfway through and… sorry, what was I saying?"
    }
  ],
  coupons: [
    "one forehead kiss",
    "one uninterrupted rant",
    "one lazy Sunday together",
    "one “you were right,” no sighing",
    "one 2 a.m. talk, phone face down",
    "infinite hugs, no expiry"
  ],
  memories: [
    {
      src: "photos/studio.jpg",
      alt: "A close studio portrait of the two of us, foreheads almost touching.",
      caption: "the way you look at me, caught on camera"
    },
    {
      src: "photos/valley-hug.jpg",
      alt: "Holding each other on a hill above a green valley.",
      caption: "you, the whole valley, and me holding on"
    },
    {
      src: "photos/swing.jpg",
      alt: "Kissing on a wooden swing wrapped in plaid blankets.",
      caption: "the kiss that made the swing unnecessary"
    },
    {
      src: "photos/cow.jpg",
      alt: "Standing together behind a long-horned cow in a green field.",
      caption: "the cow had no idea how cute we were"
    },
    {
      src: "photos/flowers.jpg",
      alt: "You holding two big bouquets while I smile beside you.",
      caption: "the day I finally got the flowers right"
    },
    {
      src: "photos/goofy.jpg",
      alt: "A close selfie of us wearing sunglasses and goofy expressions.",
      caption: "us, taking ourselves very seriously"
    },
    {
      src: "photos/wine.jpg",
      alt: "Our hands holding over two glasses at a rooftop table at night.",
      caption: "the nights that felt like a secret"
    }
  ],
  foreverPhotos: [
    {
      src: "photos/valley-stand.jpg",
      alt: "Standing together on a hill with the valley behind us."
    },
    {
      src: "photos/night-out.jpg",
      alt: "Sitting together outside at night, you throwing a peace sign."
    },
    {
      src: "photos/horse.jpg",
      alt: "Kissing over a brown horse in a green field."
    }
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sceneIds = ["cover", "ready", "loading", "letter", "memories", "reasons", "notes", "final", "forever"];
let activeScene = "cover";

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));

const longDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric"
}).format(new Date());

$("#coverName").textContent = CONFIG.her;
document.title = `For ${CONFIG.her} ♡`;
$(".forever-title").textContent = `${CONFIG.her} said yes.`;
$("#forever").setAttribute("aria-label", `${CONFIG.her} said yes`);
$("#letterDate").textContent = `written on ${longDate}`;
$("#letterSign").textContent = `${CONFIG.from} ♥`;
$("#foreverSign").textContent = `${CONFIG.from} ♥`;
$("#foreverDate").textContent = `sealed on ${longDate}`;
$("#finalQ").innerHTML = `<span class="script-accent">${escapeHtml(CONFIG.her)}</span>, ${escapeHtml(CONFIG.finalQuestion)}`;

const ticketsWrap = $("#tickets");
CONFIG.coupons.forEach((coupon) => {
  const ticket = document.createElement("div");
  ticket.className = "ticket";
  const heart = document.createElement("span");
  heart.className = "ticket-heart";
  heart.setAttribute("aria-hidden", "true");
  heart.textContent = "♥";
  const label = document.createElement("span");
  label.textContent = coupon;
  ticket.append(heart, label);
  ticketsWrap.appendChild(ticket);
});

const memoryWall = $("#memoryWall");
CONFIG.memories.forEach((memory, index) => {
  const frame = document.createElement("figure");
  frame.className = "memory-photo";
  frame.style.setProperty("--i", index);
  const image = document.createElement("img");
  image.src = memory.src;
  image.alt = memory.alt;
  image.loading = index === 0 ? "eager" : "lazy";
  image.decoding = "async";
  const caption = document.createElement("figcaption");
  caption.textContent = memory.caption;
  frame.append(image, caption);
  memoryWall.appendChild(frame);
});

const foreverStrip = $("#foreverStrip");
CONFIG.foreverPhotos.forEach((photo) => {
  const frame = document.createElement("figure");
  const image = document.createElement("img");
  image.src = photo.src;
  image.alt = photo.alt;
  image.loading = "lazy";
  image.decoding = "async";
  frame.appendChild(image);
  foreverStrip.appendChild(frame);
});

const letterBody = $("#letterBody");
const letterParas = CONFIG.letter.map((text) => {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  letterBody.appendChild(paragraph);
  return paragraph;
});

const cardsTrack = $("#cardsTrack");
const reasonDots = $("#reasonDots");
const reasonDotsList = [];
CONFIG.reasons.forEach((reason, index) => {
  const slide = document.createElement("div");
  slide.className = "reason-slide";
  const card = document.createElement("article");
  card.className = "reason-card";

  const number = document.createElement("span");
  number.className = "reason-index";
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.className = "reason-title";
  title.textContent = reason.title;

  const text = document.createElement("p");
  text.className = "reason-text";
  text.textContent = reason.text;

  const heart = document.createElement("span");
  heart.className = "reason-heart";
  heart.setAttribute("aria-hidden", "true");
  heart.textContent = "♥";

  card.append(number, title, text, heart);
  slide.appendChild(card);
  cardsTrack.appendChild(slide);

  const dot = document.createElement("button");
  dot.className = "dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Go to reason ${index + 1}`);
  dot.addEventListener("click", () => goToReason(index));
  reasonDots.appendChild(dot);
  reasonDotsList.push(dot);
});

const notePicks = $("#notePicks");
const noteStage = $("#noteStage");
const noteButtons = CONFIG.notes.map((note, index) => {
  const button = document.createElement("button");
  button.className = "note-pick";
  button.type = "button";
  button.setAttribute("aria-pressed", "false");
  const seal = document.createElement("span");
  seal.className = "note-seal";
  seal.setAttribute("aria-hidden", "true");
  seal.textContent = "♥";
  const label = document.createElement("span");
  label.textContent = note.label;
  button.append(seal, label);
  button.addEventListener("click", () => openNote(index));
  notePicks.appendChild(button);
  return button;
});

function openNote(index) {
  const note = CONFIG.notes[index];
  noteButtons.forEach((button, buttonIndex) => {
    button.setAttribute("aria-pressed", String(buttonIndex === index));
  });
  noteButtons[index].classList.add("is-read");

  const paper = document.createElement("article");
  paper.className = "note-paper";
  const title = document.createElement("h3");
  title.className = "note-title";
  title.textContent = `Open when ${note.label}`;
  const text = document.createElement("p");
  text.className = "note-text";
  text.textContent = note.text;
  const sign = document.createElement("p");
  sign.className = "note-sign";
  sign.textContent = `${CONFIG.from} ♥`;
  paper.append(title, text, sign);
  noteStage.replaceChildren(paper);
  noteStage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  chime([783.99, 1046.5]);
}

const sceneDotsWrap = $("#sceneDots");
const sceneDots = sceneIds.map(() => {
  const dot = document.createElement("span");
  dot.className = "scene-dot";
  sceneDotsWrap.appendChild(dot);
  return dot;
});

function updateSceneDots() {
  const index = sceneIds.indexOf(activeScene);
  sceneDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("on", dotIndex === index);
  });
  sceneDotsWrap.classList.toggle("is-hidden", activeScene === "letter" || activeScene === "forever");
}

let reasonIndex = 0;

function goToReason(index) {
  const total = CONFIG.reasons.length;
  reasonIndex = ((index % total) + total) % total;
  cardsTrack.style.transform = `translateX(-${reasonIndex * 100}%)`;
  reasonDotsList.forEach((dot, dotIndex) => {
    dot.classList.toggle("on", dotIndex === reasonIndex);
  });
}

goToReason(0);
updateSceneDots();

function showScene(id) {
  if (id === activeScene) {
    return;
  }
  const previous = document.getElementById(activeScene);
  if (previous) {
    previous.classList.remove("is-active");
  }
  activeScene = id;
  const next = document.getElementById(id);
  next.classList.add("is-active");
  next.scrollTop = 0;
  updateSceneDots();

  if (id === "loading") {
    startLoading();
  }
  if (id === "letter") {
    enterLetter();
  }
  if (id === "forever") {
    celebrate();
  }
}

$("#openBtn").addEventListener("click", () => {
  const cover = $("#cover");
  if (cover.classList.contains("opening")) {
    return;
  }
  cover.classList.add("opening");
  chime([783.99, 1046.5]);
  window.setTimeout(() => showScene("ready"), reduceMotion ? 180 : 980);
});

$("#readyYes").addEventListener("click", () => showScene("loading"));

let loadingToken = 0;
let loadingFinish = null;

function startLoading() {
  const token = ++loadingToken;
  const fill = $("#progressFill");
  const percent = $("#loadPct");
  const status = $("#loadStatus");
  const bar = $(".progress");

  fill.style.width = "0%";
  percent.textContent = "0%";
  status.textContent = "Warming up my heart…";
  bar.setAttribute("aria-valuenow", "0");

  const duration = 4800;
  const startedAt = performance.now();
  const stages = [
    [0, "Warming up my heart…"],
    [10, "Gathering 3,742 reasons…"],
    [24, "Overthinking the fonts…"],
    [38, "Deleting the word “no” from the dictionary…"],
    [52, "Adding extra blush…"],
    [66, "Asking my heart for permission…"],
    [78, "Wrapping it in a bow…"],
    [88, "Almost there, I promise…"],
    [95, "This is awkward. One more second…"]
  ];
  let finished = false;

  loadingFinish = () => {
    if (finished || token !== loadingToken) {
      return;
    }
    finished = true;
    fill.style.width = "100%";
    percent.textContent = "100%";
    bar.setAttribute("aria-valuenow", "100");
    status.textContent = "Done. Deep breath.";
    window.setTimeout(() => {
      if (token === loadingToken) {
        showScene("letter");
      }
    }, 900);
  };

  const tick = (now) => {
    if (token !== loadingToken || finished) {
      return;
    }
    const progress = Math.min((now - startedAt) / duration, 1);
    const value = Math.min(99, Math.round(progress * 100));
    fill.style.width = `${value}%`;
    percent.textContent = `${value}%`;
    bar.setAttribute("aria-valuenow", String(value));
    let label = stages[0][1];
    for (const [threshold, text] of stages) {
      if (value >= threshold) {
        label = text;
      }
    }
    status.textContent = label;
    if (progress >= 1) {
      loadingFinish();
      return;
    }
    window.requestAnimationFrame(tick);
  };

  window.requestAnimationFrame(tick);
}

$("#loading").addEventListener("click", () => {
  if (activeScene === "loading" && loadingFinish) {
    loadingFinish();
  }
});

let letterStarted = false;

function setupTypewriter() {
  const typed = $("#typed");
  const caret = $("#letterCaret");
  const signature = $("#letterSign");
  const nextButton = $("#letterNext");
  const text = CONFIG.letterGreeting;

  const revealAll = () => {
    typed.textContent = text;
    caret.classList.add("done");
    letterParas.forEach((paragraph) => paragraph.classList.add("is-visible"));
    signature.classList.add("is-visible");
    nextButton.classList.add("ready");
  };

  if (reduceMotion) {
    revealAll();
    return;
  }

  let position = 0;
  const typeNext = () => {
    if (position < text.length) {
      typed.textContent += text[position];
      position += 1;
      window.setTimeout(typeNext, 34 + Math.random() * 42);
      return;
    }
    window.setTimeout(() => caret.classList.add("done"), 700);
    letterParas.forEach((paragraph, index) => {
      window.setTimeout(() => paragraph.classList.add("is-visible"), 240 + index * 470);
    });
    const afterParagraphs = 240 + letterParas.length * 470;
    window.setTimeout(() => signature.classList.add("is-visible"), afterParagraphs + 160);
    window.setTimeout(() => nextButton.classList.add("ready"), afterParagraphs + 620);
  };

  typeNext();
}

function enterLetter() {
  if (letterStarted) {
    const typed = $("#typed");
    typed.textContent = CONFIG.letterGreeting;
    $("#letterCaret").classList.add("done");
    letterParas.forEach((paragraph) => paragraph.classList.add("is-visible"));
    $("#letterSign").classList.add("is-visible");
    $("#letterNext").classList.add("ready");
    return;
  }
  letterStarted = true;
  setupTypewriter();
}

$("#letterNext").addEventListener("click", () => showScene("memories"));
$("#memoriesNext").addEventListener("click", () => showScene("reasons"));

$("#prevReason").addEventListener("click", () => goToReason(reasonIndex - 1));
$("#nextReason").addEventListener("click", () => goToReason(reasonIndex + 1));

const cardsViewport = $("#cardsViewport");
let swipeStart = null;

cardsViewport.addEventListener("pointerdown", (event) => {
  swipeStart = event.clientX;
});

cardsViewport.addEventListener("pointerup", (event) => {
  if (swipeStart === null) {
    return;
  }
  const distance = event.clientX - swipeStart;
  swipeStart = null;
  if (Math.abs(distance) > 44) {
    goToReason(reasonIndex + (distance < 0 ? 1 : -1));
  }
});

cardsViewport.addEventListener("pointercancel", () => {
  swipeStart = null;
});

$("#reasonsNext").addEventListener("click", () => showScene("notes"));
$("#notesNext").addEventListener("click", () => showScene("final"));

$("#finalYes").addEventListener("click", () => showScene("forever"));
$("#readAgain").addEventListener("click", () => showScene("letter"));
$("#replay").addEventListener("click", () => window.location.reload());

function setupDodge(button, noteElement, options) {
  const { labels, notes, finalNote, yesButton } = options;
  let count = 0;
  let lastAction = 0;
  let vanished = false;

  const vanish = () => {
    if (vanished) {
      return;
    }
    vanished = true;
    button.classList.add("poof");
    button.disabled = true;
    noteElement.textContent = finalNote;
    if (yesButton) {
      yesButton.style.transform = "scale(1.05)";
    }
    window.setTimeout(() => {
      button.style.visibility = "hidden";
    }, 380);
  };

  const taunt = (event) => {
    if (vanished) {
      return;
    }
    const now = performance.now();
    if (now - lastAction < 240) {
      return;
    }
    lastAction = now;
    if (count < labels.length) {
      button.textContent = labels[count];
      if (notes[count]) {
        noteElement.textContent = notes[count];
      }
      count += 1;
      const amplitude = Math.min(64, window.innerWidth * 0.12);
      const offsetX = (Math.random() * 2 - 1) * amplitude;
      const offsetY = (Math.random() * 2 - 1) * 26;
      const scale = Math.max(0.55, 1 - count * 0.08);
      button.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
      if (yesButton) {
        yesButton.style.transform = `scale(${Math.min(1.22, 1 + count * 0.04)})`;
      }
      if (count >= labels.length) {
        window.setTimeout(vanish, 720);
      }
    }
    if (event.type === "click") {
      event.preventDefault();
    }
  };

  button.addEventListener("pointerenter", taunt);
  button.addEventListener("click", taunt);
}

setupDodge($("#readyNo"), $("#readyMicro"), {
  labels: ["Hmm?", "Are you sure?", "Think again 🥺", "Nice try", "You can’t catch me"],
  notes: [
    "bold choice. it won’t work.",
    "the button is getting nervous.",
    "it’s shrinking, not changing its mind.",
    "this is just embarrassing now.",
    "the universe has removed the “no” option."
  ],
  finalNote: "there was never a “no” option. ♥",
  yesButton: $("#readyYes")
});

setupDodge($("#finalNo"), $("#finalMicro"), {
  labels: ["No?", "Are you positive?", "Wrong button", "Hmm. Try again.", "You really tried."],
  notes: [
    "wrong answer.",
    "the button disagrees with you.",
    "that one’s broken too.",
    "we both know how this ends.",
    "the “no” button has left the chat."
  ],
  finalNote: "the “no” button has left the chat. ♥",
  yesButton: $("#finalYes")
});

let audioContext = null;
let masterGain = null;
let musicOn = false;
let musicTimer = null;
let melodyIndex = 0;
const melody = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880, 698.46,
  523.25, 659.25, 783.99, 1046.5,
  987.77, 783.99, 659.25, 587.33
];

function ensureAudio() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return null;
    }
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(audioContext.destination);
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  return audioContext;
}

function bell(frequency, when, duration = 1.8, volume = 0.12) {
  if (!audioContext || !masterGain) {
    return;
  }
  const start = when ?? audioContext.currentTime;
  const gain = audioContext.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  const fundamental = audioContext.createOscillator();
  fundamental.type = "sine";
  fundamental.frequency.value = frequency;

  const overtone = audioContext.createOscillator();
  overtone.type = "triangle";
  overtone.frequency.value = frequency * 2;
  const overtoneGain = audioContext.createGain();
  overtoneGain.gain.value = 0.14;

  fundamental.connect(gain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(masterGain);

  fundamental.start(start);
  overtone.start(start);
  fundamental.stop(start + duration + 0.05);
  overtone.stop(start + duration + 0.05);
}

function playMusicStep() {
  if (!musicOn || !audioContext) {
    return;
  }
  const now = audioContext.currentTime;
  const note = melody[melodyIndex % melody.length];
  bell(note, now, 1.9, 0.11);
  if (melodyIndex % 8 === 0) {
    bell(note / 2, now, 2.8, 0.05);
  }
  melodyIndex += 1;
}

function startMusic() {
  if (!ensureAudio() || musicOn) {
    return;
  }
  musicOn = true;
  melodyIndex = 0;
  const now = audioContext.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
  masterGain.gain.exponentialRampToValueAtTime(0.16, now + 0.8);
  playMusicStep();
  musicTimer = window.setInterval(playMusicStep, 500);
  updateMusicButton();
}

function stopMusic() {
  musicOn = false;
  if (musicTimer) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
  if (audioContext && masterGain) {
    const now = audioContext.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
  }
  updateMusicButton();
}

function updateMusicButton() {
  const button = $("#musicBtn");
  button.classList.toggle("on", musicOn);
  button.setAttribute("aria-pressed", String(musicOn));
  $(".music-label", button).textContent = musicOn ? "music on" : "music off";
}

function chime(notes) {
  if (!musicOn || !audioContext) {
    return;
  }
  const now = audioContext.currentTime;
  notes.forEach((note, index) => {
    bell(note, now + index * 0.13, 1.7, 0.12);
  });
}

$("#musicBtn").addEventListener("click", () => {
  if (musicOn) {
    stopMusic();
  } else {
    startMusic();
  }
});

function fitCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const context = canvas.getContext("2d");
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { context, width, height };
}

function makeDotSprite(rgb) {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(48, 48, 0, 48, 48, 46);
  gradient.addColorStop(0, `rgba(${rgb},0.95)`);
  gradient.addColorStop(0.4, `rgba(${rgb},0.42)`);
  gradient.addColorStop(1, `rgba(${rgb},0)`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 96, 96);
  return canvas;
}

function heartPath(context, size) {
  context.beginPath();
  context.moveTo(0, -0.28 * size);
  context.bezierCurveTo(-0.12 * size, -0.54 * size, -0.54 * size, -0.4 * size, -0.5 * size, -0.06 * size);
  context.bezierCurveTo(-0.47 * size, 0.27 * size, -0.12 * size, 0.48 * size, 0, 0.68 * size);
  context.bezierCurveTo(0.12 * size, 0.48 * size, 0.47 * size, 0.27 * size, 0.5 * size, -0.06 * size);
  context.bezierCurveTo(0.54 * size, -0.4 * size, 0.12 * size, -0.54 * size, 0, -0.28 * size);
  context.closePath();
}

function makeHeartSprite(color) {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  context.translate(48, 48);
  context.fillStyle = color;
  context.shadowColor = color;
  context.shadowBlur = 12;
  heartPath(context, 38);
  context.fill();
  return canvas;
}

const dotSprites = [
  makeDotSprite("255,143,171"),
  makeDotSprite("246,201,144"),
  makeDotSprite("255,222,230")
];
const heartSprite = makeHeartSprite("#ff9db4");
let ambientRaf = 0;
let resizeTimer = 0;

function startAmbient() {
  const canvas = $("#ambient");
  const { context, width, height } = fitCanvas(canvas);
  window.cancelAnimationFrame(ambientRaf);

  const particleCount = Math.max(24, Math.min(46, Math.round(width / 34)));
  const stars = [];
  for (let index = 0; index < particleCount; index += 1) {
    const isHeart = Math.random() < 0.18;
    stars.push({
      type: isHeart ? "heart" : "dot",
      sprite: dotSprites[Math.floor(Math.random() * dotSprites.length)],
      x: Math.random() * width,
      y: Math.random() * height,
      size: isHeart ? 10 + Math.random() * 14 : 6 + Math.random() * 34,
      speed: isHeart ? 5 + Math.random() * 8 : 3 + Math.random() * 9,
      sway: 0.08 + Math.random() * 0.3,
      drift: 8 + Math.random() * 22,
      phase: Math.random() * Math.PI * 2,
      alpha: isHeart ? 0.06 + Math.random() * 0.09 : 0.06 + Math.random() * 0.16,
      twinkle: 0.5 + Math.random() * 1.4
    });
  }

  const draw = (now) => {
    const time = now / 1000;
    context.clearRect(0, 0, width, height);
    const span = height + 240;
    for (const star of stars) {
      let y = (star.y - time * star.speed) % span;
      if (y < 0) {
        y += span;
      }
      y -= 120;
      const x = star.x + Math.sin(time * star.sway + star.phase) * star.drift;
      let alpha = star.alpha;
      if (star.type === "dot") {
        alpha *= 0.72 + 0.28 * Math.sin(time * star.twinkle + star.phase);
      }
      context.globalAlpha = Math.max(0, alpha);
      if (star.type === "heart") {
        context.save();
        context.translate(x, y);
        context.rotate(Math.sin(time * 0.3 + star.phase) * 0.26);
        context.drawImage(heartSprite, -star.size / 2, -star.size / 2, star.size, star.size);
        context.restore();
      } else {
        context.drawImage(star.sprite, x - star.size / 2, y - star.size / 2, star.size, star.size);
      }
    }
    context.globalAlpha = 1;
    ambientRaf = window.requestAnimationFrame(draw);
  };

  if (reduceMotion) {
    const time = 0;
    context.clearRect(0, 0, width, height);
    for (const star of stars) {
      let y = (star.y - time * star.speed) % (height + 240);
      if (y < 0) {
        y += height + 240;
      }
      y -= 120;
      const x = star.x + Math.sin(time * star.sway + star.phase) * star.drift;
      context.globalAlpha = Math.max(0, star.alpha);
      if (star.type === "heart") {
        context.drawImage(heartSprite, x - star.size / 2, y - star.size / 2, star.size, star.size);
      } else {
        context.drawImage(star.sprite, x - star.size / 2, y - star.size / 2, star.size, star.size);
      }
    }
    context.globalAlpha = 1;
    return;
  }

  ambientRaf = window.requestAnimationFrame(draw);
}

window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(startAmbient, 180);
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    window.cancelAnimationFrame(ambientRaf);
  } else if (!reduceMotion) {
    startAmbient();
  }
});

let celebrated = false;
let confettiRaf = 0;

function spawnConfetti() {
  if (reduceMotion) {
    return;
  }
  window.cancelAnimationFrame(confettiRaf);
  const canvas = $("#celebrate");
  const { context, width, height } = fitCanvas(canvas);
  const colors = ["#ff8fab", "#ffc2d1", "#f6c990", "#ffe3ea", "#e56a8e", "#fff4ef"];
  const particles = [];

  for (let index = 0; index < 80; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 150 + Math.random() * 520;
    particles.push({
      x: width / 2 + (Math.random() - 0.5) * 80,
      y: height * 0.46,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 230,
      size: 6 + Math.random() * 10,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 9,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() < 0.78 ? "heart" : "dot",
      delay: 0,
      life: 0,
      maxLife: 3.3 + Math.random() * 1.6,
      gravity: 560,
      drag: 0.995
    });
  }

  for (let index = 0; index < 70; index += 1) {
    particles.push({
      x: Math.random() * width,
      y: -30 - Math.random() * height * 0.5,
      vx: (Math.random() - 0.5) * 70,
      vy: 80 + Math.random() * 170,
      size: 5 + Math.random() * 9,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() < 0.7 ? "heart" : "dot",
      delay: Math.random() * 1.4,
      life: 0,
      maxLife: 4.4 + Math.random() * 1.6,
      gravity: 70,
      drag: 0.999
    });
  }

  const startedAt = performance.now();
  let lastFrame = startedAt;

  const frame = (now) => {
    const delta = Math.min((now - lastFrame) / 1000, 0.033);
    lastFrame = now;
    context.clearRect(0, 0, width, height);
    let living = false;

    for (const particle of particles) {
      if (particle.delay > 0) {
        particle.delay -= delta;
        living = true;
        continue;
      }
      if (particle.life >= particle.maxLife) {
        continue;
      }
      particle.life += delta;
      if (particle.life >= particle.maxLife) {
        continue;
      }
      particle.vy += particle.gravity * delta;
      particle.vx *= Math.pow(particle.drag, delta * 60);
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.rotation += particle.spin * delta;
      if (particle.x < -80 || particle.x > width + 80 || particle.y > height + 140) {
        continue;
      }
      const fadeIn = Math.min(1, particle.life / 0.18);
      const fadeOut = Math.min(1, (particle.maxLife - particle.life) / 0.8);
      context.globalAlpha = Math.max(0, Math.min(fadeIn, fadeOut));
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.fillStyle = particle.color;
      if (particle.shape === "heart") {
        heartPath(context, particle.size);
        context.fill();
      } else {
        context.beginPath();
        context.arc(0, 0, particle.size * 0.32, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
      living = true;
    }

    context.globalAlpha = 1;
    if (living && now - startedAt < 8000) {
      confettiRaf = window.requestAnimationFrame(frame);
    } else {
      context.clearRect(0, 0, width, height);
    }
  };

  confettiRaf = window.requestAnimationFrame(frame);
}

function celebrate() {
  if (celebrated) {
    return;
  }
  celebrated = true;
  spawnConfetti();
  chime([1046.5, 1318.5, 1568]);
}

startAmbient();
