const $ = (id) => document.getElementById(id);
const tasks = [
  [
    "Bạn muốn xin báo giá. Bạn sẽ nói gì?",
    "报价",
    "bàojià · báo giá",
    ["能先打样吗？", "报价发我一下。", "起订量多少？"],
    1,
    "Gửi báo giá cho tôi nhé.",
  ],
  [
    "Bạn muốn làm mẫu trước khi đặt hàng.",
    "打样",
    "dǎyàng · làm mẫu",
    ["能先打样吗？", "报价发我一下。", "五百件单价多少？"],
    0,
    "Làm mẫu trước được không?",
  ],
  [
    "Bạn muốn biết số lượng đặt tối thiểu.",
    "起订量",
    "qǐdìngliàng · số lượng đặt hàng tối thiểu",
    ["样品交期多久？", "这个价格可以。", "起订量多少？"],
    2,
    "Số lượng đặt tối thiểu là bao nhiêu?",
  ],
];
let index = 0,
  score = 0,
  clip;
function render() {
  const task = tasks[index];
  $("progress").innerHTML = tasks.map((_, i) => '<span class="' + (i < index ? "done" : "") + '"></span>').join("");
  $("answers").replaceChildren();
  $("next").hidden = true;
  $("result").textContent = "";
  if (!task) {
    $("card").innerHTML =
      "<strong>" +
      score +
      " / 3</strong><h2>Bạn đã luyện xong ba tình huống!</h2><p>Thử thêm năm từ trong câu đố hôm nay.</p>";
    $("answers").innerHTML = '<a class="primary" href="../challenge/?lang=vi">Chơi tiếp →</a>';
    return;
  }
  const [prompt, word, hint, choices, key, answer] = task;
  $("card").innerHTML = "<strong lang='zh'>" + word + "</strong><button>▶ " + hint + "</button><h2>" + prompt + "</h2>";
  clip = new Audio("word-" + index + ".m4a");
  $("card").querySelector("button").onclick = () => clip.play().catch(() => {});
  const order = choices.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  order.forEach((i) => {
    const s = choices[i];
    const b = document.createElement("button");
    b.textContent = s;
    b.lang = "zh";
    $("answers").append(b);
    b.onclick = () => {
      for (const other of $("answers").children) other.disabled = true;
      if (i === key) score++;
      else {
        b.className = "wrong";
        b.textContent = "× " + s;
      }
      const correct = $("answers").children[order.indexOf(key)];
      correct.className = "right";
      correct.textContent = "✓ " + choices[key];
      $("result").textContent =
        (i === key ? "✓ Chính xác!" : "Hãy thử câu này nhé.") + "\n" + choices[key] + " · " + answer;
      clip.pause();
      clip = new Audio("line-" + index + ".m4a");
      clip.play().catch(() => {});
      $("next").hidden = false;
      $("next").textContent = index === 2 ? "Xem kết quả" : "Tiếp tục →";
    };
  });
}
$("next").onclick = () => {
  clip.pause();
  index++;
  render();
};
render();
