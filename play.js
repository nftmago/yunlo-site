// yunlo.app: the Literal words round on the home page. Words, glosses and audio clips come from the app
// (src/lib/literal-words.ts and its bundled clips), so the site teaches exactly what the app does.
(function () {
  "use strict";
  var WORDS = [{"h":"熊猫","p":"xióngmāo","g":"animal","en":"panda","ru":"панда","e":"🐼","s":"xiongmao","parts":[["熊","bear","медведь","🐻"],["猫","cat","кошка","🐱"]]},{"h":"企鹅","p":"qǐ'é","g":"animal","en":"penguin","ru":"пингвин","e":"🐧","s":"qie","parts":[["企","on tiptoe","на цыпочках",""],["鹅","goose","гусь","🪿"]]},{"h":"长颈鹿","p":"chángjǐnglù","g":"animal","en":"giraffe","ru":"жираф","e":"🦒","s":"changjinglu","parts":[["长","long","длинный","📏"],["颈","neck","шея",""],["鹿","deer","олень","🦌"]]},{"h":"水母","p":"shuǐmǔ","g":"animal","en":"jellyfish","ru":"медуза","e":"🪼","s":"shuimu","parts":[["水","water","вода","💧"],["母","mother","мать","👩"]]},{"h":"海豹","p":"hǎibào","g":"animal","en":"seal","ru":"тюлень","e":"🦭","s":"haibao","parts":[["海","sea","море","🌊"],["豹","leopard","леопард","🐆"]]},{"h":"恐龙","p":"kǒnglóng","g":"animal","en":"dinosaur","ru":"динозавр","e":"🦖","s":"konglong","parts":[["恐","terror","ужас","😱"],["龙","dragon","дракон","🐉"]]},{"h":"电脑","p":"diànnǎo","g":"thing","en":"computer","ru":"компьютер","e":"💻","s":"diannao","parts":[["电","electric","электрический","⚡"],["脑","brain","мозг","🧠"]]},{"h":"火车","p":"huǒchē","g":"thing","en":"train","ru":"поезд","e":"🚆","s":"huoche","parts":[["火","fire","огонь","🔥"],["车","vehicle","повозка","🛞"]]},{"h":"外星人","p":"wàixīngrén","g":"thing","en":"alien","ru":"инопланетянин","e":"👽","s":"waixingren","parts":[["外","outer","внешний",""],["星","star","звезда","⭐"],["人","person","человек","🧍"]]},{"h":"火山","p":"huǒshān","g":"thing","en":"volcano","ru":"вулкан","e":"🌋","s":"huoshan","parts":[["火","fire","огонь","🔥"],["山","mountain","гора","⛰️"]]},{"h":"眼镜","p":"yǎnjìng","g":"thing","en":"glasses","ru":"очки","e":"👓","s":"yanjing","parts":[["眼","eye","глаз","👁️"],["镜","mirror","зеркало","🪞"]]},{"h":"红绿灯","p":"hónglǜdēng","g":"thing","en":"traffic lights","ru":"светофор","e":"🚦","s":"hongludeng","parts":[["红","red","красный","🔴"],["绿","green","зелёный","🟢"],["灯","lamp","лампа","💡"]]},{"h":"爆米花","p":"bàomǐhuā","g":"food","en":"popcorn","ru":"попкорн","e":"🍿","s":"baomihua","parts":[["爆","burst","взрыв","💥"],["米","rice","рис","🍚"],["花","flower","цветок","🌸"]]},{"h":"西红柿","p":"xīhóngshì","g":"food","en":"tomato","ru":"помидор","e":"🍅","s":"xihongshi","parts":[["西","west","запад","🧭"],["红","red","красный","🔴"],["柿","persimmon","хурма",""]]},{"h":"花生","p":"huāshēng","g":"food","en":"peanut","ru":"арахис","e":"🥜","s":"huasheng","parts":[["花","flower","цветок","🌸"],["生","be born","рождаться","🌱"]]},{"h":"土豆","p":"tǔdòu","g":"food","en":"potato","ru":"картошка","e":"🥔","s":"tudou","parts":[["土","earth","земля",""],["豆","bean","боб","🫘"]]},{"h":"方便面","p":"fāngbiànmiàn","g":"food","en":"instant noodles","ru":"лапша-минутка","e":"🍜","s":"fangbianmian","parts":[["方便","convenient","удобный",""],["面","noodles","лапша",""]]},{"h":"吹牛","p":"chuīniú","g":"word","en":"brag","ru":"хвастаться","e":"🗣️","s":"chuiniu","parts":[["吹","blow","дуть","🌬️"],["牛","ox","бык","🐂"]]},{"h":"吃醋","p":"chīcù","g":"word","en":"be jealous","ru":"ревновать","e":"😤","s":"chicu","parts":[["吃","eat","есть","🍽️"],["醋","vinegar","уксус",""]]},{"h":"马马虎虎","p":"mǎmahūhū","g":"word","en":"so-so","ru":"так себе","e":"🤷","s":"mamahuhu","parts":[["马","horse","лошадь","🐴"],["马","horse","лошадь","🐴"],["虎","tiger","тигр","🐯"],["虎","tiger","тигр","🐯"]]},{"h":"人山人海","p":"rénshānrénhǎi","g":"word","en":"huge crowds","ru":"толпы людей","e":"👥","s":"renshanrenhai","parts":[["人","people","люди","🧍"],["山","mountain","гора","⛰️"],["人","people","люди","🧍"],["海","sea","море","🌊"]]},{"h":"黑客","p":"hēikè","g":"word","en":"hacker","ru":"хакер","e":"🕶️","s":"heike","parts":[["黑","black","чёрный","⚫"],["客","guest","гость",""]]},{"h":"跳槽","p":"tiàocáo","g":"word","en":"change jobs","ru":"сменить работу","e":"💼","s":"tiaocao","parts":[["跳","jump","прыгать",""],["槽","trough","кормушка",""]]}];

  var T = {
    en: { title: "Literal words", run: "in a row", ask: "What is it?", next: "Next word", listen: "Listen", label: "Literal words game", hint: "Tap a tile to hear the word",
      score: "See your score", again: "Play again", got: function (n, of) { return "You got " + n + " of " + of + " right."; }, more: "More than 200 words like these are waiting in Yunlo." },
    ru: { title: "Дословно", run: "подряд", ask: "Что это?", next: "Следующее слово", listen: "Слушать", label: "Игра «Дословно»", hint: "Нажмите на плитку, чтобы послушать слово",
      score: "Результат", again: "Сыграть ещё", got: function (n, of) { return "Вы угадали " + n + " из " + of + "."; }, more: "В Yunlo больше 200 таких слов." }
  };
  var root = document.documentElement;
  var lang = function () { return root.getAttribute("data-lang") === "ru" ? "ru" : "en"; };
  var $ = function (id) { return document.getElementById(id); };
  var tilesEl = $("tiles"), askEl = $("ask"), optsEl = $("options"), nextEl = $("next"), runEl = $("run"), hintEl = $("hint"), endEl = $("end"), gameEl = $("game");
  // A round on the site is ROUND words, then a score card that points to the app.
  var ROUND = 10, played = 0, score = 0, ended = false;

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  var SPEAKER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

  // Order: the panda first (it is on the app's Play screen), then the rest shuffled; reshuffle when all are seen.
  var rest = []; for (var i = 1; i < WORDS.length; i++) rest.push(i);
  var queue = [0].concat(shuffle(rest));
  var cur = null, options = [], picked = -1, run = 0, clips = {};

  function play(w) {
    try {
      var a = clips[w.s] || (clips[w.s] = new Audio("audio/" + w.s + ".m4a"));
      a.currentTime = 0;
      var p = a.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  function newRound() {
    if (!queue.length) {
      var all = []; for (var k = 0; k < WORDS.length; k++) all.push(k); queue = shuffle(all);
      if (WORDS[queue[0]] === cur) queue.push(queue.shift());
    }
    cur = WORDS[queue.shift()];
    var same = WORDS.filter(function (w) { return w.g === cur.g && w !== cur; });
    options = shuffle([cur].concat(shuffle(same).slice(0, 2)));
    picked = -1;
    render();
  }

  function render() {
    if (!cur) return;
    var L = lang(), t = T[L];
    document.title = L === "ru" ? "Yunlo: китайский для жизни и работы" : "Yunlo: Chinese for everyday life and work";
    gameEl.classList.toggle("ended", ended);
    if (endEl) {
      endEl.querySelector(".end-score").textContent = t.got(score, ROUND);
      endEl.querySelector(".end-more").textContent = t.more;
      endEl.querySelector(".again span").textContent = t.again;
    }
    document.querySelectorAll("#game [data-t]").forEach(function (n) { n.textContent = t[n.getAttribute("data-t")]; });
    $("game").setAttribute("aria-label", t.label);

    // The characters, each a tile with its own meaning underneath; "+" sits between tiles (CSS).
    tilesEl.innerHTML = "";
    tilesEl.setAttribute("data-n", String(cur.parts.length));
    cur.parts.forEach(function (p) {
      var col = el("div", "col");
      var tile = el("button", "tile", p[0]);
      tile.type = "button"; tile.lang = "zh-Hans";
      tile.setAttribute("aria-label", p[0] + ", " + (L === "ru" ? p[2] : p[1]));
      tile.addEventListener("click", function () { play(cur); });
      col.appendChild(tile);
      var lab = el("span", "label");
      if (p[3]) lab.appendChild(el("span", "le", p[3] + " "));
      lab.appendChild(document.createTextNode(L === "ru" ? p[2] : p[1]));
      col.appendChild(lab);
      tilesEl.appendChild(col);
    });

    // "= ?" until answered, then "= 熊猫 xióngmāo ▶".
    askEl.innerHTML = "";
    askEl.appendChild(el("span", "eq", "="));
    if (picked < 0) {
      askEl.appendChild(el("span", "q", t.ask));
    } else {
      var hz = el("span", "hz", cur.h); hz.lang = "zh-Hans";
      askEl.appendChild(hz);
      askEl.appendChild(el("span", "py", cur.p));
      var say = el("button", "say"); say.type = "button"; say.innerHTML = SPEAKER; say.setAttribute("aria-label", t.listen);
      say.addEventListener("click", function () { play(cur); });
      askEl.appendChild(say);
    }

    // Three picture answers; after an answer each shows its Chinese too, so the wrong ones teach a word as well.
    optsEl.innerHTML = "";
    options.forEach(function (w, i) {
      var b = el("button", "opt"); b.type = "button";
      b.appendChild(el("span", "em", w.e));
      var z = el("span", "zh" + (picked < 0 ? " hide" : ""), w.h); z.lang = "zh-Hans";
      if (picked < 0) z.setAttribute("aria-hidden", "true");
      b.appendChild(z);
      b.appendChild(el("span", "tx", L === "ru" ? w.ru : w.en));
      if (picked >= 0) {
        b.disabled = true;
        if (w === cur) b.classList.add("right");
        else if (i === picked) b.classList.add("wrong");
        else b.classList.add("dim");
      }
      b.addEventListener("click", function () { answer(i); });
      optsEl.appendChild(b);
    });

    nextEl.hidden = picked < 0;
    hintEl.hidden = picked >= 0;
    nextEl.querySelector("[data-t]").textContent = played >= ROUND ? t.score : t.next;
  }

  function answer(i) {
    if (picked >= 0) return;
    picked = i;
    var right = options[i] === cur;
    played += 1; if (right) score += 1;
    run = right ? run + 1 : 0;
    runEl.textContent = String(run);
    runEl.classList.remove("pop"); void runEl.offsetWidth; if (right) runEl.classList.add("pop");
    play(cur);
    render();
    nextEl.focus({ preventScroll: true });
  }

  function next() {
    if (played < ROUND) { newRound(); return; }
    // Keep the card's height while it shows the score, so the page does not jump.
    gameEl.style.minHeight = gameEl.offsetHeight + "px";
    ended = true; render();
    var again = endEl.querySelector(".again"); if (again) again.focus({ preventScroll: true });
  }
  function restart() { played = 0; score = 0; ended = false; gameEl.style.minHeight = ""; newRound(); }
  if (tilesEl) {
    nextEl.addEventListener("click", next);
    if (endEl) endEl.querySelector(".again").addEventListener("click", restart);
    newRound();
  }

  // Language: the select in the header; saved for next time; the round stays where it is.
  var sel = $("lang");
  if (sel) {
    sel.value = lang();
    sel.addEventListener("change", function () {
      var l = sel.value === "ru" ? "ru" : "en";
      root.setAttribute("data-lang", l); root.lang = l;
      try { localStorage.setItem("yunlo-lang", l); } catch (e) {}
      render();
    });
  }

  // Scenes arrive as they come into view.
  var scenes = document.querySelectorAll(".scene");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.25 });
    scenes.forEach(function (s) { io.observe(s); });
  } else {
    scenes.forEach(function (s) { s.classList.add("in"); });
  }
  // The header gets a hairline once the page has scrolled (phones show it as a solid bar).
  var top = document.querySelector(".top");
  if (top) {
    var onScroll = function () { top.classList.toggle("scrolled", window.scrollY > 4); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
  window.__yunloReady = true;
})();
