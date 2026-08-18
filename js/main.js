/* ============ 主逻辑：渲染 + 交互 ============ */

// ---------- 工具：转义 HTML ----------
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

// ============ 渲染荣誉奖项 ============
function renderHonors() {
  const el = document.getElementById('honors-list');
  el.innerHTML = HONORS.map((h) => `
    <div class="honor-item fade-in">
      <span class="honor-year">${escapeHtml(h.year)}</span>
      <span class="honor-name">${escapeHtml(h.name)}</span>
    </div>
  `).join('');
}

// ============ 渲染技能栈 ============
function renderSkills() {
  const el = document.getElementById('skills-list');
  el.innerHTML = SKILLS.map((g) => `
    <div class="skill-group fade-in">
      <div class="skill-category">
        <span>${escapeHtml(g.category)}</span>
        <span class="skill-level">${escapeHtml(g.level)}</span>
      </div>
      <div class="skill-items">
        ${g.items.map((i) => `<span>${escapeHtml(i)}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// ============ 渲染实习经历 ============
function renderExperiences() {
  const el = document.getElementById('experience-list');
  el.innerHTML = EXPERIENCES.map((e) => `
    <div class="timeline-item fade-in">
      <div class="timeline-card">
        <div class="timeline-meta">
          <span class="timeline-company">${escapeHtml(e.company)}</span>
          <span class="timeline-dept">${escapeHtml(e.dept)}</span>
          <span class="timeline-role">${escapeHtml(e.role)}</span>
          <span class="timeline-date">${escapeHtml(e.date)}</span>
        </div>
        <div class="timeline-project">${escapeHtml(e.project)}</div>
        <ul class="timeline-points">
          ${e.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
        ${e.result ? `<div class="timeline-result">${escapeHtml(e.result)}</div>` : ''}
      </div>
    </div>
  `).join('');
}

// ============ 渲染科研论文 ============
function renderResearchPapers() {
  const el = document.getElementById('research-papers');
  el.innerHTML = RESEARCH_PAPERS.map((r) => `
    <div class="research-card fade-in">
      <span class="research-badge">${escapeHtml(r.badge)}</span>
      <h3 class="research-title">${escapeHtml(r.title)}</h3>
      <p class="research-desc">${escapeHtml(r.desc)}</p>
      <div class="research-links">
        ${r.links.map((l) => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.text)} ↗</a>`).join('')}
      </div>
    </div>
  `).join('');
}

// ============ 渲染项目代码 ============
function renderResearchCodes() {
  const el = document.getElementById('research-codes');
  el.innerHTML = RESEARCH_CODES.map((r) => `
    <div class="research-card fade-in">
      <span class="research-badge">项目代码</span>
      <h3 class="research-title">${escapeHtml(r.title)}</h3>
      <p class="research-desc">${escapeHtml(r.desc)}</p>
      <div class="research-links">
        ${r.links.map((l) => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.text)} ↗</a>`).join('')}
      </div>
    </div>
  `).join('');
}

// ---------- 通用：渲染视频卡片（basePath 是视频所在目录的完整前缀） ----------
function renderVideos(containerId, list, basePath) {
  const el = document.getElementById(containerId);
  el.innerHTML = list.map((d) => `
    <div class="demo-card fade-in" data-src="${escapeHtml(basePath + '/' + d.file)}" data-name="${escapeHtml(d.name)}">
      <div class="demo-thumb">
        <div class="demo-play"></div>
      </div>
      <div class="demo-body">
        <div class="demo-name">${escapeHtml(d.name)}</div>
        <div class="demo-desc">${escapeHtml(d.desc)}</div>
      </div>
    </div>
  `).join('');
}

// ============ 视频弹窗（懒加载 + 加载状态 + 错误处理 + 资源释放） ============
function initVideoModal() {
  const modal = document.getElementById('video-modal');
  const video = document.getElementById('modal-video');
  const title = document.getElementById('modal-title');
  const close = document.getElementById('modal-close');
  const backdrop = document.getElementById('modal-backdrop');
  const loading = document.getElementById('modal-loading');
  const errorBox = document.getElementById('modal-error');
  const currentSrc = { value: '' };

  // ---- 彻底释放视频资源（释放浏览器解码内存） ----
  function releaseVideo() {
    video.pause();
    // 移除所有 source 子节点
    while (video.firstChild) {
      video.removeChild(video.firstChild);
    }
    video.removeAttribute('src');
    video.load();
    currentSrc.value = '';
  }

  function closeModal() {
    modal.classList.remove('open');
    releaseVideo();
    // 重置加载/错误状态
    loading.style.display = 'none';
    errorBox.style.display = 'none';
  }

  // ---- 打开并加载视频 ----
  function openVideo(card) {
    const src = card.getAttribute('data-src');
    const name = card.getAttribute('data-name');

    // 先释放上一个视频，避免内存叠加
    releaseVideo();
    title.textContent = name;
    loading.style.display = 'flex';
    errorBox.style.display = 'none';
    modal.classList.add('open');

    // 用 source 标签设置地址，格式探测失败时能给出提示
    const source = document.createElement('source');
    source.src = src;
    source.type = 'video/mp4';
    video.appendChild(source);
    // 关键：preload=none，仅当用户播放时才真正下载数据
    video.preload = 'none';

    // 加载成功回调
    video.onloadeddata = () => {
      loading.style.display = 'none';
      video.play().catch(() => { /* 用户未交互时浏览器可能阻止自动播放，忽略 */ });
    };
    // 加载进度（用于展示加载提示）
    video.onwaiting = () => { loading.style.display = 'flex'; };
    video.onplaying = () => { loading.style.display = 'none'; };
    video.onerror = () => {
      loading.style.display = 'none';
      errorBox.style.display = 'block';
    };
    currentSrc.value = src;
    video.load();
  }

  // ---- 绑定卡片事件 ----
  function bindCard(card) {
    card.addEventListener('click', () => openVideo(card));
  }
  document.querySelectorAll('#demo-nscc .demo-card, #demo-didi .demo-card').forEach(bindCard);

  // ---- 自定义全屏按钮（解决放大键不起作用） ----
  const fullscreenBtn = document.getElementById('modal-fullscreen');
  const videoWrap = document.querySelector('.modal-video-wrap');

  // 判断浏览器是否支持全屏 API
  function isFullscreenSupported() {
    return document.documentElement.requestFullscreen ||
      document.documentElement.webkitRequestFullscreen ||
      videoWrap.webkitEnterFullscreen; // iOS 专用
  }

  function requestFullscreen() {
    const el = videoWrap; // 全屏整个视频区域（包含视频）
    // 移动端 iOS Safari 支持的特殊全屏
    if (video.webkitEnterFullscreen && !document.fullscreenElement) {
      video.webkitEnterFullscreen();
      return;
    }
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
    }
  }

  fullscreenBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isFullscreenSupported()) {
      requestFullscreen();
    } else {
      errorBox.textContent = '当前浏览器不支持全屏，请使用播放器自带的全屏按钮。';
      errorBox.style.display = 'block';
      setTimeout(() => { errorBox.style.display = 'none'; }, 2500);
    }
  });

  // 监听全屏状态变化，更新按钮图标（可选，保持简单）

  // ---- 关闭 ----
  close.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

// ============ 滚动动画（IntersectionObserver） ============
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
}

// ============ 导航：滚动高亮 + 移动端菜单 ============
function initNav() {
  const nav = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  });

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });

  function updateActive() {
    const y = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (y >= top && y < top + height) {
        navLinks.forEach((l) => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + id);
        });
      }
    });
  }
  window.addEventListener('scroll', updateActive);
  updateActive();
}

// ============ 平滑滚动（锚点） ============
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ============ 初始化 ============
document.addEventListener('DOMContentLoaded', () => {
  renderHonors();
  renderSkills();
  renderExperiences();
  renderResearchPapers();
  renderResearchCodes();
  renderVideos('demo-nscc', DEMOS_NSCC, VIDEO_NSCC);
  renderVideos('demo-didi', DEMOS_DIDI, VIDEO_DIDI);
  initVideoModal();
  initScrollReveal();
  initNav();
  initSmoothScroll();
});
