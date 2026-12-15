/* show a small ▼ at the bottom of a scrolling panel while there is more below */
(function(){
  var ids = ['sc-panel', 'quiz'];
  function check(){
    for (var i = 0; i < ids.length; i++){
      var el = document.getElementById(ids[i]);
      if (!el) continue;
      var more = !el.hidden && el.scrollHeight - el.clientHeight > 6 && el.scrollTop + el.clientHeight < el.scrollHeight - 6;
      if (el.classList.contains('more') !== more) el.classList.toggle('more', more);
    }
  }
  document.addEventListener('scroll', check, true);
  window.addEventListener('resize', check);
  setInterval(check, 400);
})();
