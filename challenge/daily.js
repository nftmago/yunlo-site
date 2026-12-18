"use strict";
const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const lang = ["en", "vi", "ru"].includes(query.get("lang")) ? query.get("lang") : "en";
const t = (en, ru, vi) => ({ en, ru, vi })[lang];
const today = new Date();
const local = new Date(+today - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const valid = (d) =>
  /^20\d\d-\d\d-\d\d$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
const date = valid(query.get("day")) ? query.get("day") : local;
const day = Math.floor(Date.parse(date) / 86400000);
const offline = !!window.offlineYunlo;
const localOnly = offline || location.hostname === "127.0.0.1" || location.hostname === "localhost";
const link = (d) => location.origin + location.pathname + "?lang=" + lang + "&day=" + d;
$("offline").hidden = offline;
$("offline").textContent = t("Download offline game", "Скачать игру для занятий", "Tải trò chơi ngoại tuyến");
if (localOnly) {
  $("copy").style.display = "none";
  const openDate = document.createElement("button");
  openDate.textContent = t("Play this date", "Играть за эту дату", "Chơi ngày này");
  openDate.onclick = () => {
    if (valid($("classDate").value)) location.search = "?lang=" + lang + "&day=" + $("classDate").value;
  };
  $("teacher").insertBefore(openDate, $("link"));
}
document.documentElement.lang = lang;
$("lang").value = lang;
$("lang").onchange = () => {
  location.search = "?lang=" + $("lang").value + "&day=" + date;
};
$("date").textContent = "Yunlo  /  " + date;
$("title").textContent = t(
  "Five words. How many do you know?",
  "Пять слов. Сколько вы знаете?",
  "Bạn biết bao nhiêu trong 5 từ này?",
);
$("subtitle").textContent = t(
  "A fresh Chinese puzzle every day. Play with a friend or your whole class, no account needed.",
  "Новая загадка каждый день. Играйте с друзьями или всем классом без регистрации.",
  "Mỗi ngày một câu đố tiếng Trung mới. Chơi cùng bạn bè hoặc cả lớp, không cần tài khoản.",
);
$("class").textContent = t("For teachers", "Преподавателям", "Dành cho giáo viên");
$("class").onclick = () => {
  $("teacher").hidden = !$("teacher").hidden;
};
$("classDate").value = date;
$("teacherLabel").textContent = t(
  "Choose a date. Everyone gets the same five words.",
  "Выберите дату. Все получат одни и те же пять слов.",
  "Chọn ngày. Cả lớp sẽ nhận cùng năm từ.",
);
$("copy").textContent = t("Copy class link", "Ссылка для класса", "Sao chép liên kết lớp");
$("copy").onclick = async () => {
  const value = link(valid($("classDate").value) ? $("classDate").value : date);
  $("link").textContent = value;
  try {
    await navigator.clipboard.writeText(value);
  } catch {}
};
$("download").href = "https://apps.apple.com/app/apple-store/id6827528031?pt=128049517&ct=missions-" + lang + "&mt=8";
// Puzzle words are shared by date. Answer positions belong to this sitting.
function mix(items) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
async function start() {
  const words = window.offlineYunlo?.words ?? (await fetch("words.json").then((r) => r.json()));
  const quiz = [];
  let i = 0,
    score = 0,
    player;
  const card = $("card"),
    answers = $("answers"),
    next = $("next"),
    result = $("result");
  function add(parent, tag, value) {
    const item = document.createElement(tag);
    item.textContent = value;
    parent.append(item);
    return item;
  }
  function show() {
    player?.pause();
    next.hidden = true;
    result.textContent = "";
    card.replaceChildren();
    answers.replaceChildren();
    $("progress").replaceChildren();
    for (let n = 0; n < 5; n++) add($("progress"), "span", "").className = n < i ? "done" : "";
    if (i === 5) {
      const dragon = add(card, "img", "");
      dragon.src = window.offlineYunlo?.dragon ?? "../img/dragon-celebrate.webp";
      dragon.alt = "";
      add(card, "strong", score + " / 5");
      result.textContent = t(
        "A new challenge tomorrow.",
        "Новая загадка завтра.",
        "Hẹn bạn với thử thách mới ngày mai.",
      );
      const share = $("share");
      share.hidden = false;
      share.textContent = t("Challenge a friend", "Вызвать друга на поединок", "Thách đấu bạn bè");
      share.onclick = async () => {
        const text = "Yunlo · " + date + " · " + score + "/5";
        const message = text + "\n" + (localOnly ? quiz.join("\n") : link(date));
        try {
          if (navigator.share) await navigator.share({ text: message });
          else {
            await navigator.clipboard.writeText(message);
            result.textContent = message;
          }
        } catch (e) {
          if (e.name !== "AbortError") result.textContent = message;
        }
      };
      return;
    }
    const idx = (day * 3 + i * 8) % words.length,
      w = words[idx];
    add(card, "strong", w.h).lang = "zh";
    const listen = add(card, "button", "▶  " + w.p);
    player = new Audio(window.offlineYunlo?.clips[idx] ?? "audio/" + idx + ".m4a");
    listen.onclick = () => {
      player.currentTime = 0;
      player.play().catch(() => {
        listen.textContent = w.p;
      });
    };
    const label = w.gloss[lang];
    const others = [
      ...new Set(mix(words.filter((x) => x.h !== w.h && x.gloss[lang] !== label)).map((x) => x.gloss[lang])),
    ];
    const choices = mix([label, ...others.slice(0, 2)]);
    quiz.push(w.h + " · " + choices.join(" / "));
    for (const choice of choices) {
      const button = add(answers, "button", choice);
      button.onclick = () => {
        for (const b of answers.children) {
          b.disabled = true;
          if (b.textContent === label) {
            b.className = "right";
            b.textContent = "✓ " + label;
          } else if (b === button) {
            b.className = "wrong";
            b.textContent = "× " + choice;
          }
        }
        if (choice === label) score++;
        result.textContent = w.line + "\n" + w.translation[lang];
        next.hidden = false;
        next.textContent =
          i === 4 ? t("See score", "Результат", "Xem điểm") : t("Next word", "Дальше", "Từ tiếp theo") + " →";
      };
    }
  }
  next.onclick = () => {
    if (!next.hidden) {
      i++;
      show();
    }
  };
  show();
}
start().catch(() => {
  $("result").textContent = t("Reload to try again.", "Обновите страницу.", "Tải lại trang để thử lại.");
});
