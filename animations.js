/* ==========================================================================
   CLIMENTOS — GSAP / ScrollTrigger animations
   ========================================================================== */
(function(){
  "use strict";
  if(typeof gsap === "undefined"){ return; }
  gsap.registerPlugin(ScrollTrigger);

  document.addEventListener("DOMContentLoaded", function(){

    /* ---------- Hero entrance ---------- */
    var heroTl = gsap.timeline({defaults:{ease:"power3.out"}});
    heroTl
      .from(".hero-badge", {y:24, opacity:0, duration:.7})
      .from(".hero h1", {y:36, opacity:0, duration:.8}, "-=.4")
      .from(".hero p.lead", {y:24, opacity:0, duration:.7}, "-=.5")
      .from(".hero-cta .btn", {y:20, opacity:0, duration:.6, stagger:.12}, "-=.4")
      .from(".hero-stats .stat", {y:20, opacity:0, duration:.6, stagger:.1}, "-=.3");
     // .from(".hero-art .glass-card, .hero-art .orbit-ring", {scale:.85, opacity:0, duration:.9, stagger:.08}, "-=.9");

    /* Floating icons continuous motion */
    gsap.utils.toArray(".float-icon").forEach(function(el, i){
      gsap.to(el, {
        y: i % 2 === 0 ? -18 : 18,
        duration: 3 + i * .4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
    gsap.utils.toArray(".orbit-ring").forEach(function(el, i){
      gsap.to(el, { rotate: 360, duration: 40 + i*20, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
    });

    /* ---------- Generic scroll reveals ---------- */
    function reveal(selector, vars){
      gsap.utils.toArray(selector).forEach(function(el){
        gsap.from(el, Object.assign({
          scrollTrigger:{ trigger: el, start:"top 88%" },
          duration:.8, ease:"power3.out"
        }, vars));
      });
    }
    reveal(".reveal-up", {y:50, opacity:0});
    reveal(".reveal-fade", {opacity:0});
    reveal(".reveal-left", {x:-50, opacity:0});
    reveal(".reveal-right", {x:50, opacity:0});
    reveal(".reveal-scale", {scale:.9, opacity:0});

    /* ---------- Stagger groups (cards) ---------- */
    document.querySelectorAll("[data-stagger]").forEach(function(group){
      var items = group.children;
      gsap.from(items, {
        y:44, opacity:0, duration:.7, stagger:.1, ease:"power3.out",
        scrollTrigger:{ trigger: group, start:"top 85%" }
      });
    });

    /* ---------- Section headers ---------- */
    gsap.utils.toArray(".section-head").forEach(function(el){
      gsap.from(el.children, {
        y:30, opacity:0, duration:.7, stagger:.12, ease:"power3.out",
        scrollTrigger:{ trigger: el, start:"top 90%" }
      });
    });

    /* ---------- Animated counters ---------- */
    gsap.utils.toArray("[data-counter]").forEach(function(el){
      var end = parseFloat(el.getAttribute("data-counter"));
      var obj = {val:0};
      ScrollTrigger.create({
        trigger: el,
        start:"top 90%",
        once:true,
        onEnter:function(){
          gsap.to(obj, {
            val:end, duration:2, ease:"power2.out",
            onUpdate:function(){
              el.textContent = Math.floor(obj.val).toLocaleString();
            }
          });
        }
      });
    });

    /* ---------- Timeline steps ---------- */
    if(document.querySelector(".timeline")){
      gsap.from(".tl-step", {
        y:30, opacity:0, duration:.6, stagger:.12, ease:"power3.out",
        scrollTrigger:{ trigger:".timeline", start:"top 85%" }
      });
    }

    /* ---------- Parallax backgrounds ---------- */
    gsap.utils.toArray("[data-parallax]").forEach(function(el){
      gsap.to(el, {
        yPercent: parseFloat(el.getAttribute("data-parallax")) || 15,
        ease:"none",
        scrollTrigger:{ trigger: el, start:"top bottom", end:"bottom top", scrub:true }
      });
    });

    /* ---------- Image / visual reveal (clip-path wipe) ---------- */
    gsap.utils.toArray(".img-reveal").forEach(function(el){
      gsap.from(el, {
        clipPath:"inset(0 0 100% 0)", duration:1, ease:"power4.inOut",
        scrollTrigger:{ trigger: el, start:"top 85%" }
      });
    });

    /* ---------- CTA banner glow parallax ---------- */
    gsap.utils.toArray(".cta-banner .glow").forEach(function(el){
      gsap.to(el, {
        x: 40, y: 30, duration: 6, repeat:-1, yoyo:true, ease:"sine.inOut"
      });
    });

    /* Refresh on load to correct any layout shift */
    window.addEventListener("load", function(){ ScrollTrigger.refresh(); });
  });
})();
