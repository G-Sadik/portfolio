/* ==========================================================================
   SADIK VALI G — Interactive 3D DevOps & DevSecOps Portfolio Engine
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Tool Icons Registry (Crisp Inline SVGs — Zero Broken External Images)
     ------------------------------------------------------------------------ */
  const TOOLS = {
    jenkins: {
      name: 'Jenkins',
      tag: 'CI/CD',
      color: '#f43f5e',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/><path d="M12 12v3m-2 1h4"/></svg>`
    },
    docker: {
      name: 'Docker',
      tag: 'Containers',
      color: '#38bdf8',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="3.5" height="3.2"/><rect x="8.2" y="9" width="3.5" height="3.2"/><rect x="12.4" y="9" width="3.5" height="3.2"/><rect x="8.2" y="5.2" width="3.5" height="3.2"/><path d="M2.5 13h17c-.4 4.2-3.4 6.5-8 6.5-5.1 0-8.4-2.3-9-6.5Z"/><path d="M19.5 11.5c1.3-.3 2.2.2 2.5 1.1"/></svg>`
    },
    kubernetes: {
      name: 'Kubernetes',
      tag: 'Orchestration',
      color: '#60a5fa',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 20 6.5 21 15.5 15 21.5 9 21.5 3 15.5 4 6.5"/><circle cx="12" cy="12" r="3.2"/><path d="M12 4.5v4.3M18.5 9l-3.7 2M16.5 18l-2.6-3.4M7.5 18l2.6-3.4M5.5 9l3.7 2"/></svg>`
    },
    aws: {
      name: 'AWS EC2',
      tag: 'Cloud',
      color: '#f59e0b',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 14.5h11a4 4 0 0 0 .6-7.9A5.5 5.5 0 0 0 7.4 5.4 4.2 4.2 0 0 0 6.5 14.5Z"/><path d="M4 18.5c4.5 2.7 11.5 2.7 16 0m-2-1 2 1-1.3 2"/></svg>`
    },
    sonarqube: {
      name: 'SonarQube',
      tag: 'SAST Gate',
      color: '#00f0ff',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#00f0ff" stroke-width="1.9" stroke-linecap="round"><path d="M4 19a11 11 0 0 1 11-11"/><path d="M4 15a7 7 0 0 1 7-7"/><path d="M4 11a3 3 0 0 1 3-3"/><circle cx="17" cy="17" r="2.2" fill="#00f0ff"/></svg>`
    },
    owasp: {
      name: 'OWASP Check',
      tag: 'SCA Scan',
      color: '#10b981',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5.5v6c0 5 3.4 9.3 8 10.5 4.6-1.2 8-5.5 8-10.5v-6L12 2Z"/><path d="m9 12 2 2 4-4"/></svg>`
    },
    trivy: {
      name: 'Trivy',
      tag: 'Image Scan',
      color: '#2dd4bf',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"/><path d="M12 12 20 7.5M12 12v9M12 12 4 7.5"/><circle cx="12" cy="12" r="2.1" fill="#2dd4bf"/></svg>`
    },
    maven: {
      name: 'Maven',
      tag: 'Build Tool',
      color: '#fb923c',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5l8 8 8-8v14"/></svg>`
    },
    git: {
      name: 'Git',
      tag: 'VCS',
      color: '#f97316',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5v7M8.5 6h2a4 4 0 0 1 4 4v.5"/></svg>`
    },
    github: {
      name: 'GitHub',
      tag: 'Repo Host',
      color: '#e2e8f0',
      svg: `<svg viewBox="0 0 24 24" fill="#e2e8f0"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.33-1.76c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.56 2.56 0 0 0 3.5 1 2.56 2.56 0 0 1 .76-1.61c-2.66-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.23-3.22 4.31 4.31 0 0 1 .12-3.18s1-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23a4.31 4.31 0 0 1 .12 3.18 4.64 4.64 0 0 1 1.23 3.22c0 4.61-2.81 5.62-5.48 5.92a2.87 2.87 0 0 1 .82 2.22v3.29c0 .32.21.69.82.58A12 12 0 0 0 12 .5Z"/></svg>`
    },
    linux: {
      name: 'Linux',
      tag: 'Admin',
      color: '#facc15',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m5 0h5"/></svg>`
    },
    wazuh: {
      name: 'Wazuh SIEM',
      tag: 'Monitoring',
      color: '#38bdf8',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M7.5 12h2.2l1.8-4 2.2 8 1.6-4h1.7"/></svg>`
    },
    nexus: {
      name: 'Nexus',
      tag: 'Artifacts',
      color: '#a78bfa',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"/><circle cx="12" cy="12" r="3"/></svg>`
    },
    tomcat: {
      name: 'Tomcat',
      tag: 'App Server',
      color: '#fbbf24',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><circle cx="8" cy="7" r=".8" fill="#fbbf24"/><circle cx="8" cy="17" r=".8" fill="#fbbf24"/></svg>`
    },
    python: {
      name: 'Python',
      tag: 'Scripting',
      color: '#60a5fa',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-4 0-4 2-4 4v2h8V7c0-2 0-4-4-4Z"/><path d="M12 21c4 0 4-2 4-4v-2H8v2c0 2 0 4 4 4Z"/><path d="M6 9a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h2V9H6Z"/><path d="M18 9a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2V9h2Z"/></svg>`
    },
    bash: {
      name: 'Bash / Shell',
      tag: 'Automation',
      color: '#10b981',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l6-5-6-5M12 19h8"/></svg>`
    },
    dockercompose: {
      name: 'Docker Compose',
      tag: 'Multi-Container',
      color: '#22d3ee',
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="8" y="13" width="8" height="7" rx="1.5"/><path d="M7 11v2h10v-2"/></svg>`
    }
  };

  /* ------------------------------------------------------------------------
     2. Background 3D Particle & Network Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('bg-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mouseX = 0;
    let mouseY = 0;

    const particles = Array.from({ length: 68 }, () => ({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1100,
      z: Math.random() * 900 + 100,
      vz: 0.35 + Math.random() * 0.65,
      color: Math.random() > 0.45 ? '0,240,255' : '16,185,129'
    }));

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      mouseX = (e.clientX / width - 0.5) * 120;
      mouseY = (e.clientY / height - 0.5) * 80;
    }, { passive: true });
    resize();

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const fov = 420;
      const projected = [];

      for (const p of particles) {
        p.z -= p.vz;
        if (p.z < 60) {
          p.z = 980;
          p.x = (Math.random() - 0.5) * 1600;
          p.y = (Math.random() - 0.5) * 1100;
        }
        const scale = fov / (fov + p.z);
        const sx = width / 2 + (p.x - mouseX) * scale;
        const sy = height / 2 + (p.y - mouseY) * scale;
        const r = Math.max(0.8, scale * 2.8);
        const alpha = Math.min(0.85, (1 - p.z / 1000) * 0.9);

        projected.push({ sx, sy, alpha, color: p.color });

        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${alpha})`;
        ctx.fill();
      }

      // Constellation links
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.strokeStyle = `rgba(0,240,255,${(1 - dist / 115) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     3. Hero 3D Orbiting DevOps Tools
     ------------------------------------------------------------------------ */
  const orbitNodesEl = document.getElementById('orbit-nodes');
  const orbitScene = document.getElementById('orbit-scene');
  const orbitKeys = ['jenkins', 'docker', 'kubernetes', 'aws', 'sonarqube', 'owasp', 'trivy', 'git', 'maven', 'linux', 'wazuh', 'python'];

  if (orbitNodesEl) {
    const nodes = orbitKeys.map((key, idx) => {
      const tool = TOOLS[key];
      const el = document.createElement('div');
      el.className = 'orbit-node';
      el.setAttribute('data-name', `${tool.name} • ${tool.tag}`);
      el.setAttribute('title', `${tool.name} (${tool.tag})`);
      el.style.setProperty('--node-color', tool.color);
      el.innerHTML = tool.svg;
      orbitNodesEl.appendChild(el);
      return {
        el,
        angle: (idx / orbitKeys.length) * Math.PI * 2,
        ring: idx % 2 === 0 ? 0 : 1
      };
    });

    let paused = false;
    let t = 0;

    orbitNodesEl.addEventListener('pointerenter', () => { paused = true; });
    orbitNodesEl.addEventListener('pointerleave', () => { paused = false; });

    function updateOrbit() {
      const size = orbitScene ? orbitScene.offsetWidth : 380;
      const rxOuter = size * 0.46;
      const rxInner = size * 0.34;
      if (!paused && !prefersReducedMotion) t += 0.0065;

      for (const node of nodes) {
        const isOuter = node.ring === 0;
        const speed = isOuter ? 1 : -1.28;
        const a = node.angle + t * speed;
        const radius = isOuter ? rxOuter : rxInner;
        const tilt = isOuter ? 0.34 : -0.44;

        const x = Math.cos(a) * radius;
        const z = Math.sin(a) * radius;
        const y = Math.sin(a) * radius * tilt + (isOuter ? 0 : Math.cos(a) * 18);

        const depth = (z + radius) / (2 * radius); // 0..1
        const scale = 0.72 + depth * 0.46;
        const opacity = 0.42 + depth * 0.58;

        node.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        node.el.style.opacity = opacity.toFixed(2);
        node.el.style.zIndex = String(Math.round(depth * 30));
      }
      requestAnimationFrame(updateOrbit);
    }
    requestAnimationFrame(updateOrbit);

    // Interactive cursor tilt for 3D orbit scene
    if (orbitScene && !prefersReducedMotion) {
      window.addEventListener('pointermove', (e) => {
        const rect = orbitScene.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 500));
        const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 500));
        orbitScene.style.transform = `rotateY(${dx * 12}deg) rotateX(${-dy * 10}deg)`;
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     4. Dual Infinite Scrolling Tool Marquees
     ------------------------------------------------------------------------ */
  function buildMarquee(id, keys) {
    const track = document.getElementById(id);
    if (!track) return;
    const renderSet = () => keys.map((k) => {
      const tool = TOOLS[k];
      return `
        <div class="tool-pill" style="--pill-color:${tool.color}">
          ${tool.svg}
          <div>
            <div class="tool-pill-name">${tool.name}</div>
            <div class="tool-pill-tag">${tool.tag}</div>
          </div>
        </div>
      `;
    }).join('');
    // Duplicate track content for seamless infinite loop
    track.innerHTML = renderSet() + renderSet();
  }

  buildMarquee('marquee-track-1', ['jenkins', 'maven', 'git', 'github', 'docker', 'dockercompose', 'kubernetes', 'aws', 'tomcat']);
  buildMarquee('marquee-track-2', ['sonarqube', 'owasp', 'trivy', 'wazuh', 'nexus', 'linux', 'python', 'bash']);

  /* ------------------------------------------------------------------------
     5. Hero Typing Terminal Command Cycler
     ------------------------------------------------------------------------ */
  const typedEl = document.getElementById('typed-cmd');
  if (typedEl) {
    const commands = [
      'jenkins build nodejs-project-pipeline',
      'trivy image sadik18/java:v1',
      'sonar-scanner -Dsonar.projectKey=java-project',
      'docker run -d --name j1 -p 5000:8080 sadik18/java:v1',
      'kubectl get pods -n production'
    ];
    let cIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function typeLoop() {
      const current = commands[cIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1800);
          return;
        }
        setTimeout(typeLoop, 48);
      } else {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          cIdx = (cIdx + 1) % commands.length;
          setTimeout(typeLoop, 320);
          return;
        }
        setTimeout(typeLoop, 24);
      }
    }
    typeLoop();
  }

  /* ------------------------------------------------------------------------
     6. Interactive CI/CD & DevSecOps Pipeline Simulator
     ------------------------------------------------------------------------ */
  const PIPELINES = {
    nodejs: {
      repo: 'https://github.com/G-Sadik/nodejs-project',
      terminalTitle: 'jenkins@aws-ec2:~/nodejs-project',
      stages: [
        {
          tool: 'jenkins',
          title: 'cleanWS',
          label: 'Jenkins',
          desc: 'Cleans the Jenkins workspace before starting a fresh automated build.',
          meta: 'Step: cleanWs()',
          logs: ['[jenkins] Cleaning workspace before build...']
        },
        {
          tool: 'git',
          title: 'Code',
          label: 'GitHub',
          desc: 'Pulls the latest Node.js source code from G-Sadik/nodejs-project.',
          meta: 'Repo: G-Sadik/nodejs-project',
          logs: ['[git] Cloning https://github.com/G-Sadik/nodejs-project.git', '[git] Workspace synced to latest commit']
        },
        {
          tool: 'sonarqube',
          title: 'QAT',
          label: 'SonarQube',
          desc: 'Runs static application security testing (SAST) with SonarQube Scanner.',
          meta: 'Tool: sonar-scanner (SAST)',
          logs: ['[sonar] Running SonarQube analysis...', '[sonar] Quality Gate status: PASSED']
        },
        {
          tool: 'bash',
          title: 'Install Deps',
          label: 'npm install',
          desc: 'Installs Node.js application dependencies inside the build environment.',
          meta: 'Runtime: Node.js & JDK 21',
          logs: ['[npm] Executing: npm install', '[npm] Dependencies installed successfully']
        },
        {
          tool: 'owasp',
          title: 'dp-check',
          label: 'OWASP Check',
          desc: 'Scans project dependencies for known CVEs using OWASP Dependency-Check.',
          meta: 'Report: dependency-check-report.xml',
          logs: ['[owasp] Scanning dependencies against NVD feed...', '[owasp] Published dependency-check-report.xml']
        },
        {
          tool: 'trivy',
          title: 'trivy-fs',
          label: 'Trivy FS',
          desc: 'Performs a filesystem vulnerability scan across repository files and packages.',
          meta: 'Command: trivy fs . > trivyfs.txt',
          logs: ['[trivy-fs] Scanning filesystem...', '[trivy-fs] Report saved to trivyfs.txt']
        },
        {
          tool: 'docker',
          title: 'image-build',
          label: 'Docker Build',
          desc: 'Builds a versioned Docker image tagged with the Jenkins build number.',
          meta: 'Image: sadik18/foodie:$BUILD_NUMBER',
          logs: ['[docker] Building sadik18/foodie:42...', '[docker] Successfully built & tagged image']
        },
        {
          tool: 'trivy',
          title: 'image-scan',
          label: 'Trivy Image',
          desc: 'Scans the built container image for OS and package vulnerabilities.',
          meta: 'Command: trivy image sadik18/foodie:$BUILD_NUMBER',
          logs: ['[trivy] Scanning image sadik18/foodie:42...', '[trivy] Image scan completed']
        },
        {
          tool: 'docker',
          title: 'image-push',
          label: 'Docker Hub',
          desc: 'Authenticates via Jenkins credentials and pushes the versioned image to Docker Hub.',
          meta: 'Registry: Docker Hub (dockerhub)',
          logs: ['[dockerhub] Pushing sadik18/foodie:42...', '[dockerhub] Image pushed successfully']
        },
        {
          tool: 'aws',
          title: 'deploy-container',
          label: 'AWS EC2',
          desc: 'Replaces any running container and launches the new version on port 3000.',
          meta: 'Port: 3000:3000 • Container: foodie-c2',
          logs: ['[deploy] docker rm foodie-c2 -f || true', '[deploy] docker run -d --name foodie-c2 -p 3000:3000 sadik18/foodie:42']
        }
      ]
    },
    java: {
      repo: 'https://github.com/G-Sadik/java-app',
      terminalTitle: 'jenkins@aws-ec2:~/java-app',
      stages: [
        {
          tool: 'jenkins',
          title: 'cleanWS',
          label: 'Jenkins',
          desc: 'Cleans the Jenkins workspace before starting a fresh automated Java build.',
          meta: 'Step: cleanWs()',
          logs: ['[jenkins] Cleaning workspace before build...']
        },
        {
          tool: 'git',
          title: 'code',
          label: 'GitHub',
          desc: 'Fetches source code for the Java web application from G-Sadik/java-app.',
          meta: 'Repo: G-Sadik/java-app',
          logs: ['[git] Pulling https://github.com/G-Sadik/java-app', '[git] Workspace synced to latest commit']
        },
        {
          tool: 'maven',
          title: 'build',
          label: 'mvn clean package',
          desc: 'Compiles Java sources and packages the deployable WAR artifact.',
          meta: 'Output: target/myapp.war',
          logs: ['[maven] Executing: mvn clean package', '[maven] BUILD SUCCESS — target/myapp.war generated']
        },
        {
          tool: 'sonarqube',
          title: 'QAT',
          label: 'SonarQube',
          desc: 'Performs static code quality and security hotspot analysis.',
          meta: 'Key: java-project (SAST)',
          logs: ['[sonar] Running sonar-scanner -Dsonar.projectKey=java-project', '[sonar] Quality Gate: PASSED']
        },
        {
          tool: 'trivy',
          title: 'trivy-fs',
          label: 'Trivy FS',
          desc: 'Scans repository filesystem for misconfigurations and known vulnerabilities.',
          meta: 'Command: trivy fs . > trivyfs.txt',
          logs: ['[trivy-fs] Scanning filesystem...', '[trivy-fs] Report saved to trivyfs.txt']
        },
        {
          tool: 'nexus',
          title: 'nexus',
          label: 'Sonatype Nexus 3',
          desc: 'Uploads versioned myapp.war (1.0.0) artifact to Nexus repository.',
          meta: 'Group: com.example • Repo: java-project',
          logs: ['[nexus] Uploading target/myapp.war (v1.0.0) to localhost:8081...', '[nexus] Artifact published to java-project']
        },
        {
          tool: 'docker',
          title: 'docker-img',
          label: 'Docker Build',
          desc: 'Packages the built WAR into a Tomcat container image using dockerfile.',
          meta: 'Image: sadik18/java:v1',
          logs: ['[docker] Executing: docker build -f dockerfile -t sadik18/java:v1 .', '[docker] Successfully tagged sadik18/java:v1']
        },
        {
          tool: 'trivy',
          title: 'image-scan',
          label: 'Trivy Image',
          desc: 'Scans the Tomcat container image before pushing to Docker Hub.',
          meta: 'Command: trivy image sadik18/java:v1',
          logs: ['[trivy] Scanning image sadik18/java:v1...', '[trivy] Image vulnerability scan completed']
        },
        {
          tool: 'docker',
          title: 'image-push',
          label: 'Docker Hub',
          desc: 'Pushes the scanned image to Docker Hub using Jenkins credentials.',
          meta: 'Registry: Docker Hub (dockerhub)',
          logs: ['[dockerhub] Pushing sadik18/java:v1...', '[dockerhub] Image pushed successfully']
        },
        {
          tool: 'tomcat',
          title: 'deploy-container',
          label: 'Docker / Tomcat',
          desc: 'Replaces old container j1 and starts the new Tomcat container on port 5000:8080.',
          meta: 'Container: j1 • Port: 5000:8080',
          logs: ['[deploy] docker rm j1 -f || true', '[deploy] docker run -d --name j1 -p 5000:8080 sadik18/java:v1', '[aws-ec2] Java app live on :5000']
        }
      ]
    },
    k8s: {
      repo: null,
      terminalTitle: 'admin@kops-aws:~/k8s-multitier',
      stages: [
        {
          tool: 'aws',
          title: 'IAM & S3 State',
          label: 'AWS S3 / IAM',
          desc: 'Configures IAM permissions and creates an Amazon S3 bucket to store kOps cluster state.',
          meta: 'State Store: s3://kops-state-store',
          logs: ['[aws] Verifying IAM role & S3 bucket for kOps state...', '[aws] S3 bucket versioning enabled & ready']
        },
        {
          tool: 'kubernetes',
          title: 'kOps Cluster',
          label: 'kOps on EC2',
          desc: 'Provisions dedicated control plane and worker nodes across AWS EC2 instances using kOps.',
          meta: 'Command: kops create & update cluster --yes',
          logs: ['[kops] Provisioning control-plane & worker EC2 nodes...', '[kops] Cluster validation passed — all nodes Ready']
        },
        {
          tool: 'docker',
          title: 'Docker Hub Pull',
          label: 'Custom Images',
          desc: 'Pulls custom containerized Nginx frontend and Apache Tomcat Java backend images from Docker Hub.',
          meta: 'Tiers: Nginx + Apache Tomcat',
          logs: ['[dockerhub] Pulling custom Nginx frontend image...', '[dockerhub] Pulling custom Apache Tomcat Java backend image...']
        },
        {
          tool: 'bash',
          title: 'YAML Manifests',
          label: 'kubectl apply',
          desc: 'Applies declarative Kubernetes YAML manifests to deploy multi-tier Pods onto worker nodes.',
          meta: 'Command: kubectl apply -f .',
          logs: ['[kubectl] deployment.apps/nginx-frontend created', '[kubectl] deployment.apps/tomcat-backend created']
        },
        {
          tool: 'kubernetes',
          title: 'NodePort Services',
          label: '31100 & 31200',
          desc: 'Creates NodePort Services with matching label selectors to expose Nginx and Tomcat externally.',
          meta: 'Ports: 31100 (Nginx) • 31200 (Tomcat)',
          logs: ['[svc] service/nginx-svc exposed on NodePort 31100', '[svc] service/tomcat-svc exposed on NodePort 31200']
        },
        {
          tool: 'aws',
          title: 'Security Groups',
          label: 'AWS EC2 SG',
          desc: 'Configures AWS EC2 Security Group inbound rules to allow external NodePort traffic.',
          meta: 'Inbound Rule: 31000–32000 / TCP',
          logs: ['[aws-sg] Allowing inbound TCP 31000–32000 on worker nodes', '[aws-sg] External traffic routing active']
        },
        {
          tool: 'linux',
          title: 'Debug & Align',
          label: 'kubectl logs',
          desc: 'Inspects Pod logs, describe svc, and endpoints to fix targetPort mismatches (80 & 8080).',
          meta: 'targetPort: 80 (Nginx) • 8080 (Tomcat)',
          logs: ['[debug] kubectl get endpoints & kubectl describe svc...', '[fix] Aligned targetPort -> Nginx:80, Tomcat:8080']
        },
        {
          tool: 'tomcat',
          title: 'Multi-Tier Live',
          label: 'Pods Healthy',
          desc: 'Both Nginx frontend and Tomcat Java backend Pods are running and reachable via NodePorts.',
          meta: 'Status: Ready (2/2 tiers online)',
          logs: ['[k8s] Frontend (Nginx) healthy on :31100', '[k8s] Backend (Tomcat) healthy on :31200 — deployment complete']
        }
      ]
    }
  };

  let activePipelineKey = 'nodejs';
  let isSimRunning = false;
  let simTimers = [];

  const stagesContainer = document.getElementById('pipeline-stages');
  const progressFill = document.getElementById('pipeline-progress-fill');
  const packetEl = document.getElementById('pipeline-packet');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorDesc = document.getElementById('inspector-desc');
  const inspectorMeta = document.getElementById('inspector-meta');
  const terminalTitle = document.getElementById('terminal-title');
  const terminalStatus = document.getElementById('terminal-status');
  const terminalBody = document.getElementById('terminal-body');
  const repoLink = document.getElementById('pipeline-repo-link');
  const runBtn = document.getElementById('run-pipeline-btn');

  function clearSimTimers() {
    simTimers.forEach(clearTimeout);
    simTimers = [];
  }

  function appendLog(text, cls = '') {
    if (!terminalBody) return;
    const line = document.createElement('div');
    line.className = `log-line ${cls}`;
    line.textContent = text;
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function inspectStage(stage, idx) {
    inspectorTitle.textContent = `${idx + 1}. ${stage.title} (${stage.label})`;
    inspectorDesc.textContent = stage.desc;
    inspectorMeta.textContent = stage.meta;
    stagesContainer.querySelectorAll('.stage-node').forEach((n, i) => {
      n.classList.toggle('is-selected', i === idx);
    });
  }

  function renderPipeline(key) {
    clearSimTimers();
    isSimRunning = false;
    activePipelineKey = key;
    const data = PIPELINES[key];
    if (!stagesContainer || !data) return;

    if (data.repo) {
      repoLink.href = data.repo;
      repoLink.style.display = '';
    } else {
      repoLink.style.display = 'none';
    }
    terminalTitle.textContent = data.terminalTitle;
    terminalStatus.textContent = 'IDLE';
    terminalStatus.className = 'terminal-status mono';
    progressFill.style.width = '0%';
    packetEl.classList.remove('is-moving');
    packetEl.style.left = '0%';
    runBtn.disabled = false;
    runBtn.textContent = '▶ Run Pipeline';

    stagesContainer.innerHTML = '';
    data.stages.forEach((stage, idx) => {
      const tool = TOOLS[stage.tool];
      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'stage-node';
      node.innerHTML = `
        <div class="stage-icon">${tool.svg}</div>
        <div class="stage-title">${stage.title}</div>
        <div class="stage-tool">${stage.label}</div>
        <div class="stage-status">WAITING</div>
      `;
      node.addEventListener('click', () => inspectStage(stage, idx));
      stagesContainer.appendChild(node);
    });

    const labels = {
      nodejs: 'Node.js DevSecOps',
      java: 'Java App DevSecOps',
      k8s: 'Kubernetes (kOps on AWS)'
    };
    terminalBody.innerHTML = '';
    appendLog(`[ready] Loaded ${labels[key] || key} pipeline (${data.stages.length} stages).`, 'log-dim');
    inspectStage(data.stages[0], 0);
  }

  function runPipeline() {
    if (isSimRunning) return;
    isSimRunning = true;
    const data = PIPELINES[activePipelineKey];
    const nodeEls = Array.from(stagesContainer.querySelectorAll('.stage-node'));

    nodeEls.forEach((n) => {
      n.classList.remove('is-running', 'is-passed');
      n.querySelector('.stage-status').textContent = 'QUEUED';
    });

    terminalBody.innerHTML = '';
    terminalStatus.textContent = 'RUNNING';
    terminalStatus.className = 'terminal-status mono running';
    runBtn.disabled = true;
    runBtn.textContent = 'Running...';
    packetEl.classList.add('is-moving');
    appendLog(`[jenkins] Pipeline build #42 triggered on ${activePipelineKey}...`, 'log-cyan');

    const stepMs = 820;
    data.stages.forEach((stage, idx) => {
      const startTimer = setTimeout(() => {
        const node = nodeEls[idx];
        node.classList.add('is-running');
        node.querySelector('.stage-status').textContent = 'RUNNING';
        inspectStage(stage, idx);

        const pct = ((idx + 0.5) / data.stages.length) * 100;
        packetEl.style.left = `${pct}%`;
        progressFill.style.width = `${Math.round(((idx) / data.stages.length) * 100)}%`;

        appendLog(`--- Stage ${idx + 1}/${data.stages.length}: ${stage.title} ---`, 'log-amber');
        stage.logs.forEach((l) => appendLog(l, 'log-dim'));
      }, idx * stepMs);
      simTimers.push(startTimer);

      const doneTimer = setTimeout(() => {
        const node = nodeEls[idx];
        node.classList.remove('is-running');
        node.classList.add('is-passed');
        node.querySelector('.stage-status').textContent = 'PASSED ✓';
        progressFill.style.width = `${Math.round(((idx + 1) / data.stages.length) * 100)}%`;
        appendLog(`[ok] ${stage.title} passed.`, 'log-green');

        if (idx === data.stages.length - 1) {
          packetEl.style.left = '98%';
          terminalStatus.textContent = 'SUCCESS';
          terminalStatus.className = 'terminal-status mono success';
          appendLog('[jenkins] Pipeline #42 finished: SUCCESS (all gates green)', 'log-green');
          isSimRunning = false;
          runBtn.disabled = false;
          runBtn.textContent = '↻ Run Again';
        }
      }, idx * stepMs + stepMs * 0.72);
      simTimers.push(doneTimer);
    });
  }

  document.querySelectorAll('.pipeline-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.pipeline-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderPipeline(tab.dataset.pipeline);
    });
  });

  if (runBtn) runBtn.addEventListener('click', runPipeline);

  // Project card "Simulate Pipeline" buttons
  document.querySelectorAll('[data-simulate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.simulate;
      const tab = document.querySelector(`.pipeline-tab[data-pipeline="${target}"]`);
      if (tab) tab.click();
      document.getElementById('pipelines').scrollIntoView({ behavior: 'smooth' });
      setTimeout(runPipeline, 550);
    });
  });

  renderPipeline('nodejs');

  /* ------------------------------------------------------------------------
     7. Skills Matrix Rendering
     ------------------------------------------------------------------------ */
  const skillGroups = [
    {
      title: 'Cloud & Infrastructure',
      items: [
        { key: 'aws', label: 'AWS (EC2, S3, SG, IAM)' },
        { key: 'linux', label: 'Linux Administration' }
      ]
    },
    {
      title: 'CI/CD & Build Tools',
      items: [
        { key: 'jenkins', label: 'Jenkins' },
        { key: 'maven', label: 'Maven' },
        { key: 'git', label: 'Git' },
        { key: 'github', label: 'GitHub' },
        { key: 'nexus', label: 'Sonatype Nexus 3' }
      ]
    },
    {
      title: 'Containers & Orchestration',
      items: [
        { key: 'kubernetes', label: 'Kubernetes' },
        { key: 'kubernetes', label: 'kOps' },
        { key: 'docker', label: 'Docker' },
        { key: 'dockercompose', label: 'Docker Compose' },
        { key: 'docker', label: 'Docker Hub' },
        { key: 'tomcat', label: 'Apache Tomcat' },
        { key: 'bash', label: 'Nginx & YAML' }
      ]
    },
    {
      title: 'DevSecOps & Security',
      items: [
        { key: 'sonarqube', label: 'SonarQube (SAST)' },
        { key: 'owasp', label: 'OWASP Dependency-Check' },
        { key: 'trivy', label: 'Trivy (FS & Image)' },
        { key: 'owasp', label: 'Container Hardening' }
      ]
    },
    {
      title: 'Scripting & Automation',
      items: [
        { key: 'python', label: 'Python' },
        { key: 'bash', label: 'Bash / Shell Scripting' }
      ]
    }
  ];

  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skillsGrid.innerHTML = skillGroups.map((group) => `
      <div class="skill-card tilt-card reveal">
        <div class="card-glare" aria-hidden="true"></div>
        <div class="skill-card-head">
          <h3>${group.title}</h3>
          <span class="skill-count mono">${group.items.length} tools</span>
        </div>
        <div class="skill-list">
          ${group.items.map((item) => `
            <span class="skill-item">
              ${TOOLS[item.key].svg}
              <span>${item.label}</span>
            </span>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     8. Mouse-Tracked 3D Tilt & Glare Effect
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 8;
        const ry = (x - 0.5) * 9;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Copy-to-Clipboard, Toast & Mail Composer
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      const label = btn.dataset.label || 'Value';
      try {
        await navigator.clipboard.writeText(value);
        showToast(`✓ Copied ${label}: ${value}`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    });
  });

  const mailForm = document.getElementById('mail-form');
  if (mailForm) {
    mailForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const subject = document.getElementById('mail-subject').value.trim();
      const message = document.getElementById('mail-message').value.trim();
      const signoff = name ? `\n\nBest regards,\n${name}` : `\n\nBest regards,\n[Your Name]\n[Company Name]`;
      const body = `${message}${signoff}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=gosaripallisadikvalli@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      showToast('Opening pre-filled interview invite in Gmail...');
    });
  }

  /* ------------------------------------------------------------------------
     10. Navigation, Scroll Reveal & Live IST Clock
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll Reveal Observer
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('in-view'));
  }

  // Live IST Clock in Footer
  const clockEl = document.getElementById('ist-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).format(new Date());
      clockEl.textContent = `${now.toUpperCase()} IST`;
    } catch {
      clockEl.textContent = 'IST';
    }
  }
  updateClock();
  setInterval(updateClock, 1000);
})();
