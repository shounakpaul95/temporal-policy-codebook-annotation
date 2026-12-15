// Settings of the annotation site. Edit this file only.
window.CONFIG = {
  id: 'yearend-1',                       // names the saved answers in the browser and in the table; change it for a new round
  title: 'Policy change annotation',
  intro: 'You will read how a platform changed one part of its content moderation policy between two dates. For each case you judge the kind of change (order), what it does to the range of content covered (coverage) and to how strictly that content is treated (restrictiveness). The answer of the model is shown for each case; please judge it yourself and change it where you disagree.',
  // Where the answers go. Without a url the answers stay in the browser and can be downloaded (see backend/README.md).
  sync: {
    url: 'https://script.google.com/macros/s/AKfycbwik2MmS2C0hIUfaMNiD0S_S1jPcnubOxG9RtysySgd2fqxMmRBvn7t-bPQudeROBez/exec',            // the web address of the receiving script, for example a Google Apps Script web app
    mode: 'no-cors'     // 'no-cors' for Google Apps Script; 'cors' if the receiver allows it and you want to read its reply
  }
};
