/* Site tracking for gregweinstein.art, using GoatCounter
   (https://www.goatcounter.com): free, no cookies, no personal data, so no
   cookie banner is needed.

   The site is one page that swaps views in place, so a plain counter would
   only ever count "the home page". This file fixes that without touching the
   page's own code:

   1. Every view gets its own address: #process, #about, #commissions, and
      #work/<section>/<key> for each artwork. Those links can be shared or
      UTM-tagged, and opening one goes straight to that view.
   2. Every view change is counted as its own page in GoatCounter, named
      /process, /work/gallery/spider and so on, with the artwork as its title.
   3. Inquiry emails, gallery links, the Visit The Hub button and zooming
      into a piece are counted as events, named with the piece they came from.

   Set SITE_CODE to the code chosen when signing up (the "gregweinstein" in
   gregweinstein.goatcounter.com). Until then the file still gives every view
   its own address but sends nothing anywhere. */
(function(){
  var SITE_CODE = "gregweinstein";
  var live = /^[a-z0-9-]+$/.test(SITE_CODE);

  /* count.js loads async; hits made before it arrives wait in this queue */
  var queue = [];
  function flush(){
    var gc = window.goatcounter;
    if(!gc || typeof gc.count !== "function") return false;
    while(queue.length) gc.count(queue.shift());
    return true;
  }
  if(live){
    window.goatcounter = { no_onload: true, endpoint: "https://" + SITE_CODE + ".goatcounter.com/count" };
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + SITE_CODE + ".goatcounter.com/count");
    s.onload = flush;
    document.head.appendChild(s);
  }
  /* PostHog (posthog.com, US cloud, free plan) runs alongside GoatCounter:
     city, time on page, clicks, where visitors came from, session replays and
     heatmaps. POSTHOG_TOKEN is the project token from PostHog's Project
     settings (starts with "phc_"); it is meant for public pages and can only
     send data. Empty = PostHog off. */
  var POSTHOG_TOKEN = "phc_DeW7CCgm5Mn9UX7x3FHLbv6sC9mykiiHn5FK4BXkokz9";
  var ph = /^phc_/.test(POSTHOG_TOKEN);
  if(ph){
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags on onFeatureFlags onSessionId identify setPersonProperties group resetGroups reset get_distinct_id get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    posthog.init(POSTHOG_TOKEN, {
      api_host: "https://us.i.posthog.com",
      defaults: "2025-05-24",
      capture_pageview: false,   /* this file sends one pageview per view, below */
      person_profiles: "always",
      enable_heatmaps: true,
      disable_session_recording: false
    });
    posthog.register({ site: "gregweinstein.art" });
  }

  function hit(vars){
    if(ph){
      if(vars.event) posthog.capture(vars.title.replace(/ \(.*\)$/, ""), { name: vars.path, detail: vars.title, piece: current.piece || null });
      else posthog.capture("$pageview", { $current_url: location.href, title: vars.title, view: vars.path });
    }
    if(!live) return;
    queue.push(vars);
    flush();
  }
  /* GoatCounter events are named by their path, which cannot start with "/" */
  function send(name, title){
    var piece = current.key ? "-" + current.section + "-" + current.key : "";
    hit({ path: name + piece, title: title || name, event: true });
  }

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

  var current = { piece: "", section: "", key: "" };

  function pageView(hash, title){
    var url = location.pathname + location.search + hash;
    if(location.hash !== hash){
      try { history.replaceState(null, "", url); } catch(e){}
    }
    document.title = title === "Work" ? "Greg Weinstein" : title + " | Greg Weinstein";
    hit({ path: "/" + (hash ? hash.slice(1) : ""), title: title });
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
      current = { piece: "", section: "", key: "" };
      pageView(page === "home" ? "" : "#" + page, TITLES[page]);
    });
  });
  Object.keys(SECTIONS).forEach(function(section){
    wrap(SECTIONS[section].fn, function(key){
      var item = find(section, key);
      if(!item) return;
      var title = plain(item.title);
      current = { piece: title, section: section, key: key };
      pageView("#work/" + section + "/" + key, title);
    });
  });

  /* clicks that matter, named with the piece on screen when they happened */
  document.addEventListener("click", function(e){
    var t = e.target;
    var where = current.piece ? " (" + current.piece + ")" : "";
    var a = t.closest && t.closest("a[href]");
    if(a){
      var href = a.getAttribute("href") || "";
      if(href.indexOf("mailto:") === 0){
        send("inquiry-email", "Inquiry email" + where);
      } else if(/^https?:/.test(href) && a.hostname !== location.hostname){
        hit({ path: "outbound-" + a.hostname.replace(/^www\./, "") + (current.key ? "-" + current.section + "-" + current.key : ""),
              title: "Link to " + a.hostname.replace(/^www\./, "") + where, event: true });
      }
      return;
    }
    var b = t.closest && t.closest("button");
    if(b && /visit the hub/i.test(b.textContent || "")){
      send("visit-hub", "Visit The Hub" + where);
      return;
    }
    if(t.closest && t.closest("#viewer")){
      var v = t.closest("#viewer");
      /* the page toggles the class on this same click, so read it after */
      setTimeout(function(){
        if(v.classList.contains("zoomed")) send("zoom", "Zoomed in" + where);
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
      current = { piece: "", section: "", key: "" };
      pageView("", "Work");
    }
  }
  window.addEventListener("hashchange", route);
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", route);
  else route();
})();
