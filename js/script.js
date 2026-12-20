    document.addEventListener('DOMContentLoaded', () => {
      // Set current year in footer
      document.getElementById('current-year').textContent = new Date().getFullYear();

      // ==========================================
      // 1. TOAST NOTIFICATION HELPER
      // ==========================================
      function showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast-item px-4 py-3 rounded-xl text-xs sm:text-sm text-cyan-100 font-mono flex items-center gap-2.5 max-w-xs';
        toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-cyan-400 shrink-0"></span><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transform = 'translateY(10px)';
          toast.style.transition = 'all 0.3s ease';
          setTimeout(() => toast.remove(), 300);
        }, 3200);
      }


      // Resume Modal Handling
      const resumeBtn = document.getElementById('download-resume-btn');
      const resumeModal = document.getElementById('resume-modal');
      const closeResumeModal = document.getElementById('close-resume-modal');
      const dismissResumeModal = document.getElementById('dismiss-resume-modal');

      function openResumeModal() {
        resumeModal.classList.remove('hidden');
        resumeModal.classList.add('flex');
      }
      function hideResumeModal() {
        resumeModal.classList.add('hidden');
        resumeModal.classList.remove('flex');
      }

      resumeBtn.addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = 'resume/Krunal_Hande_Resume.pdf';
        a.download = 'Krunal_Hande_Resume.pdf';
        document.body.appendChild(a); a.click(); a.remove();
        showToast('Downloading resume...');
      });
      closeResumeModal.addEventListener('click', hideResumeModal);
      dismissResumeModal.addEventListener('click', hideResumeModal);
      resumeModal.addEventListener('click', (e) => {
        if (e.target === resumeModal) hideResumeModal();
      });

      // ==========================================
      // 2. MOBILE NAVIGATION
      // ==========================================
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      const iconOpen = document.getElementById('menu-icon-open');
      const iconClose = document.getElementById('menu-icon-close');

      mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
        iconOpen.classList.toggle('hidden', !isHidden);
        iconClose.classList.toggle('hidden', isHidden);
      });

      document.querySelectorAll('.mobile-link').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
          iconOpen.classList.remove('hidden');
          iconClose.classList.add('hidden');
        });
      });

      // ==========================================
      // 3. SCROLL PROGRESS & BACK-TO-TOP
      // ==========================================
      const scrollProgress = document.getElementById('scroll-progress');
      const backToTop = document.getElementById('back-to-top');

      window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
        scrollProgress.style.width = `${pct}%`;
        scrollProgress.setAttribute('aria-valuenow', String(pct));

        if (scrollTop > 420) {
          backToTop.classList.remove('opacity-0', 'pointer-events-none');
        } else {
          backToTop.classList.add('opacity-0', 'pointer-events-none');
        }
      }, { passive: true });

      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // ==========================================
      // 4. INTERACTIVE TERMINAL WIDGET
      // ==========================================
      const terminalOutput = document.getElementById('terminal-output');
      const terminalForm = document.getElementById('terminal-form');
      const terminalInput = document.getElementById('terminal-input');

      const terminalCommands = {
        help: 'Available commands: <span class="text-cyan-300">whoami</span>, <span class="text-cyan-300">skills</span>, <span class="text-cyan-300">experience</span>, <span class="text-cyan-300">projects</span>, <span class="text-cyan-300">contact</span>, <span class="text-purple-300">clear</span>',
        whoami: 'Krunal Hande — DevOps &amp; Systems Engineer<br/>Systems Analyst with ~2 years experience in fintech trading operations, Linux administration, CI/CD, and AWS cloud infrastructure.',
        skills: '<span class="text-cyan-300">Scripting:</span> Shell Scripting, Python, SQL<br/><span class="text-cyan-300">DevOps:</span> Git, Jenkins, Ansible, Docker, Kubernetes, Terraform<br/><span class="text-cyan-300">Cloud &amp; OS:</span> AWS (EC2, S3, IAM, CloudFront), Linux, Red Hat<br/><span class="text-cyan-300">DB &amp; Tools:</span> MariaDB, MySQL, ServiceNow, ALM, Control-M, Apache Airflow, ITIL',
        experience: '• <span class="text-white">National Stock Exchange of India Limited</span> (Apr 2024 – Dec 2025) — Systems Analyst, Mumbai<br/>• <span class="text-white">S M Auto</span> (Oct 2022 – Jun 2023) — Graduate Engineer Trainee, Pune',
        projects: '01. AWS CI/CD Pipeline Automation for Web Services<br/>02. Hercules Price Feed Live — NSE CM Segment<br/>03. Isolated Recovery Environment (IRE)<br/>04. Server Performance Monitoring<br/>05. Dockerized Node.js Application',
        contact: 'Email: <span class="text-cyan-300">krunalhande409@gmail.com</span><br/>Phone: <span class="text-cyan-300">+91 7775013215</span><br/>LinkedIn: <span class="text-purple-300">linkedin.com/in/krunal-h-100353137</span>'
      };

      function runTerminalCommand(rawCmd) {
        const cmd = rawCmd.trim().toLowerCase();
        if (!cmd) return;

        if (cmd === 'clear') {
          terminalOutput.innerHTML = '<div class="text-slate-400">Terminal cleared. Type <span class="text-cyan-400">help</span> for available commands.</div>';
          return;
        }

        const response = terminalCommands[cmd] || `Command not found: <span class="text-rose-400">${cmd}</span>. Type <span class="text-cyan-400">help</span> for valid commands.`;
        const block = document.createElement('div');
        block.innerHTML = `
          <span class="text-emerald-400">krunal@devops:~$</span> <span class="text-white">${cmd}</span>
          <div class="text-slate-300 mt-1 pl-2 border-l-2 border-cyan-500/40 leading-relaxed">${response}</div>
        `;
        terminalOutput.appendChild(block);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }

      terminalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runTerminalCommand(terminalInput.value);
        terminalInput.value = '';
      });

      document.querySelectorAll('.term-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          runTerminalCommand(chip.dataset.cmd);
        });
      });

      // ==========================================
      // 5. TECHNICAL SKILLS DATA & FILTERING
      // ==========================================
      const skillsData = [
        // Programming & Scripting
        { name: 'Shell Scripting', category: 'programming', label: 'Programming & Scripting', icon: 'devicon-bash-plain text-cyan-300' },
        { name: 'Python', category: 'programming', label: 'Programming & Scripting', icon: 'devicon-python-plain colored' },
        { name: 'SQL', category: 'programming', label: 'Programming & Scripting', icon: 'devicon-azuresqldatabase-plain colored' },

        // DevOps & Automation
        { name: 'Git', category: 'devops', label: 'DevOps & Automation', icon: 'devicon-git-plain colored' },
        { name: 'Jenkins', category: 'devops', label: 'DevOps & Automation', icon: 'devicon-jenkins-plain colored' },
        { name: 'Ansible', category: 'devops', label: 'DevOps & Automation', icon: 'devicon-ansible-plain text-white' },
        { name: 'Docker', category: 'devops', label: 'DevOps & Automation', icon: 'devicon-docker-plain colored' },
        { name: 'Kubernetes', category: 'devops', label: 'DevOps & Automation', icon: 'devicon-kubernetes-plain colored' },
        { name: 'Terraform', category: 'devops', label: 'DevOps & Automation', icon: 'devicon-terraform-plain colored' },

        // Cloud
        { name: 'AWS', category: 'cloud', label: 'Cloud', icon: 'devicon-amazonwebservices-plain-wordmark colored' },
        { name: 'EC2', category: 'cloud', label: 'Cloud', svg: '<svg class="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" stroke-width="1.8"/><path stroke-width="1.8" d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>' },
        { name: 'S3', category: 'cloud', label: 'Cloud', svg: '<svg class="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="1.8" d="M4 7v10c0 2.2 3.6 4 8 4s8-1.8 8-4V7M4 7c0 2.2 3.6 4 8 4s8-1.8 8-4M4 7c0-2.2 3.6-4 8-4s8 1.8 8 4"/></svg>' },
        { name: 'IAM', category: 'cloud', label: 'Cloud', svg: '<svg class="w-7 h-7 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>' },
        { name: 'CloudFront', category: 'cloud', label: 'Cloud', svg: '<svg class="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke-width="1.8"/><path stroke-width="1.8" d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>' },

        // Operating Systems
        { name: 'Linux', category: 'os', label: 'Operating Systems', icon: 'devicon-linux-plain text-amber-300' },
        { name: 'Red Hat', category: 'os', label: 'Operating Systems', icon: 'devicon-redhat-plain colored' },

        // Databases
        { name: 'MariaDB', category: 'databases', label: 'Databases', icon: 'devicon-mariadb-plain colored' },
        { name: 'MySQL', category: 'databases', label: 'Databases', icon: 'devicon-mysql-plain colored' },

        // Tools & Practices
        { name: 'ServiceNow', category: 'tools', label: 'Tools & Practices', svg: '<svg class="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' },
        { name: 'ALM', category: 'tools', label: 'Tools & Practices', svg: '<svg class="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>' },
        { name: 'Control-M', category: 'tools', label: 'Tools & Practices', svg: '<svg class="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' },
        { name: 'Apache Airflow', category: 'tools', label: 'Tools & Practices', icon: 'devicon-apacheairflow-plain colored' },
        { name: 'ITIL', category: 'tools', label: 'Tools & Practices', svg: '<svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>' }
      ];

      const skillsGrid = document.getElementById('skills-grid');

      function renderSkills(filter) {
        const filtered = filter === 'all' ? skillsData : skillsData.filter((s) => s.category === filter);
        skillsGrid.innerHTML = filtered.map((skill) => `
          <div class="glass-card rounded-xl p-4 flex flex-col items-center text-center gap-2.5 group">
            <div class="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
              ${skill.icon ? `<i class="${skill.icon} text-3xl"></i>` : skill.svg}
            </div>
            <div>
              <h3 class="font-display font-semibold text-sm text-white">${skill.name}</h3>
              <p class="font-mono text-[10px] text-slate-400 mt-0.5">${skill.label}</p>
            </div>
          </div>
        `).join('');
      }

      renderSkills('all');

      document.querySelectorAll('.skill-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('.skill-tab').forEach((t) => {
            t.setAttribute('aria-selected', 'false');
            t.className = 'skill-tab px-4 py-2 rounded-xl font-mono text-xs sm:text-sm font-medium bg-slate-900/70 text-slate-300 border border-slate-700/80 hover:border-cyan-400/40 transition-all';
          });
          tab.setAttribute('aria-selected', 'true');
          tab.className = 'skill-tab px-4 py-2 rounded-xl font-mono text-xs sm:text-sm font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-400/60 transition-all';
          renderSkills(tab.dataset.category);
        });
      });

      // ==========================================
      // 6. INTERACTIVE PROJECT ARCHITECTURE DIAGRAMS
      // ==========================================

      // Project 01: AWS CI/CD Pipeline
      const cicdStages = [
        { name: 'Developer', desc: 'Commits application code and infrastructure updates to source control.' },
        { name: 'GitHub', desc: 'Hosts repository and triggers automated Jenkins builds via GitHub webhooks.' },
        { name: 'Jenkins', desc: 'Orchestrates CI/CD pipeline stages, cutting deployment time from 30 min to under 10 min.' },
        { name: 'Docker', desc: 'Packages web services into consistent, portable container images.' },
        { name: 'AWS ECR', desc: 'Stores versioned Docker container images securely in Elastic Container Registry.' },
        { name: 'Ansible', desc: 'Executes playbooks for automated server configuration management and deployment.' },
        { name: 'AWS EC2', desc: 'Runs containerized web services on Terraform-provisioned AWS EC2 & VPC infrastructure.' },
        { name: 'CloudWatch', desc: 'Provides automated monitoring and health checks, reducing mean time to detection by 60%.' }
      ];

      const cicdContainer = document.getElementById('cicd-pipeline');
      const cicdDetail = document.getElementById('cicd-detail');
      const simulateBtn = document.getElementById('simulate-cicd-btn');

      cicdStages.forEach((stage, idx) => {
        const node = document.createElement('button');
        node.type = 'button';
        node.className = 'arch-node px-3 py-2 rounded-lg font-mono text-xs text-slate-200 font-medium';
        node.textContent = stage.name;
        node.dataset.idx = idx;
        node.addEventListener('click', () => {
          highlightCicdNode(idx);
        });
        cicdContainer.appendChild(node);

        if (idx < cicdStages.length - 1) {
          const arrow = document.createElement('span');
          arrow.className = 'arch-arrow font-mono text-sm select-none';
          arrow.textContent = '→';
          arrow.dataset.arrowIdx = idx;
          cicdContainer.appendChild(arrow);
        }
      });

      function highlightCicdNode(idx) {
        cicdContainer.querySelectorAll('.arch-node').forEach((n, i) => {
          n.classList.toggle('active-node', i === idx);
        });
        cicdContainer.querySelectorAll('.arch-arrow').forEach((a, i) => {
          a.classList.toggle('active-arrow', i < idx);
        });
        cicdDetail.innerHTML = `<span class="text-cyan-400 font-semibold">[Stage ${idx + 1}/${cicdStages.length}: ${cicdStages[idx].name}]</span> ${cicdStages[idx].desc}`;
      }

      let simRunning = false;
      simulateBtn.addEventListener('click', () => {
        if (simRunning) return;
        simRunning = true;
        let step = 0;
        highlightCicdNode(step);
        const timer = setInterval(() => {
          step++;
          if (step >= cicdStages.length) {
            clearInterval(timer);
            simRunning = false;
            showToast('CI/CD Pipeline simulation completed.');
            return;
          }
          highlightCicdNode(step);
        }, 650);
      });

      // Project 02: Hercules Price Feed Live
      const herculesStages = [
        { title: 'Legacy Feed', sub: 'Existing Module', desc: 'Evaluated legacy Price Feed dependencies, firewall rules, and migration prerequisites.' },
        { title: '48+ Provisioned Servers', sub: 'Linux & Network', desc: 'Coordinated provisioning of 48+ servers, IP configurations, and firewall approvals.' },
        { title: 'Hercules Architecture', sub: 'Java Service-Based', desc: 'Migrated Price Feed to service-based Hercules architecture with Java components.' },
        { title: 'New DB & UAT', sub: '10+ Modules Validated', desc: 'Integrated new databases, executed UAT across 10+ modules, and resolved 15 critical issues pre-prod.' }
      ];

      const herculesFlow = document.getElementById('hercules-flow');
      const herculesDetail = document.getElementById('hercules-detail');

      herculesStages.forEach((stage, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'arch-node p-3.5 rounded-xl text-left';
        card.innerHTML = `
          <div class="font-mono text-[10px] text-purple-400">STEP 0${idx + 1}</div>
          <div class="font-display font-semibold text-sm text-white mt-0.5">${stage.title}</div>
          <div class="font-mono text-[11px] text-slate-400 mt-0.5">${stage.sub}</div>
        `;
        card.addEventListener('click', () => {
          herculesFlow.querySelectorAll('.arch-node').forEach((n, i) => n.classList.toggle('active-node', i === idx));
          herculesDetail.innerHTML = `<span class="text-purple-400 font-semibold">[${stage.title}]</span> ${stage.desc}`;
        });
        herculesFlow.appendChild(card);
      });

      // Project 03: Isolated Recovery Environment (IRE)
      const ireTiers = [
        { title: 'Primary Production', sub: 'Tier 1 — Live Trading', desc: 'Mission-critical trading applications operating in primary production.' },
        { title: 'Disaster Recovery', sub: 'Tier 2 — Secondary Failover', desc: 'Standard Disaster Recovery site for business continuity.' },
        { title: 'Isolated Recovery Environment', sub: 'Tier 3 — 15+ Linux/Windows', desc: 'Tertiary failover environment with 15+ provisioned Linux & Windows servers, 95% first-pass DR success, and 100+ dummy trading simulations.' }
      ];

      const ireFlow = document.getElementById('ire-flow');
      const ireDetail = document.getElementById('ire-detail');

      ireTiers.forEach((tier, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'arch-node p-3.5 rounded-xl text-left';
        card.innerHTML = `
          <div class="font-mono text-[10px] text-emerald-400">TIER 0${idx + 1}</div>
          <div class="font-display font-semibold text-sm text-white mt-0.5">${tier.title}</div>
          <div class="font-mono text-[11px] text-slate-400 mt-0.5">${tier.sub}</div>
        `;
        card.addEventListener('click', () => {
          ireFlow.querySelectorAll('.arch-node').forEach((n, i) => n.classList.toggle('active-node', i === idx));
          ireDetail.innerHTML = `<span class="text-emerald-400 font-semibold">[${tier.title}]</span> ${tier.desc}`;
        });
        ireFlow.appendChild(card);
      });

      // ==========================================
      // 6b. PROJECT 04 / 05 FLOWS + ARCHITECTURE DIAGRAM
      // ==========================================
      function buildFlow(containerId, detailId, color, steps) {
        const box = document.getElementById(containerId);
        const detail = document.getElementById(detailId);
        steps.forEach((st, idx) => {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'arch-node p-3.5 rounded-xl text-left';
          card.innerHTML = `<div class="font-mono text-[10px] text-${color}-400">STEP 0${idx + 1}</div><div class="font-display font-semibold text-sm text-white mt-0.5">${st[0]}</div><div class="font-mono text-[11px] text-slate-400 mt-0.5">${st[1]}</div>`;
          card.addEventListener('click', () => {
            box.querySelectorAll('.arch-node').forEach((n, i) => n.classList.toggle('active-node', i === idx));
            detail.innerHTML = `<span class="text-${color}-400 font-semibold">[${st[0]}]</span> ${st[2]}`;
          });
          box.appendChild(card);
        });
      }
      buildFlow('monitor-flow', 'monitor-detail', 'amber', [
        ['Collect', 'CPU / memory / disk', 'Bash script reads CPU, memory and disk utilization and finds resource-consuming processes.'],
        ['Check', 'Thresholds', 'Configurable utilization thresholds decide when a resource needs an alert.'],
        ['Log & Alert', 'JSON output', 'Results are written as structured JSON logs, with alerts for breached thresholds.'],
        ['Schedule', 'Cron / Systemd', 'Runs automatically on a schedule using Cron and Systemd.'],
        ['Validate', 'GitHub Actions', 'GitHub Actions validates the script automatically on changes.']
      ]);
      buildFlow('docker-flow', 'docker-detail', 'sky', [
        ['Docker Image', 'Custom build', 'Custom Docker image built for the Node.js application.'],
        ['Docker Compose', 'Multi-container', 'Compose defines and runs the application, MongoDB and Mongo Express together.'],
        ['Networking', 'Inter-container', 'Docker networking lets the containers communicate with each other.'],
        ['Volumes', 'Persistent storage', 'Docker volumes keep the MongoDB data persistent.'],
        ['Docker Hub', 'Published images', 'Images are published to Docker Hub.']
      ]);

      const archGroups = [
        { title: 'Source & CI/CD', color: 'cyan', nodes: [
          ['GitHub', 'Source control; webhooks trigger builds on push.'],
          ['Jenkins', 'CI/CD server that runs the build, test and deployment workflow.'] ] },
        { title: 'Infrastructure as Code', color: 'purple', nodes: [
          ['Terraform', 'IaC tool that provisions the cloud resources: EC2, VPC, S3 and IAM.'] ] },
        { title: 'AWS Cloud', color: 'amber', nodes: [
          ['VPC', 'Network layer for the cloud resources.'],
          ['IAM', 'Access roles and permissions.'],
          ['EC2', 'Compute instances that host the applications.'],
          ['S3', 'Object storage.'],
          ['CloudWatch', 'Monitoring and health checks.'] ] },
        { title: 'Configuration (Linux nodes)', color: 'emerald', nodes: [
          ['Ansible', 'Configures the Linux nodes and deploys the application with playbooks.'] ] },
        { title: 'Containers', color: 'sky', nodes: [
          ['Docker', 'Packages applications into container images.'],
          ['Kubernetes', 'Container orchestration platform in my toolset.'] ] }
      ];
      const archBox = document.getElementById('arch-diagram');
      const archDetail = document.getElementById('arch-detail');
      const archNodes = [];
      archGroups.forEach((g, gi) => {
        const wrap = document.createElement('div');
        wrap.className = 'arch-group p-4 rounded-xl bg-navy-950/80 border border-slate-800';
        wrap.style.animationDelay = `${gi * 0.6}s`;
        wrap.innerHTML = `<div class="font-mono text-[11px] text-${g.color}-400 mb-3">${g.title}</div><div class="flex flex-wrap gap-2"></div>`;
        g.nodes.forEach((n) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'arch-node px-3 py-2 rounded-lg font-mono text-xs text-slate-200 font-medium';
          b.textContent = n[0];
          b._info = n;
          b.addEventListener('click', () => selectArch(archNodes.indexOf(b)));
          wrap.lastElementChild.appendChild(b);
          archNodes.push(b);
        });
        archBox.appendChild(wrap);
      });
      function selectArch(idx) {
        archNodes.forEach((n, i) => n.classList.toggle('active-node', i === idx));
        const n = archNodes[idx]._info;
        archDetail.innerHTML = `<span class="text-cyan-400 font-semibold">[${n[0]}]</span> ${n[1]}`;
      }
      let archRunning = false;
      document.getElementById('arch-trace-btn').addEventListener('click', () => {
        if (archRunning) return;
        archRunning = true;
        const order = ['GitHub', 'Jenkins', 'Terraform', 'VPC', 'IAM', 'EC2', 'S3', 'CloudWatch', 'Ansible', 'Docker', 'Kubernetes'];
        let step = 0;
        selectArch(archNodes.findIndex((b) => b.textContent === order[0]));
        const t = setInterval(() => {
          step++;
          if (step >= order.length) { clearInterval(t); archRunning = false; return; }
          selectArch(archNodes.findIndex((b) => b.textContent === order[step]));
        }, 700);
      });

      // ==========================================
      // 7. ANIMATED COUNTERS & SCROLL REVEAL
      // ==========================================
      function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        if (isNaN(target) || el.dataset.animated === 'true') return;
        el.dataset.animated = 'true';
        const duration = 1200;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target);
          if (progress < 1) requestAnimationFrame(update);
          else el.textContent = target;
        }
        requestAnimationFrame(update);
      }

      // Animate Hero Counters Immediately on Load
      document.querySelectorAll('.hero-counter').forEach(animateCounter);

      // IntersectionObserver for Reveal & Career Highlight Counters
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.querySelectorAll('.stat-counter').forEach(animateCounter);
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });

      document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

      // ==========================================
      // 8. CONTACT FORM VALIDATION & FEEDBACK
      // ==========================================
      const contactForm = document.getElementById('contact-form');
      const formFeedback = document.getElementById('form-feedback');

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !subject || !message) {
          formFeedback.className = 'p-3.5 rounded-xl text-sm font-medium bg-rose-500/15 border border-rose-500/40 text-rose-300';
          formFeedback.textContent = 'Please complete all required fields before sending.';
          return;
        }

        if (!emailPattern.test(email)) {
          formFeedback.className = 'p-3.5 rounded-xl text-sm font-medium bg-rose-500/15 border border-rose-500/40 text-rose-300';
          formFeedback.textContent = 'Please enter a valid email address.';
          return;
        }

        formFeedback.className = 'p-3.5 rounded-xl text-sm font-medium bg-emerald-500/15 border border-emerald-500/40 text-emerald-300';
        formFeedback.textContent = `Thank you, ${name}. Opening your email app so you can send this message to krunalhande409@gmail.com.`;
        window.location.href = 'mailto:krunalhande409@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
        showToast('Opening your email app...');
        contactForm.reset();
      });
    });