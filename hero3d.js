/* ============================================================
   DOOFEN hero 3D  —  floating neon object behind the hero.
   index.html only. Uses global THREE (loaded before this file).
   Perf: pixel-ratio capped, pauses off-screen / when tab hidden,
   disabled for reduced-motion. Never blocks clicks.
   ============================================================ */
(function(){
  try{
    if(!window.THREE) return;
    if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = document.getElementById('hero3d');
    var hero   = document.querySelector('.hero');
    if(!canvas || !hero) return;

    var renderer;
    try{ renderer = new THREE.WebGLRenderer({canvas:canvas, alpha:true, antialias:true}); }
    catch(e){ return; }                     // no WebGL → leave it blank
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 1.5));

    var scene  = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 6;

    // --- the object: faceted gem + neon wireframe shell ---
    var group = new THREE.Group();
    var core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.7, 1),
      new THREE.MeshStandardMaterial({ color:0x24103a, metalness:0.6, roughness:0.25,
        emissive:0xff2f9a, emissiveIntensity:0.35, flatShading:true })
    );
    group.add(core);
    var shell = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.82, 1)),
      new THREE.LineBasicMaterial({ color:0x38e8ff, transparent:true, opacity:0.45 })
    );
    group.add(shell);
    group.position.x = 1.4;                  // peek to the right of the hero text
    scene.add(group);

    // --- lights (brand pink + cyan) ---
    scene.add(new THREE.AmbientLight(0x5a2a66, 0.7));
    var l1 = new THREE.PointLight(0xff3fa4, 1.7, 60); l1.position.set(5, 3, 6);  scene.add(l1);
    var l2 = new THREE.PointLight(0x38e8ff, 1.2, 60); l2.position.set(-5, -2, 4); scene.add(l2);

    function resize(){
      var w = hero.clientWidth || window.innerWidth;
      var h = hero.clientHeight || 480;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    // subtle pointer parallax
    var tgx = 0, tgy = 0;
    window.addEventListener('pointermove', function(e){
      tgx = (e.clientX / window.innerWidth)  - 0.5;
      tgy = (e.clientY / window.innerHeight) - 0.5;
    });

    var t = 0, raf = null, onScreen = true;
    function frame(){
      raf = requestAnimationFrame(frame);
      t += 0.016;
      group.rotation.y += 0.004;
      group.rotation.x  = Math.sin(t * 0.5) * 0.18;
      group.position.y  = Math.sin(t * 0.9) * 0.28;
      camera.position.x += (tgx * 0.9 - camera.position.x) * 0.05;
      camera.position.y += (-tgy * 0.6 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    function start(){ if(raf == null) frame(); }
    function stop(){ if(raf != null){ cancelAnimationFrame(raf); raf = null; } }
    function update(){ if(onScreen && !document.hidden) start(); else stop(); }

    if(window.IntersectionObserver){
      new IntersectionObserver(function(es){ onScreen = es[0].isIntersecting; update(); })
        .observe(hero);
    }
    document.addEventListener('visibilitychange', update);
    update();
  }catch(e){ /* an effect must never break the page */ }
})();
