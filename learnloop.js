const h = document.getElementById("hp");
["s-home", "s-lesson"].forEach(function (i) {
  var e = document.getElementById(i).cloneNode(true);
  e.removeAttribute("id");
  h.appendChild(e);
});
