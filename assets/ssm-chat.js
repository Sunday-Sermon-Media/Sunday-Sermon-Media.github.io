/* Sunday Sermon Media instant FAQ chat. Logs sessions through the site's public Web3Forms key. */
(function () {
  if (window.__ssmChatLoaded) return;
  window.__ssmChatLoaded = true;

  var ACCESS_KEY = "87da418e-4325-41c5-8a9d-5bf08d0009eb";
  var ENDPOINT = "https://api.web3forms.com/submit";

  var PRIMARY = [
    {
      id: "q1",
      button: "How much does it cost?",
      question: "How much does it cost, and can we try it first?",
      answer: "Most small churches pay $40 a month at our small-church rate, and the standard rate is $80 a month for the same full package. Your first month is free, or I can start by making two free sample clips from one of your recent sermons so you can see how your message looks."
    },
    {
      id: "q2",
      button: "What's included?",
      question: "What does our church get?",
      answer: "Each week you get your full sermon video with a custom thumbnail, plus 4–8 captioned vertical shorts with cleaned audio. Every short comes with a ready-to-copy post caption and Scripture reference. Both rates also include a simple church website and a sermon podcast on Spotify and Apple Podcasts at no extra cost. Sunday Slides is separate: it is $0 and free forever for small churches, even without a subscription. There are no watermarks or per-PC fees, and it runs in any browser with nothing to install. It includes Live Scripture Listener and optional live captions. You can open it right now—no email, no login, and no credit card needed. If you’d like hands-off weekly sermon clips too, they’re $40/month for small churches or $80/month at the standard rate, with your first month free and no contract."
    },
    {
      id: "q3",
      button: "What do we need to do?",
      question: "What do we need to do each week?",
      answer: "Stream your service as usual, even from a phone, and after a quick one-time setup I'll grab the recording for you. You won't need to send files each week or buy new equipment. If your church doesn't livestream, a phone recording of the sermon works too."
    },
    {
      id: "q4",
      button: "Who approves and posts?",
      question: "Who approves the videos, and who posts them?",
      answer: "You approve everything before anything goes live, and the clips keep your pastor's own words and meaning. By default, I send the finished videos to your church to post on your own accounts, and I can post them for you as an optional add-on."
    },
    {
      id: "q5",
      button: "Can you make our website?",
      question: "Can you build a website for our church?",
      answer: "Yes, a simple church website is included with no setup fee, and I'll keep it updated with your service times, sermons, events, prayer requests and an online giving button. If your church already has a website, I'll move it over free."
    },
    {
      id: "q6",
      button: "Sharing with our board",
      question: "What can I show our board or council?",
      answer: "You can share your free sample clips with your board so they can see clips from your own sermons before deciding. Once your church is using the service, you'll also get a short monthly summary of the work delivered that's easy to print or email to your council."
    }
  ];

  var SECONDARY = [
    {
      id: "q7",
      button: "How does our church pay?",
      question: "How does our church pay?",
      answer: "Your church pays online by card — debit or credit — through a Square invoice or PayPal invoice. Your first month is free, and there's no setup fee."
    },
    {
      id: "q8",
      button: "Are we locked into a contract?",
      question: "Are we locked into a contract?",
      answer: "No, there's no contract, and your church can cancel anytime. There's also no setup fee, and your first month is free."
    },
    {
      id: "q9",
      button: "Will you change the pastor's voice?",
      question: "Our audio has echo or noise. Will you change the pastor's voice?",
      answer: "I'll clean up the echo, hum and room noise and level the audio so your pastor is easier to hear. The audio always comes from your pastor's real recording, and I never replace your pastor's voice with an AI voice."
    },
    {
      id: "q10",
      button: "Will your logo be on our videos?",
      question: "Will Sunday Sermon Media put its logo on our videos?",
      answer: "No, your church's videos won't have any Sunday Sermon Media logos, watermarks or end cards. Your free sample clips are delivered the same way, ready for your church's own pages."
    },
    {
      id: "q11",
      button: "Can I ask for a different clip?",
      question: "What if I want a different clip or a caption changed?",
      answer: "Just reply to the delivery email and tell me what you'd like changed. I'll make a different clip, update the captions or recut the video for you."
    },
    {
      id: "q12",
      button: "How is this different from an app?",
      question: "How is this different from a clipping app or having a volunteer do it?",
      answer: "A clipping app can work well if your church has someone with time to edit every week. I'll take care of the editing, audio cleanup and captions for you, and your files are usually ready the same day or the day after Sunday."
    }
  ];

  var transcript = [];
  var sessionLogged = false;
  var leadSubmitted = false;
  var open = false;

  function nowIso() {
    return new Date().toISOString();
  }

  function pageUrl() {
    return location.href;
  }

  function tappedList() {
    return transcript.map(function (item, i) {
      return (i + 1) + ". " + item.question + " (" + item.at + ")";
    }).join("\n");
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  var root = el("div");
  root.id = "ssm-chat-root";

  var launcher = el("button");
  launcher.id = "ssm-chat-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "ssm-chat-panel");
  launcher.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 3.5h16A2.5 2.5 0 0 1 22.5 6v8A2.5 2.5 0 0 1 20 16.5H9.2L4.4 20.4A.8.8 0 0 1 3 19.8V16A2.5 2.5 0 0 1 1.5 14V6A2.5 2.5 0 0 1 4 3.5zm1.2 4.2v1.8h13.6V7.7H5.2zm0 3.6v1.8h9.2v-1.8H5.2z"/></svg><span>Questions? Chat with us</span>';

  var panel = el("section");
  panel.id = "ssm-chat-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "false");
  panel.setAttribute("aria-labelledby", "ssm-chat-title");

  var head = el("div", "ssm-chat-head");
  var headText = el("div");
  var kicker = el("p", "ssm-chat-kicker", "Sunday Sermon Media");
  var title = el("h2", "ssm-chat-title", "Chat with Will");
  title.id = "ssm-chat-title";
  headText.appendChild(kicker);
  headText.appendChild(title);
  var closeBtn = el("button", "ssm-chat-close", "×");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Close chat");
  head.appendChild(headText);
  head.appendChild(closeBtn);

  var thread = el("div", "ssm-chat-thread");
  thread.id = "ssm-chat-thread";
  thread.setAttribute("aria-live", "polite");

  var greet = el("div", "ssm-chat-bubble ssm-chat-from-will");
  greet.innerHTML = '<span class="ssm-chat-who">Will</span><p>Hi, I\'m Will with Sunday Sermon Media. Tap a question and I\'ll answer it right here. If you want 2 free sample clips, or have a question of your own, send me a note below.</p>';
  thread.appendChild(greet);

  var choices = el("div", "ssm-chat-choices");
  choices.id = "ssm-chat-choices";

  function addQuestionButton(item, parent) {
    var btn = el("button", "ssm-chat-q", item.button);
    btn.type = "button";
    btn.setAttribute("data-qid", item.id);
    btn.addEventListener("click", function () { ask(item); });
    parent.appendChild(btn);
  }

  PRIMARY.forEach(function (item) { addQuestionButton(item, choices); });

  var moreBtn = el("button", "ssm-chat-more", "More questions");
  moreBtn.type = "button";
  moreBtn.id = "ssm-chat-more";
  moreBtn.setAttribute("aria-expanded", "false");
  moreBtn.setAttribute("aria-controls", "ssm-chat-secondary");
  choices.appendChild(moreBtn);

  var secondary = el("div", "ssm-chat-choices ssm-chat-secondary");
  secondary.id = "ssm-chat-secondary";
  secondary.hidden = true;
  SECONDARY.forEach(function (item) { addQuestionButton(item, secondary); });
  choices.appendChild(secondary);

  moreBtn.addEventListener("click", function () {
    var show = secondary.hidden;
    secondary.hidden = !show;
    moreBtn.setAttribute("aria-expanded", show ? "true" : "false");
    moreBtn.textContent = show ? "Hide more questions" : "More questions";
    if (show) secondary.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });

  thread.appendChild(choices);

  var composer = el("div", "ssm-chat-composer");
  var askBtn = el("button", "ssm-chat-ask", "Ask a question or request 2 free sample clips");
  askBtn.type = "button";
  askBtn.id = "ssm-chat-ask";

  var form = el("form", "ssm-chat-form");
  form.id = "ssm-chat-form";
  form.hidden = true;
  form.noValidate = true;
  form.innerHTML =
    '<input type="hidden" name="access_key" value="' + ACCESS_KEY + '">' +
    '<input class="ssm-chat-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<label>Name<input type="text" name="name" autocomplete="name"></label>' +
    '<label>Church name<input type="text" name="church" autocomplete="organization"></label>' +
    '<label>Email or phone<input type="text" name="contact" autocomplete="email"></label>' +
    '<label>Livestream link <span class="ssm-chat-note">(optional)</span><input type="text" name="livestream" inputmode="url"></label>' +
    '<label>Message<textarea name="message" rows="3" placeholder="Ask a question or request 2 free sample clips"></textarea></label>' +
    '<p class="ssm-chat-err" id="ssm-chat-err" role="alert"></p>' +
    '<div class="ssm-chat-form-actions">' +
      '<button class="ssm-chat-back" type="button" id="ssm-chat-back">Back</button>' +
      '<button class="ssm-chat-send" type="submit">Send</button>' +
    '</div>' +
    '<p class="ssm-chat-note">Will follows up personally. We only use your contact info to reply.</p>';

  composer.appendChild(askBtn);
  composer.appendChild(form);

  panel.appendChild(head);
  panel.appendChild(thread);
  panel.appendChild(composer);
  root.appendChild(launcher);
  root.appendChild(panel);

  function mount() {
    if (!document.body) return;
    document.body.appendChild(root);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  function scrollThread() {
    thread.scrollTop = thread.scrollHeight;
  }

  function addBubble(kind, who, text) {
    var bubble = el("div", "ssm-chat-bubble " + (kind === "visitor" ? "ssm-chat-from-visitor" : "ssm-chat-from-will"));
    var label = el("span", "ssm-chat-who", who);
    var p = el("p", "", text);
    bubble.appendChild(label);
    bubble.appendChild(p);
    thread.appendChild(bubble);
    scrollThread();
  }

  function ask(item) {
    transcript.push({
      id: item.id,
      question: item.question,
      button: item.button,
      at: nowIso()
    });
    addBubble("visitor", "You", item.question);
    addBubble("will", "Will", item.answer);
    if (item.id === "q2") {
      var slidesParagraph = el("p");
      var slidesLink = el("a", "", "Open Sunday Slides Free →");
      slidesLink.href = "https://sunday-slides.apps.grok.bot/";
      slidesLink.target = "_blank";
      slidesLink.rel = "noopener";
      slidesLink.style.color = "#8C3B30";
      slidesLink.style.fontWeight = "700";
      slidesLink.style.textDecoration = "underline";
      slidesParagraph.appendChild(slidesLink);
      thread.lastElementChild.appendChild(slidesParagraph);
      scrollThread();
    }
  }

  function setOpen(next) {
    open = next;
    panel.hidden = !next;
    launcher.setAttribute("aria-expanded", next ? "true" : "false");
    if (next) {
      closeBtn.focus({ preventScroll: true });
    } else {
      launcher.focus({ preventScroll: true });
      maybeLogFaqSession();
    }
  }

  launcher.addEventListener("click", function () { setOpen(true); });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && open) setOpen(false);
  });

  askBtn.addEventListener("click", function () {
    askBtn.hidden = true;
    form.hidden = false;
    var first = form.querySelector('input[name="name"]');
    if (first) first.focus({ preventScroll: true });
    scrollThread();
  });
  form.querySelector("#ssm-chat-back").addEventListener("click", function () {
    form.hidden = true;
    askBtn.hidden = false;
  });

  function postForm(fields, keepalive) {
    var data = new FormData();
    Object.keys(fields).forEach(function (key) {
      data.append(key, fields[key] == null ? "" : String(fields[key]));
    });
    return fetch(ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      keepalive: !!keepalive
    });
  }

  function maybeLogFaqSession() {
    if (sessionLogged || leadSubmitted) return;
    if (!transcript.length) return;
    sessionLogged = true;
    postForm({
      access_key: ACCESS_KEY,
      subject: "[SSM Chat] FAQ Log",
      from_name: "SSM Website Chat",
      page_url: pageUrl(),
      questions_tapped: tappedList(),
      tap_count: String(transcript.length),
      message: "FAQ-only chat session.\nPage: " + pageUrl() + "\nQuestions tapped:\n" + tappedList()
    }, true).catch(function () {
      sessionLogged = false;
    });
  }

  window.addEventListener("pagehide", function () { maybeLogFaqSession(); });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var err = document.getElementById("ssm-chat-err");
    err.textContent = "";
    var hp = form.querySelector('input[name="botcheck"]');
    if (hp && hp.checked) return;

    var name = form.querySelector('input[name="name"]').value.trim();
    var church = form.querySelector('input[name="church"]').value.trim();
    var contact = form.querySelector('input[name="contact"]').value.trim();
    var livestream = form.querySelector('input[name="livestream"]').value.trim();
    var message = form.querySelector('textarea[name="message"]').value.trim();

    if (!name && !church) {
      err.textContent = "Please enter your name or your church's name.";
      form.querySelector('input[name="name"]').focus();
      return;
    }
    if (!contact) {
      err.textContent = "Please enter an email or phone number so Will can follow up.";
      form.querySelector('input[name="contact"]').focus();
      return;
    }
    if (!message) {
      err.textContent = "Please write your question or ask for 2 free sample clips.";
      form.querySelector('textarea[name="message"]').focus();
      return;
    }

    var sendBtn = form.querySelector(".ssm-chat-send");
    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
    var who = church || name;
    var fields = {
      access_key: ACCESS_KEY,
      subject: "[SSM Chat] Lead / Question — " + who,
      from_name: "SSM Website Chat",
      name: name,
      church: church,
      contact: contact,
      livestream: livestream,
      message: message,
      page_url: pageUrl(),
      questions_tapped: tappedList() || "(none)",
      tap_count: String(transcript.length)
    };
    if (contact.indexOf("@") !== -1) fields.email = contact;

    postForm(fields, false).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (j) {
        if (!res.ok || j.success === false) throw new Error(j.message || "Submission failed");
        leadSubmitted = true;
        try { if (typeof fbq === 'function') { fbq('track', 'Lead'); } } catch (trackingError) {}
        sessionLogged = true;
        transcript.push({ id: "custom", question: message, button: "custom message", at: nowIso() });
        form.hidden = true;
        askBtn.hidden = true;
        addBubble("visitor", "You", message);
        addBubble("will", "Will", "Got it — Will will follow up shortly!");
      });
    }).catch(function () {
      err.textContent = "Something went wrong sending your message. You can email gospelsharepackage@gmail.com or call (417) 448-0176.";
      sendBtn.disabled = false;
      sendBtn.textContent = "Send";
    });
  });
})();
