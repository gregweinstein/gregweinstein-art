/* Site tracking for gregweinstein.art.

   The site is one page that swaps views in place, so a plain analytics tag
   would only ever count "the home page". This file fixes that without
   touching the page's own code:

   1. Every view gets its own address: #process, #about, #commissions, and
      #work/<section>/<key> for each artwork. Those links can be shared or
      UTM-tagged, and opening one goes straight to that view.
   2. Every view change is counted as its own page view in Google Analytics 4.
   3. Inquiry emails, gallery links, the Visit The Hub button and zooming
      into a piece are counted as events, with the piece they came from.

   Set MEASUREMENT_ID to the G- ID from Google Analytics. Until then the file
   still gives every view its own address but sends nothing anywhere. */
(function(){
  var MEASUREMENT_ID = "G-XXXXXXXXXX";
  var live = /^G-[A-Z0-9]{6,}$/.test(MEASUREMENT_ID) && MEASUREMENT_ID !== "G-XXXXXXXXXX";

  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  if(live){
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", MEASUREMENT_ID, { send_page_view: false });
  }
  function send(name, params){ if(live) gtag("event", name, params || {}); }

  function plain(html){
    var d = document.createElement("div");
    d.innerHTML = html || "";
    return (d.textContent || "").trim();
  }

  /* section name in the address -> the page's own list and opener. The lists
     are top-level consts in the page script, so they are read by name. */
  var SECTIONS = {
    piece:      { list: function(){ return typeof PIECES !== "undefined" ? PIECES : null; },      fn: "showPiece" },
    gallery:    { list: function(){ return typeof POPART !== "undefined" ? POPART : null; },      fn: "showPopArt" },
    studio:     { list: function(){ return typeof STUDIO !== "undefined" ? STUDIO : null; },      fn: "showStudio" },
    commission: { list: function(){ return typeof COMMISSIONS !== "undefined" ? COMMISSIONS : null; }, fn: "showCommissioned" }
  };
  var PAGES = { home: "showHome", process: "showProcess", about: "showAbout", commissions: "showCommissions" };
  var TITLES = { home: "Work", process: "Process", about: "About", commissions: "Commissions" };

  function find(section, key){
    var list = SECTIONS[section] && SECTIONS[section].list();
    if(!list) return null;
    if(Array.isArray(list)) return list.filter(function(x){ return x.key === key; })[0] || null;
    return list[key] || null;
  }

  var current = { piece: "", section: "" };

  function pageView(hash, title){
    var url = location.pathname + location.search + hash;
    if(location.hash !== hash){
      try { history.replaceState(null, "", url); } catch(e){}
    }
    document.title = title === "Work" ? "Greg Weinstein" : title + " | Greg Weinstein";
    send("page_view", {
      page_location: location.origin + url,
      page_path: "/" + (hash ? hash.slice(1) : ""),
      page_title: title,
      artwork: current.piece || undefined,
      artwork_section: current.section || undefined
    });
  }

  function wrap(name, after){
    var orig = window[name];
    if(typeof orig !== "function") return;
    window[name] = function(){
      var r = orig.apply(this, arguments);
      try { after.apply(this, arguments); } catch(e){}
      return r;
    };
  }

  Object.keys(PAGES).forEach(function(page){
    wrap(PAGES[page], function(){
      current = { piece: "", section: "" };
      pageView(page === "home" ? "" : "#" + page, TITLES[page]);
    });
  });
  Object.keys(SECTIONS).forEach(function(section){
    wrap(SECTIONS[section].fn, function(key){
      var item = find(section, key);
      if(!item) return;
      var title = plain(item.title);
      current = { piece: title, section: section };
      pageView("#work/" + section + "/" + key, title);
    });
  });

  /* clicks that matter, with the piece on screen when they happened */
  document.addEventListener("click", function(e){
    var t = e.target;
    var a = t.closest && t.closest("a[href]");
    var where = { artwork: current.piece || undefined, artwork_section: current.section || undefined };
    if(a){
      var href = a.getAttribute("href") || "";
      if(href.indexOf("mailto:") === 0){
        var m = /subject=([^&]*)/.exec(href);
        where.inquiry_subject = m ? decodeURIComponent(m[1]) : "";
        where.link_text = (a.textContent || "").trim();
        send("generate_lead", where);
      } else if(/^https?:/.test(href) && a.hostname !== location.hostname){
        where.link_url = href;
        where.link_text = (a.textContent || "").trim();
        send("outbound_click", where);
      }
      return;
    }
    var b = t.closest && t.closest("button");
    if(b && /visit the hub/i.test(b.textContent || "")){
      send("visit_hub_click", where);
      return;
    }
    if(t.closest && t.closest("#viewer")){
      var v = t.closest("#viewer");
      /* the page toggles the class on this same click, so read it after */
      setTimeout(function(){
        if(v.classList.contains("zoomed")) send("zoom_artwork", where);
      }, 0);
    }
  }, true);

  /* open the view named in the address, or count the home page */
  function route(){
    var h = location.hash.replace(/^#/, "");
    var parts = h.split("/");
    if(parts[0] === "work" && SECTIONS[parts[1]] && find(parts[1], parts[2])){
      window[SECTIONS[parts[1]].fn](parts[2]);
    } else if(PAGES[h] && h !== "home"){
      window[PAGES[h]]();
    } else {
      current = { piece: "", section: "" };
      pageView("", "Work");
    }
  }
  window.addEventListener("hashchange", route);
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", route);
  else route();
})();
