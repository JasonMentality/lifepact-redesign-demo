// Demo helper. Pages open as normal pages; this only keeps older shared links working (page.html#product-x)
// and explains the few buttons that lead outside the demo.
(function(){
  if(window.__lpRouter)return;window.__lpRouter=true;
  var pages=["amanda", "faq", "hormones", "index", "labs", "membership", "men", "peptides", "product-5-amino-1mq", "product-anastrozole", "product-bpc-157", "product-bpc-157-kpv", "product-bpc-157-tb-500", "product-dhea-pregnenolone", "product-enclomiphene", "product-estradiol-cream", "product-gonadorelin", "product-hcg", "product-ipamorelin-cjc-1295", "product-kpv", "product-mk-677", "product-mots-c", "product-progesterone", "product-semaglutide", "product-sermorelin", "product-ss-31", "product-tb-500", "product-tesamorelin", "product-testosterone-cream", "product-testosterone-cypionate", "product-testosterone-enanthate", "product-thymosin-alpha-1", "product-tirzepatide", "supplements", "version-a", "weight-loss", "women"],tt;
  function old(){var p=location.hash.slice(1);if(p==="home")p="index";if(pages.indexOf(p)>-1&&!document.getElementById(p))location.replace(p+".html")}
  function toast(m){var t=document.getElementById("lp-toast");if(!t){t=document.createElement("div");t.id="lp-toast";t.setAttribute("role","status");t.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;width:max-content;max-width:min(92vw,420px);background:#3f4634;color:#fff;padding:14px 18px;border-radius:14px;font:500 14px/1.4 Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3);text-align:center";document.body.appendChild(t)}t.textContent=m;t.style.display="block";clearTimeout(tt);tt=setTimeout(function(){t.style.display="none"},3800)}
  var say={"#demo-assessment":"opens the online assessment","#demo-blog":"opens the blog","#demo-supplements":"opens the NMN Elite checkout page"};
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#demo-"]');if(!a)return;
    e.preventDefault();e.stopImmediatePropagation();toast("On the real site this "+(say[a.getAttribute("href")]||"opens another page")+". It is not part of this demo.");
  },true);
  addEventListener("hashchange",old);old();
})();
