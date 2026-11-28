(function () {
  const A = window.Amaecom;
  const C = window.AMAECOM_CHAT;
  const KEY = "amaecom.chat";

  function load() {
    try { return JSON.parse(window.sessionStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function save() {
    try { window.sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
  }
  const state = load() || { name: "", open: false, messages: [] };

  const root = document.createElement("div");
  root.className = "chat";
  root.innerHTML =
    '<section class="chat-panel" id="chat-panel" role="dialog" aria-label="' + A.esc(C.title) + '" aria-modal="false">' +
    '<header class="chat-head"><div><h2>' + A.esc(C.title) + '</h2><p id="chat-sub">' + A.esc(C.botName) + '</p></div>' +
    '<button class="chat-close" type="button" id="chat-close" aria-label="Close chat">&times;</button></header>' +
    '<p class="chat-demo"><strong>Demo.</strong> ' + A.esc(C.demoNotice) + "</p>" +
    '<div class="chat-log" id="chat-log" role="log" aria-live="polite" aria-label="Conversation"></div>' +
    '<div class="chat-suggest" id="chat-suggest" aria-label="Suggested questions"></div>' +
    '<form class="chat-form" id="chat-form" autocomplete="off">' +
    '<div class="chat-name" id="chat-name-row"><label class="visually-hidden" for="chat-name">Your name</label>' +
    '<input id="chat-name" type="text" maxlength="40" placeholder="' + A.esc(C.namePlaceholder) + '"></div>' +
    '<div class="chat-send"><label class="visually-hidden" for="chat-input">Message</label>' +
    '<input id="chat-input" type="text" maxlength="500" placeholder="' + A.esc(C.messagePlaceholder) + '">' +
    '<button type="submit">Send</button></div></form></section>' +
    '<button class="chat-launcher" type="button" id="chat-launcher" aria-expanded="false" aria-controls="chat-panel" aria-label="Open demo chat">' +
    '<span>' + A.esc(C.launcherLabel) + '</span><small>Demo</small></button>';
  document.body.appendChild(root);

  const $ = (id) => root.querySelector("#" + id);
  const panel = $("chat-panel"), launcher = $("chat-launcher"), log = $("chat-log");
  const input = $("chat-input"), nameInput = $("chat-name"), nameRow = $("chat-name-row"), sub = $("chat-sub");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  nameInput.value = state.name;

  function userLabel() { return state.name || C.defaultUserName; }

  function fill(text) {
    const s = A.location.get();
    const branches = s ? s.branches.map((b) => b.name + (b.town ? ", " + b.town : "") + ": " + b.phone).join("\n") : "";
    const map = { phone: A.contact.phone, email: A.contact.email, hours: A.contact.hours, state: s ? s.name : "", branches };
    return text.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in map ? map[k] : m));
  }

  function pickTopic(text) {
    const t = " " + text.toLowerCase().replace(/[^a-z0-9 ]/g, " ") + " ";
    let best = null, bestScore = 0;
    Object.keys(C.topics).forEach((key) => {
      const score = C.topics[key].keywords.filter((k) => t.includes(" " + k + " ") || (k.length > 3 && t.includes(k))).length;
      if (score > bestScore) { best = key; bestScore = score; }
    });
    return best;
  }

  function topicReply(key) {
    const topic = key ? C.topics[key] : C.fallback;
    let text = topic.reply;
    if (key === "stores") {
      const s = A.location.get();
      if (!s) text = topic.replyNoState;
      else if (!s.branches.length) text = topic.replyNoBranch;
    }
    const noState = key === "stores" && !A.location.get();
    const actions = noState ? [{ label: "Choose your state", action: "choose-state" }] : topic.actions || [];
    return { from: "bot", text: fill(text), links: topic.links || [], actions };
  }

  function renderMessage(m) {
    const wrap = document.createElement("div");
    wrap.className = "msg msg-" + m.from;
    const who = document.createElement("span");
    who.className = "msg-who";
    who.textContent = m.from === "bot" ? C.botName : m.who || C.defaultUserName;
    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    m.text.split("\n").forEach((line) => { const p = document.createElement("p"); p.textContent = line; bubble.appendChild(p); });
    if ((m.links && m.links.length) || (m.actions && m.actions.length)) {
      const row = document.createElement("div");
      row.className = "msg-links";
      (m.links || []).forEach((l) => { const a = document.createElement("a"); a.href = l.href; a.textContent = l.label; row.appendChild(a); });
      (m.actions || []).forEach((x) => { const b = document.createElement("button"); b.type = "button"; b.dataset.action = x.action; b.textContent = x.label; row.appendChild(b); });
      bubble.appendChild(row);
    }
    wrap.appendChild(who);
    wrap.appendChild(bubble);
    return wrap;
  }

  function scrollDown() { log.scrollTop = log.scrollHeight; }
  function renderAll() {
    log.innerHTML = "";
    state.messages.forEach((m) => log.appendChild(renderMessage(m)));
    scrollDown();
    const named = Boolean(state.name) && state.messages.some((m) => m.from === "user");
    nameRow.hidden = named;
    sub.textContent = state.name ? C.botName + ", chatting with " + state.name : C.botName;
  }
  function push(m) { state.messages.push(m); log.appendChild(renderMessage(m)); scrollDown(); save(); }

  let typing = null;
  function bot(m) {
    if (typing) typing.remove();
    typing = document.createElement("div");
    typing.className = "msg msg-bot msg-typing";
    typing.innerHTML = '<div class="msg-bubble" aria-label="Demo assistant is typing"><i></i><i></i><i></i></div>';
    log.appendChild(typing);
    scrollDown();
    setTimeout(() => { typing.remove(); typing = null; push(m); }, reduce ? 0 : 600);
  }

  function send(text, topicKey) {
    const clean = text.trim();
    if (!clean) return;
    if (nameInput.value.trim() !== state.name) state.name = nameInput.value.trim();
    push({ from: "user", who: userLabel(), text: clean });
    nameRow.hidden = Boolean(state.name);
    sub.textContent = state.name ? C.botName + ", chatting with " + state.name : C.botName;
    bot(topicReply(topicKey || pickTopic(clean)));
  }

  function setOpen(open, focus) {
    state.open = open;
    root.classList.toggle("is-open", open);
    panel.inert = !open;
    launcher.setAttribute("aria-expanded", String(open));
    launcher.setAttribute("aria-label", open ? "Close demo chat" : "Open demo chat");
    if (open && !state.messages.length) state.messages.push({ from: "bot", text: C.welcome, links: [], actions: [] });
    if (open) { renderAll(); if (focus) setTimeout(() => input.focus(), reduce ? 0 : 200); }
    else if (focus) launcher.focus();
    save();
  }

  $("chat-suggest").innerHTML = C.suggestions.map((s, i) => '<button type="button" data-i="' + i + '">' + A.esc(s.label) + "</button>").join("");
  $("chat-suggest").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    const s = C.suggestions[Number(b.dataset.i)];
    send(s.label, s.topic);
  });
  log.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-action]");
    if (!b) return;
    if (b.dataset.action === "find-store") A.stores.open({});
    if (b.dataset.action === "choose-state") A.location.openPicker(false);
  });
  $("chat-form").addEventListener("submit", (e) => { e.preventDefault(); send(input.value); input.value = ""; input.focus(); });
  nameInput.addEventListener("change", () => { state.name = nameInput.value.trim(); save(); });
  launcher.addEventListener("click", () => setOpen(!state.open, true));
  $("chat-close").addEventListener("click", () => setOpen(false, true));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.open && !document.querySelector("dialog[open]")) setOpen(false, root.contains(document.activeElement));
  });

  panel.inert = true;
  if (state.open) setOpen(true, false);
})();
