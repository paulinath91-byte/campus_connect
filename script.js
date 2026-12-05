const $ = (id) => document.getElementById(id);
$("year").textContent = new Date().getFullYear();

// Mobile navigation
$("menuBtn").addEventListener("click", () => $("nav")?.classList.toggle("open"));
const nav = document.querySelector(".topbar nav");
$("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));

// Lost & Found notices
const notices = JSON.parse(localStorage.getItem("campusNotices") || "[]");
function renderNotices() {
  const list = $("lostList");
  list.innerHTML = "";
  if (!notices.length) {
    list.innerHTML = '<p class="empty">No notices yet. Add the first one!</p>';
    return;
  }
  notices.slice().reverse().forEach(item => {
    const card = document.createElement("div");
    card.className = "notice";
    const title = document.createElement("b");
    title.textContent = item.status + ": " + item.name;
    const place = document.createElement("span");
    place.textContent = " · " + item.place;
    card.append(title, place);
    list.appendChild(card);
  });
}
$("lostForm").addEventListener("submit", event => {
  event.preventDefault();
  notices.push({name: $("itemName").value.trim(), status: $("itemStatus").value, place: $("itemPlace").value.trim()});
  localStorage.setItem("campusNotices", JSON.stringify(notices));
  event.target.reset();
  renderNotices();
});
renderNotices();

// Attendance calculator
function calculateAttendance(event) {
  if (event) event.preventDefault();
  const attended = Number($("attended").value);
  const held = Number($("held").value);
  if (held <= 0 || attended < 0 || attended > held) {
    $("attendanceMessage").textContent = "Please enter valid class numbers.";
    $("percentage").textContent = "—";
    $("attendanceBar").style.width = "0%";
    return;
  }
  const percent = Math.round(attended / held * 100);
  $("percentage").textContent = percent + "%";
  $("attendanceMessage").textContent = percent >= 75 ? "You're meeting the 75% mark. Keep it up!" : "You may need to attend more classes to reach 75%.";
  $("attendanceBar").style.width = percent + "%";
}
$("attendanceForm").addEventListener("submit", calculateAttendance);
calculateAttendance();

// Study reminders
let reminders = JSON.parse(localStorage.getItem("campusReminders") || "[]");
function renderReminders() {
  const list = $("reminderList");
  list.innerHTML = "";
  reminders.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.setAttribute("aria-label", "Mark reminder complete");
    check.addEventListener("change", () => {
      reminders[index].done = check.checked;
      saveReminders();
      renderReminders();
    });
    const text = document.createElement("span");
    text.textContent = task.text;
    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      reminders.splice(index, 1);
      saveReminders();
      renderReminders();
    });
    li.append(check, text, remove);
    list.appendChild(li);
  });
}
function saveReminders() {
  localStorage.setItem("campusReminders", JSON.stringify(reminders));
}
$("reminderForm").addEventListener("submit", event => {
  event.preventDefault();
  const value = $("reminderInput").value.trim();
  if (!value) return;
  reminders.push({text: value, done: false});
  saveReminders();
  $("reminderInput").value = "";
  renderReminders();
});
renderReminders();
