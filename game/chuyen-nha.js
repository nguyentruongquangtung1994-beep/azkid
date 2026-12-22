/* 22/12/2026: game chuyển từ vocab.azenglish.vn/azkid/game/ về kid.azenglish.vn/game/. Lần mở đầu tiên trên mỗi máy: lấy sao, mã sổ liên lạc và tranh tô đã lưu ở tên miền cũ. */
(function () {
  var CO = "azkid-chuyen-xong", CU = "https://vocab.azenglish.vn";
  if (/\/game$/.test(location.pathname)) { location.replace(location.pathname + "/" + location.search + location.hash); return; }   // gõ thiếu dấu / cuối
  if (location.hostname !== "kid.azenglish.vn") return;
  try { if (localStorage.getItem(CO)) return; } catch (e) { return; }
  function sao(s) { try { return (JSON.parse(s) || {}).stars || 0; } catch (e) { return 0; } }
  function chay() {
    var f = document.createElement("iframe"); f.style.display = "none"; f.src = CU + "/azkid/game/chuyen.html"; f.setAttribute("aria-hidden", "true");
    window.addEventListener("message", function nhan(e) {
      if (e.origin !== CU || !e.data || !e.data.azkidChuyen) return;
      window.removeEventListener("message", nhan);
      var ls = e.data.ls || {}, tr = e.data.tranh || [], doi = false;
      function xong() { try { localStorage.setItem(CO, "1"); } catch (x) {} f.remove(); if (doi) location.reload(); }
      try {
        for (var k in ls) {
          var co = localStorage.getItem(k);
          if (k === "azkid-pp1" ? sao(ls[k]) > sao(co) : co == null) { localStorage.setItem(k, ls[k]); if (k !== "azkid-ma") doi = true; }
        }
      } catch (x) {}
      if (!tr.length) return xong();
      var r = indexedDB.open("azkid-tomau", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("t"); };
      r.onerror = function () { f.remove(); };
      r.onsuccess = function () {
        var t = r.result.transaction("t", "readwrite"), st = t.objectStore("t"), g = st.getAllKeys();
        g.onsuccess = function () { tr.forEach(function (x) { if (g.result.indexOf(x[0]) < 0) { st.put(x[1], x[0]); if (/to-mau/.test(location.pathname)) doi = true; } }); };
        t.oncomplete = function () { r.result.close(); xong(); };
        t.onerror = t.onabort = function () { f.remove(); };
      };
    });
    document.body.appendChild(f);
  }
  if (document.body) chay(); else document.addEventListener("DOMContentLoaded", chay);
})();
