(function(){
  if(window.__lpRouter)return;window.__lpRouter=true;
  var cur="index",tt;
  function toast(m){var t=document.getElementById("lp-toast");if(!t){t=document.createElement("div");t.id="lp-toast";t.setAttribute("role","status");t.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:min(92vw,420px);background:#16241a;color:#fff;padding:14px 18px;border-radius:14px;font:500 14px/1.4 Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3);text-align:center";document.body.appendChild(t)}t.textContent=m;t.style.display="block";clearTimeout(tt);tt=setTimeout(function(){t.style.display="none"},3800)}
  function name(h){return (h||"").replace(/^#/,"")||"index"}
  function isPage(href){return /^[a-z0-9-]+\.html$/.test(href||"")}
  function load(p,top){
    cur=p;return fetch(p+".html").then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){
      if(cur!==p)return;var d=new DOMParser().parseFromString(t,"text/html");
      d.querySelectorAll("script").forEach(function(s){s.remove()});
      var id=setInterval(function(){},1e6);while(id>=0)clearInterval(id--);
      id=setTimeout(function(){},0);while(id>=0)clearTimeout(id--);
      document.body.innerHTML=d.body.innerHTML;document.title=d.title;
      var s=document.createElement("script");s.src="site.js";document.body.appendChild(s);
      if(top!==false)window.scrollTo(0,0);
    }).catch(function(){});
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
    var h=a.getAttribute("href");
    if(isPage(h)){e.preventDefault();var p=h.replace(".html","");
      if(p===cur){window.scrollTo(0,0);return}
      try{location.hash=p==="index"?"home":p}catch(x){}
      load(p);}
    else if(h.indexOf("#demo-")===0){e.preventDefault();toast(h==="#demo-assessment"?"On the real site this opens the online assessment. It is not part of this demo.":(h==="#demo-blog"?"On the real site this opens the blog. It is not part of this demo.":"On the real site this opens the NMN Elite checkout page. It is not part of this demo."));}
    else if(h.charAt(0)==="#"){e.preventDefault();var t=h.length>1&&document.getElementById(h.slice(1));if(t)t.scrollIntoView({behavior:"smooth"});}
  });
  window.addEventListener("hashchange",function(){var p=name(location.hash);if(p==="home")p="index";if(p!==cur&&/^[a-z0-9-]+$/.test(p))load(p)});
  var p0=name(location.hash);if(p0==="home")p0="index";if(p0!=="index"&&/^[a-z0-9-]+$/.test(p0))load(p0);
})();
