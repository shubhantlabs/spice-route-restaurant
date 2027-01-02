/* Spice Route 3D: rotating thali with orbiting spice bowls + steam particles */
(function initSpiceScene() {
  const canvas = document.getElementById("spice-3d");
  if (!canvas || typeof THREE === "undefined") return;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
  camera.position.set(0, 3.4, 10.5);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 0.8));
  const warm = new THREE.PointLight(0xff8a3c, 1.9, 50);
  warm.position.set(5, 6, 6);
  scene.add(warm);

  /* Thali plate */
  const thali = new THREE.Group();
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.1, 0.22, 48),
    new THREE.MeshStandardMaterial({
      color: 0xd8b25c,
      roughness: 0.3,
      metalness: 0.7,
    }),
  );
  thali.add(plate);
  const curry = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 0.85, 0.4, 36),
    new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 }),
  );
  curry.position.y = 0.28;
  thali.add(curry);
  const cream = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.09, 12, 40),
    new THREE.MeshStandardMaterial({ color: 0xfff3d6, roughness: 0.4 }),
  );
  cream.rotation.x = Math.PI / 2;
  cream.position.y = 0.5;
  thali.add(cream);
  scene.add(thali);

  /* Orbiting spice bowls */
  const SPICES = [0xe74c3c, 0xf39c12, 0x27ae60, 0x8e44ad, 0xd35400, 0xf1c40f];
  const bowls = SPICES.map((color, i) => {
    const group = new THREE.Group();
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.28, 0.3, 28),
      new THREE.MeshStandardMaterial({
        color: 0xb87333,
        roughness: 0.35,
        metalness: 0.6,
      }),
    );
    const spice = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 24, 16),
      new THREE.MeshStandardMaterial({ color, roughness: 0.9 }),
    );
    spice.scale.y = 0.45;
    spice.position.y = 0.16;
    group.add(bowl, spice);
    scene.add(group);
    return { group, angle: (i / SPICES.length) * Math.PI * 2, radius: 4.1 };
  });

  /* Steam particles rising */
  const steamGeo = new THREE.BufferGeometry();
  const steamPos = new Float32Array(240 * 3);
  for (let i = 0; i < 240; i++) {
    steamPos[i * 3] = (Math.random() - 0.5) * 2.4;
    steamPos[i * 3 + 1] = Math.random() * 3.4;
    steamPos[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
  }
  steamGeo.setAttribute("position", new THREE.BufferAttribute(steamPos, 3));
  const steam = new THREE.Points(
    steamGeo,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.07,
      transparent: true,
      opacity: 0.65,
    }),
  );
  scene.add(steam);

  let spinBoost = 0;
  canvas.addEventListener("pointerdown", () => {
    spinBoost = 6;
  });
  let targetX = 0;
  window.addEventListener("pointermove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2.4;
  });

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    spinBoost *= 0.96;
    thali.rotation.y = t * (0.5 + spinBoost);
    thali.position.y = Math.sin(t * 1.4) * 0.14;
    bowls.forEach((b, i) => {
      const a = b.angle + t * (0.55 + spinBoost * 0.4);
      b.group.position.set(
        Math.cos(a) * b.radius,
        Math.sin(t * 1.6 + i) * 0.3,
        Math.sin(a) * b.radius * 0.62,
      );
      b.group.rotation.y = -a;
    });
    const arr = steam.geometry.attributes.position.array;
    for (let i = 0; i < 240; i++) {
      arr[i * 3 + 1] += 0.012;
      if (arr[i * 3 + 1] > 3.6) arr[i * 3 + 1] = 0.4;
    }
    steam.geometry.attributes.position.needsUpdate = true;
    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.lookAt(0, 0.2, 0);
    renderer.render(scene, camera);
  })();
})();

/* Every click gets a 3D response: ripple burst + button press depth */
document.addEventListener("pointerdown", (event) => {
  const burst = document.createElement("span");
  burst.className = "click-burst";
  burst.textContent = "✨";
  burst.style.left = `${event.clientX}px`;
  burst.style.top = `${event.clientY}px`;
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 750);
});
