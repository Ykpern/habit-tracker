"use strict";

function add(habits, name, id) {
  if (!name.trim()) throw new Error("Name required");
  return [...habits, { id, name: name.trim(), days: {} }];
}

function toggle(habits, id, date) {
  if (!date) throw new Error("Choose a date");
  return habits.map(habit => habit.id !== id ? habit : {
    ...habit,
    days: { ...habit.days, [date]: !habit.days[date] }
  });
}

function progress(habits, date) {
  return [habits.filter(habit => habit.days[date]).length, habits.length];
}

function initialize() {
  const $ = id => document.getElementById(id);
  const key = "ep-habits-v1";
  let habits;
  try { habits = JSON.parse(localStorage.getItem(key) || "[]"); }
  catch { habits = []; }
  if (!Array.isArray(habits)) habits = [];

  const now = new Date();
  $("date").value = [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");

  function save() {
    localStorage.setItem(key, JSON.stringify(habits));
    render();
  }

  function render() {
    const date = $("date").value;
    $("progress").textContent = progress(habits, date).join("/");
    $("items").replaceChildren();
    for (const habit of habits) {
      const row = document.createElement("li");
      const name = document.createElement("span");
      name.textContent = habit.name;
      name.className = habit.days[date] ? "done" : "";
      const complete = document.createElement("button");
      complete.textContent = habit.days[date] ? "Undo" : "Complete";
      complete.disabled = !date;
      complete.onclick = () => {
        habits = toggle(habits, habit.id, date);
        save();
      };
      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.className = "danger";
      remove.onclick = () => {
        habits = habits.filter(item => item.id !== habit.id);
        save();
      };
      const actions = document.createElement("div");
      actions.className = "actions";
      actions.append(complete, remove);
      row.append(name, actions);
      $("items").append(row);
    }
    if (!habits.length) $("items").textContent = "Add your first habit.";
  }

  $("date").addEventListener("change", render);
  $("form").addEventListener("submit", event => {
    event.preventDefault();
    try {
      habits = add(habits, $("name").value, String(Date.now()) + Math.random());
      save();
      event.target.reset();
    } catch (error) { alert(error.message); }
  });
  render();
}

if (typeof module !== "undefined") module.exports = { add, toggle, progress };
if (typeof document !== "undefined") initialize();
