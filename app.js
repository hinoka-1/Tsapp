// 今日の日付表示
const today = new Date().toLocaleDateString();
document.getElementById("date").textContent = "日付：" + today;

function saveTime() {
  const input = document.getElementById("timeInput").value;
  const time = parseFloat(input);

  if (isNaN(time)) return;

  let message = "";
  const messageEl = document.getElementById("message");

  if (time < 1) {
    message = "いい調子！";
    messageEl.style.color = "green";
  } else if (time < 3) {
    message = "普通くらい";
    messageEl.style.color = "orange";
  } else {
    message = "使いすぎ注意！";
    messageEl.style.color = "red";
  }

  messageEl.textContent = message;

  let data = JSON.parse(localStorage.getItem("times")) || [];
  data.unshift(time);
  data = data.slice(0, 7);
  localStorage.setItem("times", JSON.stringify(data));

  showHistory();
}

function showHistory() {
  const list = document.getElementById("history");
  list.innerHTML = "";

  let data = JSON.parse(localStorage.getItem("times")) || [];

  // 履歴表示
  data.forEach((t, i) => {
    const li = document.createElement("li");
    li.textContent = `記録${i+1}: ${t}時間`;
    list.appendChild(li);
  });

  // 平均表示
  if (data.length > 0) {
    let total = data.reduce((sum, t) => sum + t, 0);
    let avg = (total / data.length).toFixed(1);
    document.getElementById("average").textContent =
      "平均：" + avg + "時間";
  } else {
    document.getElementById("average").textContent = "";
  }
}

function resetData() {
  localStorage.removeItem("times");
  showHistory();
}

showHistory();
