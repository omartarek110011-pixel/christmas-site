const FIRST_SEEN_DATE = "2025-09-06";
const FIRST_LOVE_DATE = "2026-01-23";
const WHATSAPP_NUMBER = "201044169317";
const BONUS_SECRET_PASSCODE = "259200651998";
const BONUS_UNLOCK_STORAGE_KEY = "tasneem_bonus_unlocked_v1";

const PINNED_QA_ANSWERS = [
  {
    q: "1. ايه اكتر حاجه حصلت مش هتنسيها السنه دي؟",
    a: "الموقع دا وحاجات كتير بس دا اكبر الحاجات اللي اثرت فيا وهتفضل طول العمر مش سنه دي بس",
    date: "2026-12-29"
  },
  {
    q: "2. إيه النفسك يحصل في السنه الجديده؟",
    a: "مش بتمني غير كل خير اين كان بس مش بتمني قد اني اشوفك اسعد شخص فالحياه",
    date: "2026-12-29"
  },
  {
    q: "4. إيه أكتر ذكرى من الـ 28 مستحيل تنسيها؟",
    a: "كل الذكريات مستحيل أنساها لانها كانت اجمل لحظات عشتها كل لحظه فيهم كانت بتخليني طايره من الفرح و احنا بنشارك كل حاجه سوا وكل حاجه بعشقها معاك بس بعشق الفديو اللي انت في وكنت أنا بصورك عشان ضحكتك اللي بعشقها",
    date: "2026-12-29"
  },
  {
    q: "5. لو ليكي أمنية واحدة ليا في 2027 تبقى إيه؟",
    a: "انت أمنتيني ديما و وجع قلبي انها مستحيل تتحقق",
    date: "2026-12-29"
  }
];

const MEMORIES_DATA = [
  { file: "انا وهي واحنا بنقسم كل حاجه حتي كيس النسكافيه.jpg", type: "image", title: "كيس النسكافيه", note: "أنا وهي واحنا بنقسم كل حاجة، حتى كيس النسكافيه." },
  { file: "اول استوري بنتي نزلتهالي وكانت بنسبالي احلي حاجه في اليوم.jpg", type: "image", title: "أول ستوري نزلتيهالي", note: "أول ستوري بنتي نزلتهالي وكانت بالنسبالي أحلى حاجة في اليوم." },
  { file: "اول لعبه اجبهالها ومكنتش عايزاها بس لما جبتها كانت هتطير من الفرحه.jpg", type: "image", title: "أول لعبة جبتهالك", note: "أول لعبة أجبهالها ومكنتش عايزاها، بس لما جبتها كانت هتطير من الفرحة." },
  { file: "اول مره اجرب الموتشي كانت معاها.jpg", type: "image", title: "أول مرة نجرب الموتشي", note: "أول مرة أجرب الموتشي كانت معاها." },
  { file: "اول مره اشرب في المج الهي جيباهولي هديه علشان كان نفسي فيه.jpg", type: "image", title: "أول مرة استعمل المج", note: "أول مرة أشرب في المج اللي هي جيباهولي هدية عشان كان نفسي فيه." },
  { file: "اول مره نخرج مع بعض.mp4", type: "video", title: "أول خروجة سوا", note: "أول مرة نخرج مع بعض." },
  { file: "اول مره نروح مع بعض لوحدنا.jpg", type: "image", title: "أول مره لوحدنا", note: "أول مرة نروح مع بعض لوحدنا." },
  { file: "اول مكالمه نكمل فيها ساعه.jpg", type: "image", title: "أول مكالمة", note: "أول مكالمة نكمل فيها ساعة." },
  { file: "اول هديه بنتي جبتهالي.jpg", type: "image", title: "أول هدية منك", note: "أول هدية بنتي جبتهالي." },
  { file: "تاني استوري  بنتي نزلتهالي وكانت منغير سبب واتبسط  اوي.jpg", type: "image", title: "تاني ستوري بدون سبب", note: "تاني ستوري بنتي نزلتهالي وكانت من غير سبب واتبسطت أوي." },
  { file: "تاني مره تبعتلي صوره للهي لبساه وكنت هطير من الفرحه.jpg", type: "image", title: "حاجه فرحتني ", note: "تاني مرة تبعتلي صورة للي هي لابساه وكنت هطير من الفرحة." },
  { file: "تاني هديه اجبهالها .jpg", type: "image", title: "تاني هدية (1)", note: "تاني هدية أجبهالها." },
  { file: "تاني هديه اجبهلها.jpg", type: "image", title: "تاني هدية (2)", note: "تاني هدية أجبهالها." },
  { file: "جبتهالها علشان رمضان وهي انبهرت بيها.jpg", type: "image", title: "هديه رمضان", note: "جبتهالها عشان رمضان وهي انبهرت بيها." },
  { file: "حد ادالي 2 ج فئه نص جنيه وكان لونهم دهبي قسمتهم بنا.jpg", type: "image", title: "النص جنيه الدهبي", note: "حد ادالي 2 جنيه فئة نص جنيه وكان لونهم دهبي، قسمتهم بينا." },
  { file: "دي الكوبايا بتاعتها فضلت معايا فتره كبيره بشرب فيها بس.jpg", type: "image", title: "كوبايتك", note: "دي الكوباية بتاعتها، فضلت معايا فترة كبيرة بشرب فيها بس." },
  { file: "دي كانت لسه نزله جديده وكنت عايز اجربها فجبتلها معايا.jpg", type: "image", title: "تجربة جديدة سوا", note: "دي كانت لسه نازلة جديدة وكنت عايز أجربها فجبتلها معايا." },
  { file: "دي منغير سبب بس انا بحب اجبلها حلويات علشان هي بتحبهم.jpg", type: "image", title: "حلويات بدون سبب", note: "دي من غير سبب، بس أنا بحب أجبلها حلويات عشان هي بتحبهم." },
  { file: "شكلها عجبني وكانت شبه فانوس رمضان فجبتهالها.jpg", type: "image", title: "شوكلاته الفانوس", note: "شكلها عجبني وكانت شبه فانوس رمضان فجبتهالها." },
  { file: "شوفها في المحل وحسيت اني عايز اجبهالها متردتش ثانيه وجبتهالها.jpg", type: "image", title: "حجات بعملها بدون تردد", note: "شوفتها في المحل وحسيت إني عايز أجبهالها، مترددتش ثانية وجبتهالها." },
  { file: "كان نفسنا في سموزي .jpg", type: "image", title: "سموزي", note: "كان نفسنا في سموزي." },
  { file: "كان نفسها فيه بس مكنش راضيه تخليني اجبهولها  فجبتو منغير مقولها.jpg", type: "image", title: "مفاجأة من غير ما تعرف", note: "كان نفسها فيه بس مكنتش راضية تخليني أجبهولها، فجبته من غير ما أقولها." },
  { file: "كان نفسي اجربهم واكيد مش هجربهم من غير بنتي اكيد.jpg", type: "image", title: "مش هجربها من غيرك", note: "كان نفسي أجربهم وأكيد مش هجربهم من غير بنتي." },
  { file: "كت اشترتها وبهدلها الكلام العلي العلبه.jpg", type: "image", title: "الكلام اللي على العلبة", note: "كانت اشترتها وبهدلها الكلام اللي على العلبة." },
  { file: "كت بشتري لنفسي عصير فأكيد مش هجيب ليا لوحدي .jpg", type: "image", title: "عصير لينا إحنا الاتنين", note: "كنت بشتري لنفسي عصير، فأكيد مش هجيب ليا لوحدي." },
  { file: "كنا بنعمل كل حاجه مع بعض دايما.jpg", type: "image", title: "كل حاجة سوا", note: "كنا بنعمل كل حاجة مع بعض دايمًا." },
  { file: "كنت بحب المشروب ده اوي كنت عايزها تجربو.mp4", type: "video", title: "كت بحبها وكان لازم تجربيها ", note: "كنت بحب المشروب ده أوي وكنت عايزها تجربه." },
  { file: "هي الكتبتلي الورقه دي وفضلت محافظ عليها.jpg", type: "image", title: "الورقة", note: "هي اللي كتبتلي الورقة دي وفضلت محافظ عليها." }
];

const BONUS_LETTER_PAGES = [
  "حبيبتي، وأجمل حاجة حصلتلي، وأحنّ قلب عرفته، وأقرب إنسانة لروحي، كل سنة وإنتي حبيبتي، وكل سنة وإنتي أجمل حاجة في أيامي، وكل سنة وإنتي الإنسانة اللي مهما حاولت أوصف مكانتها عندي، هتفضل كل الكلمات أقل بكتير من اللي جوايا ليكي.",
  "عارفة يا حبيبتي، سنة جديدة بتبدأ، والناس كلها بتتمنى حاجات كتير لنفسها، بس أنا لما بفكر في السنة الجديدة، مش بييجي في بالي غير إنتي. بفكر في ضحكتك اللي بتقدر تغيّر يومي كله، في صوتك اللي بيطمن قلبي، في تفاصيلك الصغيرة اللي يمكن إنتي متعرفيش إنها بالنسبالي بالدنيا كلها، وفي فكرة إن فيه إنسانة في العالم ده قدرت تدخل قلبي بالشكل ده، وتبقى جزء من أحلامي وأيامي وكل حاجة بتمنى إنها تحصل في المستقبل.",
  "أنا مش عايز أقولك كل سنة وإنتي معايا وخلاص، أنا عايز أقولك إني بتمنى أفضل الشخص اللي قلبك يطمنله، واللي تحسي معاه إن الدنيا مهما كانت صعبة، لسه فيها حضن أمان، ولسه فيه قلب بيحبك بصدق، ولسه فيه حد شايفك أجمل من كل الظروف، ومتمسك بيكي مش علشان كل الأيام حلوة، لكن علشان إنتي بالنسبالي تستاهلي الحب في كل الأيام، الحلوة والصعبة، السهلة واللي بتختبر صبرنا.",
  "يا حبيبتي، لو كان بإيدي أديكي حاجة واحدة في السنة الجديدة، كنت هديكي القدرة إنك تشوفي نفسك بعيني، علشان تعرفي إنتي جميلة قد إيه، وغالية قد إيه، وقد إيه وجودك بيفرق معايا. كنت هخليكي تشوفي نفسك في قلبي، علشان تفهمي ليه مجرد رسالة منك ممكن تفرحني، وليه زعلك بيوجعني، وليه رضاكي بيفرق معايا، وليه وسط كل الناس والدوشة والحاجات اللي بتحصل في حياتي، بيفضل ليكي مكان لوحدك محدش يعرف يقرب منه.",
  "أنا مش بوعدك إن السنة الجديدة هتكون كلها ضحك وفرحة، ولا إننا عمرنا ما هنختلف، لأن الحب الحقيقي مش إننا نعيش من غير مشاكل، الحب الحقيقي إننا لما الدنيا تضغط علينا، نفضل فاكرين إننا بنحب بعض، وإن الشخص اللي قدامنا مش عدونا، وإننا نقدر نتكلم ونفهم بعض ونصلح اللي اتكسر بدل ما نسيب المسافات تكبر بينا. وأنا بتمنى أكون ليكي في السنة دي قلب يحتويكي، وكتف تسندي عليه، وشخص يسمعك حتى وإنتي مش عارفة تعبّري عن اللي جواكي، وشخص يحاول يفهمك حتى في الأوقات اللي بتبقي فيها صعبة على نفسك.",
  "ونفسي السنة دي أشوفك مبسوطة بجد، أشوف كل حاجة نفسك فيها بتقرب منك، وأشوف عينيكي بتلمع من الفرحة، وأكون من الناس اللي بتشاركك اللحظات الحلوة دي. نفسي لما تفتكري السنة دي بعد وقت طويل، تبتسمي وتفتكري إن كان فيها قلب بيحبك، وبيفرح لفرحتك، وبيتمنى ليكي الخير حتى في التفاصيل اللي محدش بياخد باله منها.",
  "ولو سألتيني إيه أمنيتي لينا في السنة الجديدة، هقولك إني بتمنى نفضل نختار بعض، كل يوم، مش بالكلام بس، لكن بالأفعال، بالاهتمام، بالصبر، بالاحتواء، وبإننا مننساش قيمة بعض مهما اتعودنا على وجود بعض. بتمنى نعدّي أيام كتير سوا، ونضحك على حاجات تافهة، ونحكي لبعض عن أحلامنا، ونحقق حاجات كنا زمان بنتكلم عنها، ونبص في يوم من الأيام لورا ونقول: الحمد لله إننا استحملنا، وإننا مديناش لليأس فرصة ياخد مننا حاجة حلوة.",
  "أنا بحبك يا حبيبتي، وبحب إنك إنتي بالذات اللي ليها المكان ده جوايا. بحب وجودك في حياتي، وبحب كل ذكرى حلوة بينا، وبحب حتى التفاصيل اللي يمكن تبان عادية لأي حد غيرنا، لأنها لما بتكون معاكي بتبقى مختلفة. ولو الأيام اللي فاتت كان فيها أي تقصير مني، أو لحظة حسستك فيها إنك مش غالية كفاية، فأتمنى السنة الجديدة تكون فرصة أوريكي فيها بحقيقي وبأفعالي إنك تستاهلي مني أحسن من مجرد كلام حلو بيتقال في مناسبة.\n\nوصدقيني، أنا مش عايزك تكوني سعيدة معايا في ليلة رأس السنة بس، أنا عايزك تكوني سعيدة في الأيام العادية، في نص الأسبوع، في لحظات تعبك، وفي الأيام اللي مفيهاش أي مناسبة. عايز أحبك بطريقة تحسسك بالراحة مش بالخوف، وبالأمان مش بالحيرة، وبإنك متقدّرة ومسموعة ومحبوبة، مش إنك مضطرة كل شوية تسألي نفسك إذا كنتي لسه مهمة عندي ولا لأ.",
  "يا أجمل نصيب أتمنى إنه يكمل معايا، كل سنة وإنتي حبيبتي وصاحبتي وأمنيتي الحلوة وسط كل اللي بتمناه. كل سنة وإنتي أقرب لقلبي، وأقرب لأحلامك، وأقرب لكل فرحة تستاهليها. ويا رب السنة الجديدة متاخدش مننا حاجة حلوة، ويا رب تعوّضنا عن كل لحظة زعل، وتفرّح قلوبنا، وتكتب لينا أيام نكون فيها مطمنين على بعض، وفخورين ببعض، ومبسوطين إننا موجودين في حياة بعض.\n\nولو الزمن رجع بيا لأول لحظة عرفتك فيها، وأنا عارف كل اللي هحسه ناحيتك، وكل اللحظات اللي هتفرق معايا بسببك، وكل الحب اللي هيكبر جوايا ليكي، هتمنى برضه إني أعرفك، وإن يبقى لينا حكاية، وإن قلبي يلاقي قلبك وسط كل الزحمة دي.",
  "كل سنة وإنتي حبيبتي، وكل سنة وإنتي من أجمل أقداري، وكل سنة وأنا بتمنى ليكي الخير والفرحة وراحة البال من كل قلبي.\n\nوأهم حاجة عايزك تعرفيها وإنتي داخلة سنة جديدة، إنك مش مجرد شخص بحبه وخلاص، إنتي إنسانة ليها قيمة كبيرة في حياتي، وليها مكانة مش بتتقاس بعدد الأيام ولا بعدد الرسائل، مكانة بتتقاس بكل مرة قلبي افتكرك فيها وابتسم، وبكل مرة تمنيتلك فيها الخير، وبكل حلم جميل تخيلتك جزء منه.\n\nسنة جديدة بتبدأ، وأنا مش عارف مخبيالنا فيها إيه، لكن عارف إن فيه أمنية واحدة هتفضل في قلبي: إنك تكوني بخير، وإن قلبك يفضل مبسوط، وإننا نعرف نحافظ على الحب اللي بينا، وإن الأيام الجاية تدينا أسباب أكتر نحب بعض ونتمسك ببعض.\n\nبحبك يا حبيبتي، أكتر من إن رسالة تقدر تحكي، وأكتر من إن ليلة واحدة تقدر توصف، وكل سنة وإنتي حتة من قلبي، وأجمل دعوة بدعيها من غير ما أحتاج أقولها بصوت عالي.\n\nكل سنة وإنتي حبيبتي النهارده، وبكرة، وفي كل سنة جاية ربنا يكتبها لينا."
];

function showPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

const startButton = document.getElementById("startButton");
const openGift = document.getElementById("openGift");
const giftHint = document.getElementById("giftHint");
const giftMessage = document.getElementById("giftMessage");
const funnyQuestion = document.getElementById("funnyQuestion");
const funnyButton = document.getElementById("funnyButton");
const funnyAnswer = document.getElementById("funnyAnswer");
const nextFunny = document.getElementById("nextFunny");
const secretButton = document.getElementById("secretButton");
const secretCountdown = document.getElementById("secretCountdown");
const countdownNum = document.getElementById("countdownNum");
const secretMessage = document.getElementById("secretMessage");
const finalPage = document.getElementById("final");
const copySecretBtn = document.getElementById("copySecretBtn");
const closeSecretBtn = document.getElementById("closeSecretBtn");
const effects = document.getElementById("effects");
const backgroundMusic = document.getElementById("backgroundMusic");
const musicStatus = document.getElementById("musicStatus");

startButton?.addEventListener("click", () => showPage("gift"));
document.getElementById("skipToSecretBtn")?.addEventListener("click", () => {
  stopTypingAndReveal();
  resetSecretBox();
  showPage("final");
  celebrate(10);
});

openGift?.addEventListener("click", () => {
  giftMessage?.classList.remove("hidden");
  openGift.classList.add("hidden");
  if (giftHint) giftHint.textContent = "المفاجأة دي معمولة مخصوص ليكي ❤️";
  updateStoryCounter();
  celebrate();
});

const funnyQuestions = [
  { question: "مين اللي دايمًا صح؟", answer: "انتي طبعًا… السؤال ده مش محتاج إجابة أصلًا 😂" },
  { question: "مين الكيوت في العلاقة؟", answer: "بنتي، وده مش موضوع نقاش ❤️" },
  { question: "مين لازم يكسب أي نقاش؟", answer: "أنا بقول: انتي تكسبي، أسهل 😂" },
  { question: "مين بيخلّي اليوم أحلى؟", answer: "حبيبت بابا من غير منافسة ❤️" },
  { question: "لو تسنيم زعلت، نعمل إيه؟", answer: "اعتذر الأول… وبعدين أفهم أنا عملت إيه أصلًا 😂" }
];
let currentQuestion = 0;

function showFunnyQuestion() {
  if (!funnyQuestions.length) return;
  const item = funnyQuestions[currentQuestion];
  if (funnyQuestion) funnyQuestion.textContent = item.question;
  if (funnyAnswer) { funnyAnswer.textContent = item.answer; funnyAnswer.classList.add("hidden"); }
  if (funnyButton) { funnyButton.textContent = "اعرف الإجابة 👀"; funnyButton.classList.remove("hidden"); }
  if (nextFunny) nextFunny.classList.add("hidden");
}

funnyButton?.addEventListener("click", () => {
  funnyAnswer?.classList.remove("hidden");
  funnyButton.classList.add("hidden");
  nextFunny?.classList.remove("hidden");
  celebrate(3);
});
nextFunny?.addEventListener("click", () => {
  currentQuestion = (currentQuestion + 1) % funnyQuestions.length;
  showFunnyQuestion();
});

document.querySelectorAll(".universe-card").forEach((card) => {
  card.addEventListener("click", () => {
    const extra = card.querySelector(".memory-extra");
    if (!extra) return;
    const isOpen = !extra.classList.contains("hidden");
    extra.classList.toggle("hidden", isOpen);
    card.classList.toggle("open", !isOpen);
    card.setAttribute("aria-expanded", String(!isOpen));
  });
});

/* محرك الكتابة الموحد */
const letterPages = Array.from(document.querySelectorAll(".letter-page"));
let typingTimer = null;
let activeTypingEl = null;
let activeTypingFull = "";

function formatLetterHtml(text) {
  return text
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "";
      if (trimmed.includes("—") || trimmed.startsWith("يا أمورتي")) {
        return `<div class="letter-heading">${trimmed}</div>`;
      }
      return `<p class="letter-line">${trimmed}</p>`;
    })
    .filter(Boolean)
    .join("");
}

function stopTypingAndReveal() {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }
  if (activeTypingEl) {
    activeTypingEl.innerHTML = formatLetterHtml(activeTypingFull);
    activeTypingEl = null;
    activeTypingFull = "";
  }
}

function startTypewriter(textEl, raw, animate = true) {
  stopTypingAndReveal();
  if (!textEl) return;
  if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    textEl.innerHTML = formatLetterHtml(raw);
    return;
  }
  activeTypingEl = textEl;
  activeTypingFull = raw;
  textEl.innerHTML = "";
  let i = 0;
  typingTimer = setInterval(() => {
    i += 1;
    textEl.innerHTML = formatLetterHtml(raw.slice(0, i));
    if (i >= raw.length) stopTypingAndReveal();
  }, 45);
}

function typeLetterPage(page) {
  const textEl = page?.querySelector(".letter-text");
  if (!textEl) return;
  startTypewriter(textEl, textEl.dataset.fullText || "", true);
}

function updateLetterNavState(activeIndex) {
  const total = letterPages.length || 1;
  const percent = ((activeIndex + 1) / total) * 100;
  letterPages.forEach((page, index) => {
    const label = page.querySelector(".letter-counter");
    if (label) label.textContent = `صفحة ${index + 1} من ${total}`;
    const prevBtn = page.querySelector('[data-letter-action="prev"]');
    if (prevBtn) prevBtn.disabled = index === 0;
    const bar = page.querySelector(".letter-progress-bar");
    if (bar) bar.style.width = `${percent}%`;
  });
}

function goToLetterPage(index) {
  if (!letterPages.length) return;
  const safeIndex = Math.max(0, Math.min(index, letterPages.length - 1));
  const targetPage = letterPages[safeIndex];
  showPage(targetPage.id);
  updateLetterNavState(safeIndex);
  typeLetterPage(targetPage);
}

/* قفل الرسالة الأخيرة المخفي */
let bonusIndex = 0;
const bonusTextEl = document.getElementById("bonusLetterText");
const bonusCounterEl = document.getElementById("bonusCounter");
const bonusProgressBarEl = document.getElementById("bonusProgressBar");
const bonusPrevBtn = document.getElementById("bonusPrevBtn");
const bonusRevealBtn = document.getElementById("bonusRevealBtn");
const bonusNextBtn = document.getElementById("bonusNextBtn");

function isBonusUnlocked() {
  try {
    return sessionStorage.getItem(BONUS_UNLOCK_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function setBonusUnlocked(val) {
  try {
    if (val) sessionStorage.setItem(BONUS_UNLOCK_STORAGE_KEY, "1");
    else sessionStorage.removeItem(BONUS_UNLOCK_STORAGE_KEY);
  } catch {}
}

function ensureBonusExpiredModal() {
  if (document.getElementById("bonusExpiredModal")) return;

  const style = document.createElement("style");
  style.textContent = `
    #bonusExpiredModal { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 18px; background: rgba(10,8,6,.86); backdrop-filter: blur(10px); }
    #bonusExpiredModal.hidden { display: none !important; }
    #bonusExpiredModal .expired-card { width: 100%; max-width: 440px; padding: 30px 22px; border-radius: 26px; border: 1px solid rgba(228,194,122,.35); background: #211811; color: #FAF0D7; text-align: center; box-shadow: 0 24px 80px rgba(0,0,0,.6); }
    #bonusExpiredModal .lock-icon { font-size: 48px; margin-bottom: 10px; user-select: none; cursor: default; }
    #bonusExpiredModal h3 { color: #F5E0B5; font-size: 22px; margin-bottom: 10px; }
    #bonusExpiredModal p { color: #e8d5b7; font-size: 14px; line-height: 2; }
    #bonusExpiredModal .expired-meta { margin-top: 12px; padding: 8px 14px; border-radius: 999px; display: inline-block; background: rgba(228,194,122,.12); color: #E4C27A; font-size: 12px; font-weight: 700; }
  `;
  document.head.appendChild(style);

  const modal = document.createElement("div");
  modal.id = "bonusExpiredModal";
  modal.className = "hidden";
  modal.innerHTML = `
    <div class="expired-card">
      <div class="lock-icon" id="bonusLockTrigger">🔒</div>
      <h3>انتهى وقت فتح الرسالة</h3>
      <p>الرسالة دي كان ليها معاد محدد للفتح والوقت بتاعها خلص خلاص، ومبقاش متاح فتحها تاني.</p>
      <div class="expired-meta">الحالة: مغلقة (انتهت الفترة)</div>
      <button type="button" class="main-button" id="closeBonusExpiredBtn">رجوع</button>
    </div>
  `;
  document.body.appendChild(modal);

  let lockTaps = 0;
  let lockTimer = null;

  document.getElementById("bonusLockTrigger")?.addEventListener("click", () => {
    lockTaps += 1;
    clearTimeout(lockTimer);
    lockTimer = setTimeout(() => { lockTaps = 0; }, 1200);
    if (lockTaps >= 3) {
      lockTaps = 0;
      const entered = window.prompt("أدخل الرمز:");
      if (entered !== null && window.unlockBonusLetter(entered.trim())) {
        modal.classList.add("hidden");
      }
    }
  });

  document.getElementById("closeBonusExpiredBtn")?.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
}

function showBonusExpiredModal() {
  ensureBonusExpiredModal();
  document.getElementById("bonusExpiredModal")?.classList.remove("hidden");
}

window.unlockBonusLetter = function (passcode) {
  if (String(passcode || "").trim() === BONUS_SECRET_PASSCODE) {
    setBonusUnlocked(true);
    document.getElementById("bonusExpiredModal")?.classList.add("hidden");
    renderBonusPage(0, true);
    celebrate(10);
    return true;
  }
  return false;
};

window.lockBonusLetter = function () {
  setBonusUnlocked(false);
  stopTypingAndReveal();
  showPage("final");
};

document.addEventListener("keydown", (e) => {
  if (e.altKey && e.shiftKey && (e.key === "B" || e.key === "b")) {
    const entered = window.prompt("أدخل الرمز:");
    if (entered !== null) window.unlockBonusLetter(entered.trim());
  }
});

function renderBonusPage(index, animate = true) {
  const total = BONUS_LETTER_PAGES.length || 1;
  bonusIndex = Math.max(0, Math.min(index, total - 1));
  if (bonusCounterEl) bonusCounterEl.textContent = `صفحة ${bonusIndex + 1} من ${total}`;
  if (bonusProgressBarEl) bonusProgressBarEl.style.width = `${((bonusIndex + 1) / total) * 100}%`;
  if (bonusPrevBtn) bonusPrevBtn.disabled = bonusIndex === 0;
  if (bonusNextBtn) bonusNextBtn.textContent = bonusIndex === total - 1 ? "رجوع للنهاية ❤️" : "الجزء اللي بعده 💌";
  showPage("bonusLetter");
  startTypewriter(bonusTextEl, BONUS_LETTER_PAGES[bonusIndex], animate);
}

function goToBonusPage(index, animate = true) {
  if (!isBonusUnlocked()) {
    showBonusExpiredModal();
    return;
  }
  renderBonusPage(index, animate);
}

document.getElementById("openBonusLetterBtn")?.addEventListener("click", () => {
  goToBonusPage(0, true);
});
bonusPrevBtn?.addEventListener("click", () => {
  if (bonusIndex > 0) goToBonusPage(bonusIndex - 1, true);
});
bonusRevealBtn?.addEventListener("click", () => {
  if (activeTypingEl === bonusTextEl) stopTypingAndReveal();
  else startTypewriter(bonusTextEl, BONUS_LETTER_PAGES[bonusIndex], true);
});
bonusNextBtn?.addEventListener("click", () => {
  if (activeTypingEl === bonusTextEl) { stopTypingAndReveal(); return; }
  if (bonusIndex < BONUS_LETTER_PAGES.length - 1) goToBonusPage(bonusIndex + 1, true);
  else showPage("final");
});
document.getElementById("bonusLetterPaper")?.addEventListener("click", () => {
  if (activeTypingEl === bonusTextEl) stopTypingAndReveal();
});
document.getElementById("backFromBonusBtn")?.addEventListener("click", () => {
  stopTypingAndReveal();
  showPage("final");
});

document.getElementById("toFunny")?.addEventListener("click", () => { stopTypingAndReveal(); showPage("funny"); });
document.getElementById("toUniverse")?.addEventListener("click", () => { stopTypingAndReveal(); showPage("universe"); });
document.getElementById("toLetter")?.addEventListener("click", () => {
  goToLetterPage(0);
  if (backgroundMusic && backgroundMusic.paused) backgroundMusic.play().catch(() => {});
});

let secretTimer = null;
function resetSecretBox() {
  if (secretTimer) { clearInterval(secretTimer); secretTimer = null; }
  secretCountdown?.classList.add("hidden");
  secretMessage?.classList.add("hidden");
  finalPage?.classList.remove("secret-burst");
  if (secretButton) {
    secretButton.disabled = false;
    secretButton.classList.remove("hidden");
    secretButton.textContent = "🔐 فك الختم السري";
  }
}

document.getElementById("rereadLetterButton")?.addEventListener("click", () => { resetSecretBox(); goToLetterPage(0); });

letterPages.forEach((page, index) => {
  page.querySelector(".letter-paper")?.addEventListener("click", () => {
    if (activeTypingEl === page.querySelector(".letter-text")) stopTypingAndReveal();
  });
  page.querySelector('[data-letter-action="prev"]')?.addEventListener("click", () => goToLetterPage(index - 1));
  page.querySelector('[data-letter-action="reveal"]')?.addEventListener("click", () => {
    const textEl = page.querySelector(".letter-text");
    if (!textEl) return;
    if (activeTypingEl === textEl) stopTypingAndReveal();
    else typeLetterPage(page);
  });
  page.querySelector('[data-letter-action="next"]')?.addEventListener("click", () => {
    if (activeTypingEl === page.querySelector(".letter-text")) { stopTypingAndReveal(); return; }
    goToLetterPage(index + 1);
  });
});

document.getElementById("toFinal")?.addEventListener("click", () => { stopTypingAndReveal(); showPage("final"); celebrate(12); });

secretButton?.addEventListener("click", () => {
  if (!secretMessage?.classList.contains("hidden")) { resetSecretBox(); return; }
  if (secretTimer) return;
  let count = 3;
  if (countdownNum) countdownNum.textContent = String(count);
  secretCountdown?.classList.remove("hidden");
  secretButton.disabled = true;
  secretTimer = setInterval(() => {
    count -= 1;
    if (count > 0) { if (countdownNum) countdownNum.textContent = String(count); return; }
    clearInterval(secretTimer); secretTimer = null;
    secretCountdown?.classList.add("hidden");
    secretButton.classList.add("hidden");
    secretButton.disabled = false;
    secretMessage?.classList.remove("hidden");
    finalPage?.classList.add("secret-burst");
    celebrate(18);
    setTimeout(() => finalPage?.classList.remove("secret-burst"), 900);
  }, 1000);
});

copySecretBtn?.addEventListener("click", async () => {
  const text = "السر الحقيقي: مهما كبرنا ومهما عدّت سنين، هتفضلي دايمًا أول وأجمل اختيار في قلبي ❤️✨";
  try {
    await navigator.clipboard.writeText(text);
    if (copySecretBtn) copySecretBtn.textContent = "✅ اتنسخ";
    setTimeout(() => { if (copySecretBtn) copySecretBtn.textContent = "📋 انسخ السر"; }, 1600);
  } catch {
    if (copySecretBtn) copySecretBtn.textContent = "❤️ جاهز";
  }
});
closeSecretBtn?.addEventListener("click", resetSecretBox);

const nyGateTimer = document.getElementById("nyGateTimer");
const nyGateStatus = document.getElementById("nyGateStatus");
const openNewYearBtn = document.getElementById("openNewYearBtn");

function updateNyGateTimer() {
  if (nyGateTimer) nyGateTimer.textContent = "🎉 الجزء ده مفتوح دلوقتي وجاهز ليكي";
}

openNewYearBtn?.addEventListener("click", () => {
  nyGateStatus?.classList.add("hidden");
  showPage("newyear");
  celebrate(14);
});

const memoriesList = document.getElementById("memoriesList");
const memoryModal = document.getElementById("memoryModal");
const modalMemoryTitle = document.getElementById("modalMemoryTitle");
const modalMemoryMedia = document.getElementById("modalMemoryMedia");
const modalMemoryCaption = document.getElementById("modalMemoryCaption");
let activeMemoryFilter = "all";
let deckIndex = 0;

function getFilteredMemories() {
  if (activeMemoryFilter === "all") return MEMORIES_DATA;
  return MEMORIES_DATA.filter((m) => m.type === activeMemoryFilter);
}

function openMemoryModal(item) {
  if (!memoryModal) return;
  if (modalMemoryTitle) modalMemoryTitle.textContent = item.title;
  if (modalMemoryCaption) modalMemoryCaption.textContent = item.note;
  if (modalMemoryMedia) {
    const src = `Photos/${encodeURIComponent(item.file)}`;
    modalMemoryMedia.innerHTML = item.type === "video"
      ? `<video src="${src}" controls autoplay playsinline></video>`
      : `<img src="${src}" alt="${item.title}" loading="lazy">`;
  }
  memoryModal.classList.remove("hidden");
}

function renderDeckCard() {
  const list = getFilteredMemories();
  const badge = document.getElementById("deckBadge");
  const icon = document.getElementById("deckIcon");
  const title = document.getElementById("deckTitle");
  const note = document.getElementById("deckNote");
  if (!list.length || !title || !note) return;
  const safeIdx = ((deckIndex % list.length) + list.length) % list.length;
  const item = list[safeIdx];
  if (badge) badge.textContent = `${safeIdx + 1} / ${list.length}`;
  if (icon) icon.textContent = item.type === "video" ? "🎬" : "🖼️";
  title.textContent = item.title;
  note.textContent = item.note;
}

function renderMemories() {
  if (!memoriesList) return;
  const list = getFilteredMemories();
  memoriesList.innerHTML = "";
  list.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "memory-chip";
    btn.innerHTML = `<span>${item.type === "video" ? "🎬" : "🖼️"}</span><strong>${item.title}</strong>`;
    btn.addEventListener("click", () => openMemoryModal(item));
    memoriesList.appendChild(btn);
  });
  deckIndex = 0;
  renderDeckCard();
}

document.getElementById("closeMemoryModal")?.addEventListener("click", () => {
  memoryModal?.classList.add("hidden");
  if (modalMemoryMedia) modalMemoryMedia.innerHTML = "";
});
memoryModal?.addEventListener("click", (e) => {
  if (e.target === memoryModal) {
    memoryModal.classList.add("hidden");
    if (modalMemoryMedia) modalMemoryMedia.innerHTML = "";
  }
});

document.querySelectorAll("[data-ny-tab]").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.nyTab;
    document.querySelectorAll("[data-ny-tab]").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".ny-panel").forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `ny-${target}`);
    });
  });
});

const flipLetters = [
  { title: "رسالة 2027", body: "أحلى حاجة كسبتها السنة دي والقبلها إنك كنتي فيهم. السنة الجديدة جاية ومعاها أمل إني أشوف ضحكتك في كل مكان." },
  { title: "وعد 2027", body: "هنعمل صور جديدة، وهنضحك على نفس الهزار، وهفضل جنبك في كل خطوة." },
  { title: "أمنية صغيرة", body: "ربنا يحفظك ويريح بالك، وتفضلي دايمًا أحلى صدفة حصلتلي." },
  {
    title: "رسالة من بنتي ❤️",
    body: "بتمني تكون كل سنه وكل سنينك انت فيها احسن واسعد واحد فالدنيا كلها وعيني أصلا مش بتشوف احسن منك بس يارب العمر كله تكون سعيد يارب كل وقتي كان حلو بيك وهتفضل ديما ومهما حصل اجمل حاجه حصلت فالدنيا و هيفضل قلبي بيدعيلك وبيحبك طول الحياه"
  },
  {
    title: "راي بنتي في الموقع بتاعها 😘",
    body: "تحفهههه يا عمرررر تحفهههه خلاني اسعد واحده حاجات تعبتك بس والله خلاني احس بإحساس مش قادره اوصفلك  ربنا يرزقك بسعاده الدنيا كلها زي ما انت فكرت تسعدني 🥹❤️❤️❤️❤️❤️"
  }
];

let flipIndex = 0;
const flipCard = document.getElementById("flipLetterCard");
function renderFlipCard() {
  const item = flipLetters[flipIndex];
  const t = document.getElementById("flipTitle");
  const b = document.getElementById("flipBody");
  if (t) t.textContent = item.title;
  if (b) b.textContent = item.body;
}
flipCard?.addEventListener("click", () => flipCard.classList.toggle("flipped"));
document.getElementById("prevFlipBtn")?.addEventListener("click", () => {
  flipIndex = (flipIndex - 1 + flipLetters.length) % flipLetters.length;
  renderFlipCard();
});
document.getElementById("nextFlipBtn")?.addEventListener("click", () => {
  flipIndex = (flipIndex + 1) % flipLetters.length;
  renderFlipCard();
});

const nyQuestions = [
  { q: "إيه أول حاجة نعملها في 2027؟", a: "نتصور أول صورة لينا ونحطها أول ذكرى في السنة 🎉" },
  { q: "مين هيكون أكتر واحد محترم السنة دي؟", a: "إنتي طبعًا بس هقول أنا وإنتي مشي الدنيا في السر 🤫" },
  { q: "أمنيتي لـ 2027؟", a: "ربنا يديم وجودك وضحكتك في حياتي ❤️" },
  { q: "لو معانا آخر كيس نسكافيه أو سموزي في الدنيا، نصيبك يبقى كام؟", a: "100% طبعًا، وأنا هكتفي بالريحة والابتسامة 😂❤️" },
  { q: "مين السبب إنك تكوني دبدوبة ولما سبتيه خسيتي؟", a: "مش عارف الصراحة بس أكيد مش أنا 😊" },
  { q: "لو في جايزة لأكتر حد بيتفنن في النكد وينرفز اللي قدامه مين ياخدها؟", a: "إنتي من غير تصويت 🤬" },
  { q: "إيه الفرق بين «مفيش حاجة» وبين «أنا تمام»؟", a: "مش فارقلي، أنا بشوف قلبي لو قلقان يبقى فيكي حاجة" },
  { q: "إيه أكتر حاجة مستنيها في السنة الجديدة مع بعض؟", a: "صور أكتر، هزار (و) متبادل، وراحة بال ليكي دايمًا 💕😂" }
];
let nyQIndex = 0;
function renderNyQuestion() {
  const item = nyQuestions[nyQIndex];
  const qEl = document.getElementById("nyQuestion");
  const aEl = document.getElementById("nyAnswer");
  if (qEl) qEl.textContent = item.q;
  if (aEl) { aEl.textContent = item.a; aEl.classList.add("hidden"); }
}
document.getElementById("nyAnswerBtn")?.addEventListener("click", () => {
  document.getElementById("nyAnswer")?.classList.remove("hidden");
  celebrate(4);
});
document.getElementById("nextNyQuestion")?.addEventListener("click", () => {
  nyQIndex = (nyQIndex + 1) % nyQuestions.length;
  renderNyQuestion();
});

document.getElementById("backToFinalBtn")?.addEventListener("click", () => showPage("final"));
const resetHome = () => {
  stopTypingAndReveal(); resetSecretBox();
  giftMessage?.classList.add("hidden"); openGift?.classList.remove("hidden");
  if (giftHint) giftHint.textContent = "دوسي على الهدية وافتحيها 👆";
  currentQuestion = 0; showFunnyQuestion(); showPage("home");
};
document.getElementById("restartFromNyBtn")?.addEventListener("click", resetHome);
document.getElementById("restartButton")?.addEventListener("click", resetHome);

function parseLocalDate(dateStr) {
  const p = dateStr.split("-").map(Number);
  return p.length === 3 && !p.some(Number.isNaN) ? new Date(p[0], p[1] - 1, p[2], 0, 0, 0) : null;
}
function getElapsedParts(startDate) {
  if (!startDate) return { years: 0, months: 0, days: 0 };
  const now = new Date();
  if (now <= startDate) return { years: 0, months: 0, days: 0 };
  let years = now.getFullYear() - startDate.getFullYear(), months = now.getMonth() - startDate.getMonth(), days = now.getDate() - startDate.getDate();
  if (days < 0) { months -= 1; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (months < 0) { years -= 1; months += 12; }
  return { years: Math.max(0, years), months: Math.max(0, months), days: Math.max(0, days) };
}
function setCounterGroup(prefix, data) {
  const y = document.getElementById(`${prefix}YearsCount`), m = document.getElementById(`${prefix}MonthsCount`), d = document.getElementById(`${prefix}DaysCount`);
  if (y) y.textContent = String(data.years); if (m) m.textContent = String(data.months); if (d) d.textContent = String(data.days);
}
function updateStoryCounter() {
  setCounterGroup("seen", getElapsedParts(parseLocalDate(FIRST_SEEN_DATE)));
  setCounterGroup("love", getElapsedParts(parseLocalDate(FIRST_LOVE_DATE)));
}
function createHeart() {
  if (!effects) return;
  const heart = document.createElement("span"); heart.className = "floating-heart";
  heart.textContent = ["❤️", "💕", "💗", "✨"][Math.floor(Math.random() * 4)];
  const duration = 3.5 + Math.random() * 1.5;
  heart.style.left = Math.random() * 100 + "%"; heart.style.animationDuration = duration + "s"; heart.style.fontSize = 16 + Math.random() * 18 + "px";
  effects.appendChild(heart); setTimeout(() => heart.remove(), duration * 1000 + 200);
}
function celebrate(count = 8) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++) setTimeout(createHeart, i * 180);
}
backgroundMusic?.addEventListener("error", () => { if (musicStatus) musicStatus.textContent = "⚠️ تعذّر تحميل الأغنية"; });

document.addEventListener("DOMContentLoaded", () => {
  showFunnyQuestion();
  updateStoryCounter();
  updateLetterNavState(0);
  renderMemories();
  renderFlipCard();
  renderNyQuestion();
  updateNyGateTimer();
  setInterval(updateStoryCounter, 3600000);
});

(function initHomePasscode() {
  const HOME_PASSCODE = "651998";
  const style = document.createElement("style");
  style.textContent = `
    body.home-locked { overflow: hidden; }
    #homePassOverlay { position: fixed; inset: 0; z-index: 9998; display: flex; align-items: center; justify-content: center; padding: 20px; background: radial-gradient(circle at 50% 20%, rgba(228,194,122,.22), transparent 55%), rgba(16,12,9,.96); backdrop-filter: blur(14px); }
    #homePassOverlay.hidden { display: none; }
    #homePassOverlay .pass-card { width: 100%; max-width: 420px; padding: 32px 22px; border-radius: 26px; border: 1px solid rgba(228,194,122,.35); background: rgba(38,28,20,.92); color: #FAF0D7; text-align: center; box-shadow: 0 24px 80px rgba(0,0,0,.55); }
    #homePassOverlay h2 { margin: 8px 0; color: #F5E0B5; font-size: 26px; }
    #homePassOverlay p { color: #e8d5b7; font-size: 14px; }
    #homePassOverlay .row { display: flex; gap: 8px; justify-content: center; margin-top: 18px; flex-wrap: wrap; }
    #homePassOverlay input { width: 190px; padding: 10px 14px; border-radius: 999px; border: 1px solid rgba(228,194,122,.4); background: rgba(0,0,0,.35); color: #FAF0D7; text-align: center; font-family: 'Cairo', sans-serif; outline: none; }
    #homePassOverlay button { padding: 10px 20px; border-radius: 999px; border: none; background: linear-gradient(135deg, #d7a65c, #f8dfb0); color: #2f151d; font-weight: 800; cursor: pointer; font-family: 'Cairo', sans-serif; }
    #homePassOverlay .err { margin-top: 10px; color: #ffb4a2; font-size: 13px; font-weight: 700; }
    #homePassOverlay .hidden { display: none; }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "homePassOverlay";
  overlay.innerHTML = `
    <div class="pass-card">
      <div style="font-size:48px;">🔐</div>
      <h2>أهلاً يا بنتي</h2>
      <p>اكتبي الباسورد عشان تفتحي المفاجأة</p>
      <div class="row">
        <input type="password" id="homePassInput" placeholder="الباسورد..." autocomplete="off">
        <button type="button" id="homePassBtn">دخول</button>
      </div>
      <div class="err hidden" id="homePassErr">الباسورد غلط، جربي تاني 😅</div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.classList.add("home-locked");

  const input = document.getElementById("homePassInput");
  const btn = document.getElementById("homePassBtn");
  const err = document.getElementById("homePassErr");

  function verify() {
    if ((input.value || "").trim() === HOME_PASSCODE) {
      overlay.classList.add("hidden");
      document.body.classList.remove("home-locked");
      const bgMusic = document.getElementById("backgroundMusic");
      const statusEl = document.getElementById("musicStatus");
      if (bgMusic && bgMusic.paused) {
        bgMusic.play().then(() => {
          if (statusEl) {
            statusEl.innerHTML = "🎵 <b>إنتي أجمل نساء الدنيا</b> ❤️";
            statusEl.style.color = "#E4C27A";
          }
        }).catch(() => {});
      }
    } else {
      err.classList.remove("hidden");
      input.select();
    }
  }

  btn.addEventListener("click", verify);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") verify(); });
})();

(function initNewYearExtras() {
  const KEYS = { challenges: "tasneem_2027_challenges_v1", yourTurn: "tasneem_2027_yourturn_v1" };
  const read = (k, fb) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? fb; } catch { return fb; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  document.querySelectorAll("[data-mem-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMemoryFilter = btn.dataset.memFilter || "all";
      document.querySelectorAll("[data-mem-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      renderMemories();
    });
  });

  const deckEl = document.getElementById("memoriesDeck");
  const toggleDeckBtn = document.getElementById("toggleDeckModeBtn");
  toggleDeckBtn?.addEventListener("click", () => {
    const isDeck = !deckEl?.classList.contains("hidden");
    deckEl?.classList.toggle("hidden", isDeck);
    memoriesList?.classList.toggle("hidden", !isDeck);
    toggleDeckBtn.textContent = isDeck ? "🃏 وضع الكروت" : "📋 وضع الشبكة";
    renderDeckCard();
  });

  document.getElementById("prevDeckBtn")?.addEventListener("click", () => { deckIndex -= 1; renderDeckCard(); });
  document.getElementById("nextDeckBtn")?.addEventListener("click", () => { deckIndex += 1; renderDeckCard(); });
  document.getElementById("deckCardBtn")?.addEventListener("click", () => {
    const list = getFilteredMemories();
    if (!list.length) return;
    openMemoryModal(list[((deckIndex % list.length) + list.length) % list.length]);
  });

  document.getElementById("randomMemoryBtn")?.addEventListener("click", () => {
    if (!MEMORIES_DATA.length) return;
    openMemoryModal(MEMORIES_DATA[Math.floor(Math.random() * MEMORIES_DATA.length)]);
    celebrate(5);
  });

  let challenges = read(KEYS.challenges, [
    { text: "نجرب نخرج مع بعض في 2027", done: false },
    { text: "نعمل صورة جديدة نحطها في ذكرىات", done: false },
    { text: "نقعد مع بعض في الممشي نتكلم عن كل حاجه حصلت في 2026 حلو او وحش ونحاول نغير الوحش كلو", done: false }
  ]);
  const chList = document.getElementById("challengesList");
  const chInput = document.getElementById("challengeInput");
  const chProgressText = document.getElementById("challengesProgressText");
  const chProgressBar = document.getElementById("challengesProgressBar");

  function renderChallenges() {
    if (!chList) return;
    const total = challenges.length;
    const doneCount = challenges.filter((c) => c.done).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    if (chProgressText) chProgressText.textContent = `الإنجاز: ${doneCount} من ${total} (${pct}%)`;
    if (chProgressBar) chProgressBar.style.width = `${pct}%`;

    chList.innerHTML = "";
    challenges.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "challenge-item";
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = `challenge-toggle${item.done ? " done" : ""}`;
      toggle.textContent = `${item.done ? "✅" : "⬜"} ${item.text}`;
      toggle.addEventListener("click", () => {
        challenges[idx].done = !challenges[idx].done;
        write(KEYS.challenges, challenges);
        renderChallenges();
      });
      const del = document.createElement("button");
      del.type = "button";
      del.className = "challenge-del";
      del.textContent = "✕";
      del.addEventListener("click", () => {
        challenges.splice(idx, 1);
        write(KEYS.challenges, challenges);
        renderChallenges();
      });
      li.append(toggle, del);
      chList.appendChild(li);
    });
  }

  document.getElementById("addChallengeBtn")?.addEventListener("click", () => {
    const text = (chInput?.value || "").trim();
    if (!text) return;
    challenges.unshift({ text, done: false });
    write(KEYS.challenges, challenges);
    chInput.value = "";
    renderChallenges();
  });

  let notes = read(KEYS.yourTurn, []);
  const ytInput = document.getElementById("yourTurnInput");
  const ytSaved = document.getElementById("yourTurnSaved");

  function renderNotes() {
    if (!ytSaved) return;
    ytSaved.innerHTML = notes.map((n) =>
      `<div class="saved-card"><div class="saved-meta">${n.date}</div><div class="saved-body">${n.text}</div></div>`
    ).join("");
  }

  const QUESTION_BANK = [
    "1. ايه اكتر حاجه حصلت مش هتنسيها السنه دي؟",
    "2. إيه النفسك يحصل في السنه الجديده؟",
    "3. ايه رايك اول مقابل لينا في السنه الجديده تكون في الممشي ؟",
    "4. إيه أكتر ذكرى من الـ 28 مستحيل تنسيها؟",
    "5. لو ليكي أمنية واحدة ليا في 2027 تبقى إيه؟"
  ];
  const presetsWrap = document.getElementById("qaPresets");
  const qInput = document.getElementById("qaQuestionInput");
  const aInput = document.getElementById("qaAnswerInput");
  const qaStatus = document.getElementById("qaCopyStatus");
  const qaPinned = document.getElementById("qaPinnedList");

  if (presetsWrap && qInput) {
    presetsWrap.innerHTML = "";
    presetsWrap.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:14px;";
    QUESTION_BANK.forEach((questionText, idx) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "mini-pill";
      pill.textContent = `سؤال ${idx + 1}`;
      pill.title = questionText;
      pill.addEventListener("click", () => {
        presetsWrap.querySelectorAll(".mini-pill").forEach((b) => b.classList.remove("active"));
        pill.classList.add("active");
        qInput.value = questionText;
        aInput?.focus();
      });
      presetsWrap.appendChild(pill);
    });
    presetsWrap.querySelector(".mini-pill")?.classList.add("active");
    qInput.value = QUESTION_BANK[0];
  }

  function renderPinnedQa() {
    if (!qaPinned) return;
    qaPinned.innerHTML = PINNED_QA_ANSWERS.map((item) =>
      `<div class="saved-card"><div class="saved-meta">${item.date || "مثبّت"}</div><div class="saved-body"><b>س:</b> ${item.q}<br><b>ج:</b> ${item.a}</div></div>`
    ).join("");
  }

  document.getElementById("sendQaWhatsAppBtn")?.addEventListener("click", () => {
    const q = (qInput?.value || "").trim();
    const a = (aInput?.value || "").trim();
    if (!q || !a) {
      if (qaStatus) qaStatus.textContent = "اكتب السؤال والرد الأول قبل الإرسال.";
      return;
    }
    const msg = `💬 سؤال ورد من موقع 2027:\nس: ${q}\nج: ${a}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  document.getElementById("sendYourTurnWhatsAppBtn")?.addEventListener("click", () => {
    const draft = (ytInput?.value || "").trim();
    if (draft) {
      notes.unshift({ text: draft, date: new Date().toLocaleDateString("ar-EG") });
      write(KEYS.yourTurn, notes);
      ytInput.value = "";
      renderNotes();
      celebrate(4);
    }
    const textToSend = draft || notes[0]?.text || "";
    if (!textToSend) { alert("اكتبي رسالة الأول عشان تتبعت على واتساب."); return; }
    const msg = `✍️ رسالة من «دورك» (موقع 2027):\n${textToSend}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  document.getElementById("sendChallengesWhatsAppBtn")?.addEventListener("click", () => {
    if (!challenges.length) { alert("مفيش تحديات لإرسالها."); return; }
    const lines = challenges.map((c, i) => `${i + 1}. ${c.done ? "✅" : "⬜"} ${c.text}`);
    const msg = `🎯 تحديات 2027:\n${lines.join("\n")}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  renderChallenges();
  renderNotes();
  renderPinnedQa();
})();