(() => {
  // 1. Preloader
  const pre = document.getElementById('pre');
  const pf = document.getElementById('pf');
  const pl = document.getElementById('pl');
  let prog = 0;
  const preTimer = setInterval(() => {
    prog += Math.floor(Math.random() * 28) + 18;
    if (prog >= 100) {
      prog = 100;
      clearInterval(preTimer);
      setTimeout(() => pre?.classList.add('done'), 180);
    }
    if (pf) pf.style.width = `${prog}%`;
    if (pl) pl.textContent = `${prog}%`;
  }, 70);

  // 2. Footer year
  const y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  // 3. Scroll progress bar
  const bar = document.getElementById('bar');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    if (bar) bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // 4. Custom cursor
  const ring = document.getElementById('ring');
  if (ring && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    }, { passive: true });
    document.querySelectorAll('a, button, .mail, .shot').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('active'));
    });
  }

  // 5. Mobile menu
  const mb = document.getElementById('mb');
  const nl = document.getElementById('nl');
  if (mb && nl) {
    mb.addEventListener('click', () => {
      const open = nl.classList.toggle('open');
      mb.setAttribute('aria-expanded', String(open));
      mb.textContent = open ? 'Close' : 'Menu';
    });
    nl.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nl.classList.remove('open');
        mb.setAttribute('aria-expanded', 'false');
        mb.textContent = 'Menu';
      });
    });
  }

  // 6. Live PKT Clock & Digital Clock preview
  const pkt = document.getElementById('pkt');
  const clk = document.getElementById('clk');
  function updateClocks() {
    const now = new Date();
    if (pkt) {
      pkt.textContent = now.toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Karachi',
        hour12: false
      }) + ' PKT';
    }
    if (clk) {
      clk.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
    }
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  // 7. Role switcher
  const rl = document.getElementById('rl');
  const roles = [
    'Web developer',
    'Ethical hacker in training',
    'Node.js & Firebase builder',
    'Security-first coder'
  ];
  let rIdx = 0;
  if (rl) {
    setInterval(() => {
      rIdx = (rIdx + 1) % roles.length;
      rl.textContent = roles[rIdx];
    }, 2800);
  }

  // 8. Interactive Terminal
  const out = document.getElementById('out');
  const form = document.getElementById('f');
  const cmd = document.getElementById('cmd');
  const chips = document.getElementById('chips');

  const commands = {
    help: 'Available commands: whoami, skills, projects, certs, contact, clear, sudo hire huzaifa',
    whoami: 'Muhammad Huzaifa Khan — Full-stack developer & ethical hacker in training from Hyderabad, PK.',
    skills: 'Frontend: HTML, CSS, JS, Tailwind | Backend: Node.js, Express, SQLite, Firebase | Security: Kali, Termux, TryHackMe.',
    projects: 'Featured: CipherPath (scrypt, httpOnly, CSRF, CSP) + AI Fitness Coach, Cyber Tools, Keygen.js, NYT Clone.',
    certs: '10+ certifications including OPSWAT ICIP, TestDome HTML/CSS (Top 25%), Simplilearn, WsCube Tech, TryHackMe, Google & Cisco.',
    contact: 'Email: codehuzaifa349@gmail.com | WhatsApp: +92 304 3697071 | GitHub: @code-huzaifa349',
    'sudo hire huzaifa': 'Access granted! Sending offer letter... Reach out at codehuzaifa349@gmail.com 🚀'
  };

  function printLine(text, cls = '') {
    if (!out) return;
    const p = document.createElement('p');
    if (cls) p.className = cls;
    p.textContent = text;
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
  }

  function runCmd(raw) {
    const val = raw.trim().toLowerCase();
    if (!val) return;
    printLine(`$ ${raw}`, 'in');
    if (val === 'clear') {
      if (out) out.innerHTML = '';
      return;
    }
    if (commands[val]) {
      printLine(commands[val], 'ok');
    } else {
      printLine(`command not found: ${val}. Type "help" for options.`, 'er');
    }
  }

  if (out) {
    printLine('Welcome to huzaifa@portfolio v5.0', 'ok');
    printLine('Type "help" or click a command below.');
  }

  if (form && cmd) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runCmd(cmd.value);
      cmd.value = '';
    });
  }

  if (chips) {
    ['whoami', 'skills', 'projects', 'certs', 'sudo hire huzaifa', 'clear'].forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = c;
      b.addEventListener('click', () => runCmd(c));
      chips.appendChild(b);
    });
  }

  // 9. Lightbox
  const lb = document.getElementById('lb');
  const lbImg = lb?.querySelector('img');
  const lbx = document.getElementById('lbx');

  document.querySelectorAll('[data-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lb || !lbImg) return;
      lbImg.src = btn.getAttribute('data-src') || '';
      lbImg.alt = btn.getAttribute('data-alt') || 'Certificate preview';
      lb.classList.add('open');
    });
  });

  lbx?.addEventListener('click', () => lb?.classList.remove('open'));
  lb?.addEventListener('click', (e) => {
    if (e.target === lb) lb.classList.remove('open');
  });

  // 10. Copy Email Toast
  const mail = document.getElementById('mail');
  const toast = document.getElementById('toast');
  if (mail) {
    const copyEmail = () => {
      navigator.clipboard?.writeText('codehuzaifa349@gmail.com');
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2200);
      }
    };
    mail.addEventListener('click', copyEmail);
    mail.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') copyEmail();
    });
  }

  // 11. CTF Challenge
  console.log('%c[CTF Level 3] Flag: flag{console_explorer_pro}', 'color: #00f5a0; font-size: 14px; font-weight: bold;');
  const flags = [
    'flag{view_source_master}',
    'flag{base64_is_not_encryption}',
    'flag{console_explorer_pro}'
  ];
  const solved = new Set();
  const pg = document.getElementById('pg');
  const win = document.getElementById('win');

  document.querySelectorAll('#hack .lv').forEach((lv, idx) => {
    const f = lv.querySelector('form');
    const inp = lv.querySelector('input');
    const st = lv.querySelector('.st');
    f?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = inp?.value.trim();
      if (val === flags[idx]) {
        solved.add(idx);
        if (st) {
          st.textContent = '✓ Flag accepted!';
          st.style.color = '#00f5a0';
        }
        if (pg) pg.textContent = `${solved.size}/3`;
        if (solved.size === 3) win?.classList.add('show');
      } else {
        if (st) {
          st.textContent = '✕ Incorrect flag. Try again.';
          st.style.color = '#f43f5e';
        }
      }
    });
  });

  // 12. Three.js Background Particles
  const canvas = document.getElementById('gl');
  if (canvas && window.THREE) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const count = 420;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 16;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.035,
      color: 0x00f5a0,
      transparent: true,
      opacity: 0.55
    });

    const pts = new THREE.Points(geo, mat);
    scene.add(pts);

    let mx = 0, my = 0;
    window.addEventListener('mousemove', (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 0.4;
      my = (e.clientY / window.innerHeight - 0.5) * 0.4;
    }, { passive: true });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animate() {
      requestAnimationFrame(animate);
      pts.rotation.y += 0.0008;
      pts.rotation.x += (my * 0.5 - pts.rotation.x) * 0.03;
      pts.rotation.y += (mx * 0.5 - pts.rotation.y) * 0.03;
      renderer.render(scene, camera);
    }
    animate();
  }
})();
