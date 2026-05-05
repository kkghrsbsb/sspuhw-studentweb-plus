// ==UserScript==
// @name         sspuhw-studentweb-plus
// @namespace    https://github.com/kkghrsbsb/sspuhw-studentweb-plus
// @version      0.3.1
// @description  上海第二工业大学《操作系统》作业提交页面增强：UI 美化 + 作业状态 + 图片裁切压缩
// @author       sspuhw
// @license      MIT
// @match        https://studentweb.sspu.edu.cn/*
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @require      https://cdn.jsdelivr.net/npm/cropperjs@1.6.2/dist/cropper.min.js
// @downloadURL  https://update.greasyfork.org/scripts/576569/sspuhw-studentweb-plus.user.js
// @updateURL    https://update.greasyfork.org/scripts/576569/sspuhw-studentweb-plus.meta.js
// ==/UserScript==

(function () {
  'use strict';

  // ── 工具 ────────────────────────────────────────
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function getPage() {
    const p = location.pathname;
    if (p === '/' || p === '')       return 'login';
    if (p.startsWith('/TaskList'))   return 'tasklist';
    if (p === '/detail')             return 'choice';
    if (p === '/detail2')            return 'judge';
    if (p === '/detail3')            return 'short';
    if (p === '/detail4')            return 'analysis';
    if (p.startsWith('/result'))     return 'result';
    return 'unknown';
  }

  // ── 全局样式 ────────────────────────────────────
  function injectGlobalStyles() {
    GM_addStyle(`
      *, *::before, *::after { box-sizing: border-box; }

      :root {
        --bg:        #f5f6fa;
        --bg-white:  #ffffff;
        --border:    #e2e5ec;
        --text:      #1a1d2e;
        --text-dim:  #8a8fa8;
        --accent:    #3b5bdb;
        --accent-bg: #eef2ff;
        --green:     #2f9e44;
        --green-bg:  #ebfbee;
        --yellow:    #e67700;
        --yellow-bg: #fff9db;
        --red:       #c92a2a;
        --red-bg:    #fff5f5;
        --radius:    8px;
        --shadow:    0 1px 4px rgba(0,0,0,.07), 0 4px 16px rgba(0,0,0,.05);
        --font:      'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
      }

      html, body {
        margin: 0; padding: 0;
        background: var(--bg) !important;
        color: var(--text) !important;
        font-family: var(--font) !important;
        font-size: 16px; line-height: 1.65;
      }

      .sp-card {
        background: var(--bg-white); border: 1px solid var(--border);
        border-radius: var(--radius); padding: 20px 24px; box-shadow: var(--shadow);
      }

      .sp-btn {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 7px 15px; border: 1px solid transparent; border-radius: 6px;
        cursor: pointer; font-size: 13px; font-family: var(--font); font-weight: 500;
        transition: background .13s, border-color .13s, opacity .13s; white-space: nowrap;
      }
      .sp-btn:disabled { opacity: .45; cursor: not-allowed; }
      .sp-btn-primary { background: var(--accent); color: #fff; border-color: var(--accent); }
      .sp-btn-primary:hover:not(:disabled) { background: #2f4ac7; border-color: #2f4ac7; }
      .sp-btn-ghost { background: var(--bg-white); color: var(--text-dim); border-color: var(--border); }
      .sp-btn-ghost:hover:not(:disabled) { border-color: #adb5bd; color: var(--text); }

      .sp-badge {
        display: inline-flex; align-items: center; gap: 5px;
        padding: 2px 9px; border-radius: 20px; font-size: 12px; font-weight: 600;
      }
      .sp-badge-active  { background: var(--green-bg);  color: var(--green); }
      .sp-badge-ended   { background: #f1f3f5; color: var(--text-dim); }
      .sp-badge-pending { background: var(--yellow-bg); color: var(--yellow); }

      #sp-toast {
        position: fixed; bottom: 22px; right: 22px; z-index: 999999;
        display: flex; flex-direction: column; gap: 8px; pointer-events: none;
      }
      .sp-toast-item {
        padding: 10px 15px; border-radius: 7px; font-size: 13px;
        box-shadow: 0 2px 10px rgba(0,0,0,.13); animation: sp-in .2s ease;
        pointer-events: none; max-width: 280px;
      }
      .sp-toast-item.success { background: var(--green-bg); color: var(--green); border: 1px solid #b2f2bb; }
      .sp-toast-item.error   { background: var(--red-bg);   color: var(--red);   border: 1px solid #ffc9c9; }
      .sp-toast-item.info    { background: var(--accent-bg);color: var(--accent);border: 1px solid #bac8ff; }
      @keyframes sp-in {
        from { opacity:0; transform:translateY(6px); }
        to   { opacity:1; transform:translateY(0); }
      }

      #sp-root { max-width: 860px; margin: 0 auto; padding: 36px 28px 70px; }

      #sp-topbar {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 22px; gap: 12px; flex-wrap: wrap;
      }
      #sp-topbar h2 { margin: 0; font-size: 18px; font-weight: 700; }
      .sp-user { font-size: 13px; color: var(--text-dim); }

      .sp-select {
        background: var(--bg-white); border: 1px solid var(--border); border-radius: 6px;
        color: var(--text); font-family: var(--font); padding: 6px 10px;
        font-size: 13px; cursor: pointer; margin-bottom: 18px;
      }
      .sp-select:focus { outline: 2px solid var(--accent); outline-offset: 1px; }

      .sp-section-label {
        font-size: 11px; font-weight: 600; color: var(--text-dim);
        text-transform: uppercase; letter-spacing: .07em; margin: 0 0 10px;
      }

      .sp-task-card {
        background: var(--bg-white); border: 1px solid var(--border);
        border-radius: var(--radius); padding: 15px 18px; margin-bottom: 9px;
        transition: box-shadow .13s;
      }
      .sp-task-card:hover { box-shadow: 0 2px 10px rgba(0,0,0,.09); }
      .sp-task-header {
        display: flex; align-items: flex-start; justify-content: space-between;
        gap: 10px; margin-bottom: 7px; flex-wrap: wrap;
      }
      .sp-task-id   { font-size: 12px; color: var(--text-dim); margin-bottom: 2px; }
      .sp-task-name { font-size: 15px; font-weight: 600; }
      .sp-task-meta { font-size: 13px; color: var(--text-dim); display: flex; gap: 14px; margin-bottom: 11px; flex-wrap: wrap; }
      .sp-type-group { display: flex; gap: 7px; flex-wrap: wrap; }
      .sp-type-btn {
        padding: 5px 14px; border-radius: 5px; font-size: 13px;
        background: var(--bg); border: 1px solid var(--border);
        color: var(--text); cursor: pointer; font-family: var(--font);
        transition: background .12s, border-color .12s, color .12s;
      }
      .sp-type-btn:hover { background: var(--accent-bg); border-color: var(--accent); color: var(--accent); }

      .sp-page-subtitle { font-size: 12px; color: var(--text-dim); margin-bottom: 3px; }
      .sp-page-title    { margin: 0 0 20px; font-size: 17px; font-weight: 700; }

      .sp-q-card {
        background: var(--bg-white); border: 1px solid var(--border);
        border-radius: var(--radius); padding: 18px 20px; margin-bottom: 10px;
      }
      .sp-q-body { font-size: 15px; line-height: 1.9; color: var(--text); margin-bottom: 13px; }
      .sp-q-body img { max-width: 100%; border-radius: 5px; margin: 6px 0; }
      .sp-q-body * { color: var(--text) !important; font-family: var(--font) !important; }

      .sp-answered-badge {
        display: inline-flex; align-items: center; gap: 5px;
        padding: 2px 9px; border-radius: 20px; font-size: 12px; font-weight: 600;
        background: var(--green-bg); color: var(--green); margin-bottom: 10px;
      }

      .sp-radio-group { display: flex; flex-direction: column; gap: 7px; }
      .sp-radio-opt {
        display: flex; align-items: center; gap: 9px;
        padding: 9px 14px; border: 1px solid var(--border);
        border-radius: 6px; cursor: pointer; font-size: 14px;
        transition: background .12s, border-color .12s;
      }
      .sp-radio-opt:hover { background: var(--accent-bg); border-color: var(--accent); }
      .sp-radio-opt input { accent-color: var(--accent); }
      .sp-radio-opt.sp-selected { background: var(--accent-bg); border-color: var(--accent); color: var(--accent); }

      .sp-submit-row {
        display: flex; align-items: center; gap: 10px;
        margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border);
      }
      .sp-submit-hint { font-size: 12px; color: var(--text-dim); }

      .sp-upload-area {
        margin-top: 12px; padding: 18px 16px;
        background: var(--bg); border: 2px dashed var(--border);
        border-radius: 10px; transition: border-color .15s, background .15s;
      }
      .sp-upload-area.sp-drag-over {
        border-color: var(--accent); background: var(--accent-bg);
      }
      .sp-upload-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
      .sp-file-pick {
        display: inline-flex; flex-direction: column; align-items: center; gap: 6px;
        padding: 16px 24px; background: var(--bg-white);
        border: 1.5px dashed var(--border); border-radius: 8px;
        cursor: pointer; font-size: 14px; color: var(--text-dim);
        font-family: var(--font); transition: border-color .12s, color .12s, background .12s;
        min-width: 140px; text-align: center;
      }
      .sp-file-pick:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-bg); }
      .sp-file-pick .sp-pick-hint { font-size: 11px; color: var(--text-dim); margin-top: 2px; }
      .sp-file-pick input[type=file] { display: none; }
      .sp-file-name { font-size: 12px; color: var(--text-dim); }
      .sp-thumb { width: 56px; height: 56px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border); }
      .sp-submitted-img { display: block; max-width: 300px; margin-top: 10px; border-radius: 6px; border: 1px solid var(--border); }

      #sp-crop-modal {
        position: fixed; inset: 0; z-index: 100000;
        background: rgba(0,0,0,.4); backdrop-filter: blur(3px);
        display: flex; align-items: center; justify-content: center;
      }
      #sp-crop-modal.sp-hidden { display: none; }
      #sp-crop-box {
        background: var(--bg-white); border: 1px solid var(--border); border-radius: 12px;
        padding: 22px; width: min(92vw, 660px); max-height: 90vh; overflow-y: auto;
        box-shadow: 0 8px 40px rgba(0,0,0,.15);
      }
      #sp-crop-box h3 { margin: 0 0 14px; font-size: 15px; font-weight: 600; }
      #sp-crop-img-wrap { width: 100%; max-height: 400px; background: #f1f3f5; border-radius: 7px; overflow: hidden; }
      #sp-crop-img-wrap img { display: block; max-width: 100%; }
      #sp-crop-footer { display: flex; align-items: center; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
      #sp-crop-info { font-size: 12px; color: var(--text-dim); flex: 1; }
      #sp-crop-preview-row { margin-top: 12px; }
      #sp-crop-preview-row p { font-size: 12px; color: var(--text-dim); margin: 0 0 7px; }
      #sp-crop-preview { width: 100px; height: 100px; overflow: hidden; border-radius: 5px; border: 1px solid var(--border); }

      /*!
       * Cropper.js v1.6.2 CSS
       */.cropper-container{-webkit-touch-callout:none;direction:ltr;font-size:0;line-height:0;position:relative;-ms-touch-action:none;touch-action:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.cropper-container img{backface-visibility:hidden;display:block;height:100%;image-orientation:0deg;max-height:none!important;max-width:none!important;min-height:0!important;min-width:0!important;width:100%}.cropper-canvas,.cropper-crop-box,.cropper-drag-box,.cropper-modal,.cropper-wrap-box{bottom:0;left:0;position:absolute;right:0;top:0}.cropper-canvas,.cropper-wrap-box{overflow:hidden}.cropper-drag-box{background-color:#fff;opacity:0}.cropper-modal{background-color:#000;opacity:.5}.cropper-view-box{display:block;height:100%;outline:1px solid #39f;outline-color:rgba(51,153,255,.75);overflow:hidden;width:100%}.cropper-dashed{border:0 dashed #eee;display:block;opacity:.5;position:absolute}.cropper-dashed.dashed-h{border-bottom-width:1px;border-top-width:1px;height:33.33333%;left:0;top:33.33333%;width:100%}.cropper-dashed.dashed-v{border-left-width:1px;border-right-width:1px;height:100%;left:33.33333%;top:0;width:33.33333%}.cropper-center{display:block;height:0;left:50%;opacity:.75;position:absolute;top:50%;width:0}.cropper-center:after,.cropper-center:before{background-color:#eee;content:" ";display:block;position:absolute}.cropper-center:before{height:1px;left:-3px;top:0;width:7px}.cropper-center:after{height:7px;left:0;top:-3px;width:1px}.cropper-face,.cropper-line,.cropper-point{display:block;height:100%;opacity:.1;position:absolute;width:100%}.cropper-face{background-color:#fff;left:0;top:0}.cropper-line{background-color:#39f}.cropper-line.line-e{cursor:ew-resize;right:-3px;top:0;width:5px}.cropper-line.line-n{cursor:ns-resize;height:5px;left:0;top:-3px}.cropper-line.line-w{cursor:ew-resize;left:-3px;top:0;width:5px}.cropper-line.line-s{bottom:-3px;cursor:ns-resize;height:5px;left:0}.cropper-point{background-color:#39f;height:5px;opacity:.75;width:5px}.cropper-point.point-e{cursor:ew-resize;margin-top:-3px;right:-3px;top:50%}.cropper-point.point-n{cursor:ns-resize;left:50%;margin-left:-3px;top:-3px}.cropper-point.point-w{cursor:ew-resize;left:-3px;margin-top:-3px;top:50%}.cropper-point.point-s{bottom:-3px;cursor:s-resize;left:50%;margin-left:-3px}.cropper-point.point-ne{cursor:nesw-resize;right:-3px;top:-3px}.cropper-point.point-nw{cursor:nwse-resize;left:-3px;top:-3px}.cropper-point.point-sw{bottom:-3px;cursor:nesw-resize;left:-3px}.cropper-point.point-se{bottom:-3px;cursor:nwse-resize;height:20px;opacity:1;right:-3px;width:20px}@media (min-width:768px){.cropper-point.point-se{height:15px;width:15px}}@media (min-width:992px){.cropper-point.point-se{height:10px;width:10px}}@media (min-width:1200px){.cropper-point.point-se{height:5px;opacity:.75;width:5px}}.cropper-point.point-se:before{background-color:#39f;bottom:-50%;content:" ";display:block;height:200%;opacity:0;position:absolute;right:-50%;width:200%}.cropper-invisible{opacity:0}.cropper-bg{background-image:url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQAQMAAAAlPW0iAAAAA3NCSVQICAjb4U/gAAAABlBMVEXMzMz////TjRV2AAAACXBIWXMAAArrAAAK6wGCiw1aAAAAHHRFWHRTb2Z0d2FyZQBBZG9iZSBGaXJld29ya3MgQ1M26LyyjAAAABFJREFUCJlj+M/AgBVhF/0PAH6/D/HkDxOGAAAAAElFTkSuQmCC")}.cropper-hide{display:block;height:0;position:absolute;width:0}.cropper-hidden{display:none!important}.cropper-move{cursor:move}.cropper-crop{cursor:crosshair}.cropper-disabled .cropper-drag-box,.cropper-disabled .cropper-face,.cropper-disabled .cropper-line,.cropper-disabled .cropper-point{cursor:not-allowed}
    `);
  }

  // ── Toast ────────────────────────────────────────
  function initToast() {
    if (document.getElementById('sp-toast')) return;
    const el = document.createElement('div');
    el.id = 'sp-toast';
    document.body.appendChild(el);
  }

  function toast(msg, type = 'info', ms = 3500) {
    initToast();
    const item = document.createElement('div');
    item.className = `sp-toast-item ${type}`;
    item.textContent = msg;
    document.getElementById('sp-toast').appendChild(item);
    setTimeout(() => item.remove(), ms);
  }

  // ── 日期工具 ─────────────────────────────────────
  const parseDate = s => new Date(s.replace(/\//g, '-'));

  function taskStatus(start, end) {
    const now = new Date();
    if (now < parseDate(start)) return 'pending';
    if (now >= parseDate(end))  return 'ended';
    return 'active';
  }

  function daysLeft(end) {
    return Math.ceil((parseDate(end) - new Date()) / 86400000);
  }

  function statusBadge(status, end) {
    if (status === 'active') {
      const d = daysLeft(end);
      const dot = d <= 2 ? '#c92a2a' : d <= 5 ? '#e67700' : '#2f9e44';
      return `<span class="sp-badge sp-badge-active">
        <span style="width:6px;height:6px;border-radius:50%;background:${dot};display:inline-block;flex-shrink:0;"></span>
        进行中 · 剩 ${d} 天
      </span>`;
    }
    if (status === 'pending') return `<span class="sp-badge sp-badge-pending">未开始</span>`;
    return `<span class="sp-badge sp-badge-ended">已结束</span>`;
  }

  // ── 已截止横幅 ───────────────────────────────────
  function buildExpiredBanner(root) {
    const endStr = sessionStorage.getItem('sp_task_end') || '';
    if (!endStr || new Date() < new Date(endStr.replace(/\//g, '-'))) return false;

    // 强制解锁模式：sessionStorage 标记时跳过禁用，只显示提示
    const unlocked = sessionStorage.getItem('sp_force_unlock') === '1';

    const d = document.createElement('div');
    if (unlocked) {
      d.style.cssText = 'background:#ebfbee;border:1px solid #2f9e44;border-radius:8px;padding:12px 16px;margin-bottom:18px;display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#2f9e44;line-height:1.6;';
      d.innerHTML = `
        <span style="font-size:18px;flex-shrink:0;margin-top:1px;">🔓</span>
        <div>
          <strong>已截止（${endStr}）· 强制提交已解锁</strong><br>
          服务器仍接受提交，但结果不作保证。
          <span id="sp-relock" style="margin-left:8px;cursor:pointer;text-decoration:underline;font-size:12px;">重新锁定</span>
        </div>
      `;
    } else {
      d.style.cssText = 'background:#fff9db;border:1px solid #f59f00;border-radius:8px;padding:12px 16px;margin-bottom:18px;display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#664d03;line-height:1.6;';
      d.innerHTML = `
        <span style="font-size:18px;flex-shrink:0;margin-top:1px;">⚠️</span>
        <div>
          <strong>此作业已截止（${endStr}）</strong><br>
          提交功能已禁用，你仍可查看题目内容及已提交的记录。
          <span id="sp-unlock" style="margin-left:8px;cursor:pointer;text-decoration:underline;font-size:12px;">强制解锁提交</span>
        </div>
      `;
    }
    root.insertBefore(d, root.firstChild);

    // 解锁/重新锁定按钮
    setTimeout(() => {
      document.getElementById('sp-unlock')?.addEventListener('click', () => {
        sessionStorage.setItem('sp_force_unlock', '1');
        location.reload();
      });
      document.getElementById('sp-relock')?.addEventListener('click', () => {
        sessionStorage.removeItem('sp_force_unlock');
        location.reload();
      });
    }, 0);

    // 返回 false 表示不禁用提交（解锁模式），true 表示禁用
    return !unlocked;
  }

  // ── 登录页 ───────────────────────────────────────
  function enhanceLogin() {
    const toastEl = document.createElement('div');
    toastEl.id = 'sp-toast';
    toastEl.style.cssText = 'position:fixed;bottom:22px;right:22px;z-index:999999;display:flex;flex-direction:column;gap:8px;pointer-events:none;font-family:PingFang SC,Microsoft YaHei,sans-serif;';
    document.body.appendChild(toastEl);
    const item = document.createElement('div');
    item.style.cssText = 'padding:10px 15px;border-radius:7px;font-size:13px;background:#eef2ff;color:#3b5bdb;border:1px solid #bac8ff;box-shadow:0 2px 10px rgba(0,0,0,.1);pointer-events:none;max-width:260px;';
    item.textContent = '✓ sspuhw-studentweb-plus 已启动，请登录';
    toastEl.appendChild(item);
    setTimeout(() => item.remove(), 6000);
  }

  // ── TaskList ─────────────────────────────────────
  function enhanceTaskList() {
    const origForm = document.getElementById('form1');
    if (!origForm) return;

    injectGlobalStyles();
    initToast();
    $$('body > form > div:not(.aspNetHidden)').forEach(d => d.style.display = 'none');

    const username = (document.getElementById('Label1')?.textContent || '').replace('欢迎：', '').trim();
    const selectEl = document.getElementById('DropDownList1');
    const courses  = selectEl ? Array.from(selectEl.options).map(o => ({ value: o.value, text: o.text })) : [];

    const tasks = $$('#GridView1 tbody tr').slice(1).map(tr => {
      const cells = $$('td', tr);
      if (cells.length < 4) return null;
      const link = $('a', cells[0]);
      return {
        id:       link?.textContent.trim() ?? '',
        postback: link?.getAttribute('href') ?? '',
        name:     cells[1].textContent.trim(),
        start:    cells[2].textContent.trim(),
        end:      cells[3].textContent.trim(),
      };
    }).filter(Boolean);

    const types = ['选择题', '判断题', '简答题', '分析题'];

    const root = document.createElement('div');
    root.id = 'sp-root';
    root.innerHTML = `
      <div id="sp-topbar">
        <div>
          <div style="font-size:11px;color:var(--text-dim);margin-bottom:3px;">操作系统 · 作业提交</div>
          <h2>作业列表</h2>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="sp-user">${username}</span>
          <button class="sp-btn sp-btn-ghost" id="sp-pwd-btn">修改密码</button>
        </div>
      </div>
    `;

    if (courses.length > 0) {
      const sel = document.createElement('select');
      sel.className = 'sp-select';
      courses.forEach(c => {
        const o = document.createElement('option');
        o.value = c.value; o.text = c.text;
        if (c.value === selectEl?.value) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => {
        selectEl.value = sel.value;
        origForm.style.display = '';
        origForm.querySelector('#__EVENTTARGET').value = 'DropDownList1';
        origForm.submit();
      });
      root.appendChild(sel);
    }

    if (tasks.length > 0) {
      const label = document.createElement('div');
      label.className = 'sp-section-label';
      label.textContent = '作业';
      root.appendChild(label);
      tasks.forEach((task, idx) => {
        const status = taskStatus(task.start, task.end);
        const card = document.createElement('div');
        card.className = 'sp-task-card';
        card.innerHTML = `
          <div class="sp-task-header">
            <div>
              <div class="sp-task-id"># ${task.id}</div>
              <div class="sp-task-name">${task.name}</div>
            </div>
            ${statusBadge(status, task.end)}
          </div>
          <div class="sp-task-meta">
            <span>开始 ${task.start}</span>
            <span>截止 ${task.end}</span>
          </div>
          <div class="sp-type-group">
            ${types.map((t, i) => `<button class="sp-type-btn" data-idx="${idx}" data-type="${i}">${t}</button>`).join('')}
          </div>
        `;
        root.appendChild(card);
      });
    } else {
      const empty = document.createElement('div');
      empty.className = 'sp-card';
      empty.style.cssText = 'text-align:center;padding:40px;color:var(--text-dim);';
      empty.textContent = '暂无作业';
      root.appendChild(empty);
    }

    document.body.appendChild(root);

    root.querySelector('#sp-pwd-btn')?.addEventListener('click', () => {
      origForm.style.display = '';
      document.getElementById('Button1')?.click();
    });

    root.addEventListener('click', e => {
      const btn = e.target.closest('.sp-type-btn');
      if (!btn) return;
      const task = tasks[parseInt(btn.dataset.idx)];
      if (!task) return;
      const radio = origForm.querySelector(`input[name="RadioButtonList1"][value="${btn.dataset.type}"]`);
      if (radio) radio.checked = true;
      const m = task.postback.match(/__doPostBack\('([^']+)','([^']*)'\)/);
      if (m) {
        sessionStorage.setItem('sp_task_end', task.end);
        origForm.style.display = '';
        origForm.querySelector('#__EVENTTARGET').value   = m[1];
        origForm.querySelector('#__EVENTARGUMENT').value = m[2];
        origForm.submit();
      }
    });
  }

  // ── 裁切 Modal ───────────────────────────────────
  let _cropper = null;
  let _cropResolve = null;

  function buildCropModal() {
    if (document.getElementById('sp-crop-modal')) return;
    const modal = document.createElement('div');
    modal.id = 'sp-crop-modal';
    modal.className = 'sp-hidden';
    modal.innerHTML = `
      <div id="sp-crop-box">
        <h3>裁切 &amp; 压缩图片</h3>
        <div id="sp-crop-img-wrap"><img id="sp-crop-img" src="" alt=""></div>
        <div id="sp-crop-preview-row"><p>裁切预览</p><div id="sp-crop-preview"></div></div>
        <div id="sp-crop-footer">
          <span id="sp-crop-info">—</span>
          <button class="sp-btn sp-btn-ghost" id="sp-crop-cancel">取消</button>
          <button class="sp-btn sp-btn-primary" id="sp-crop-ok">裁切并使用</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if (e.target === modal) _closeCrop(null); });
    document.getElementById('sp-crop-cancel').addEventListener('click', () => _closeCrop(null));
    document.getElementById('sp-crop-ok').addEventListener('click', async () => {
      if (!_cropper) return;
      const okBtn = document.getElementById('sp-crop-ok');
      okBtn.textContent = '压缩中…'; okBtn.disabled = true;
      try {
        _closeCrop(await _compress(_cropper));
      } catch (err) {
        toast('压缩失败：' + err.message, 'error');
        okBtn.textContent = '裁切并使用'; okBtn.disabled = false;
      }
    });
  }

  async function _compress(cropper) {
    const canvas = cropper.getCroppedCanvas({ maxWidth: 2048, maxHeight: 2048 });
    let q = 0.92, blob;
    do {
      blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', q));
      q -= 0.06;
    } while (blob && blob.size > 300 * 1024 && q > 0.1);
    return blob;
  }

  function openCropModal(file) {
    return new Promise(resolve => {
      _cropResolve = resolve;
      document.getElementById('sp-crop-modal').classList.remove('sp-hidden');
      const img = document.getElementById('sp-crop-img');
      const reader = new FileReader();
      reader.onload = ev => {
        img.src = ev.target.result;
        if (_cropper) { _cropper.destroy(); _cropper = null; }
        img.onload = () => {
          _cropper = new Cropper(img, {
            viewMode: 1, autoCropArea: 1, responsive: true,
            preview: '#sp-crop-preview',
            crop(ev) {
              const info = document.getElementById('sp-crop-info');
              if (info) info.textContent = `${Math.round(ev.detail.width)} × ${Math.round(ev.detail.height)} px`;
            }
          });
        };
      };
      reader.readAsDataURL(file);
    });
  }

  function _closeCrop(blob) {
    document.getElementById('sp-crop-modal').classList.add('sp-hidden');
    const okBtn = document.getElementById('sp-crop-ok');
    if (okBtn) { okBtn.textContent = '裁切并使用'; okBtn.disabled = false; }
    if (_cropper) { _cropper.destroy(); _cropper = null; }
    if (_cropResolve) { _cropResolve(blob); _cropResolve = null; }
  }

  // ── 简答题 / 分析题 ──────────────────────────────
  function enhanceUploadPage() {
    const origForm = document.getElementById('form1');
    if (!origForm) return;

    injectGlobalStyles();
    initToast();
    buildCropModal();

    const viewDiv = document.getElementById('viewDiv');
    if (viewDiv) viewDiv.style.display = 'none';
    $$('body > form > div:not(.aspNetHidden)').forEach(d => d.style.display = 'none');
    origForm.style.display = 'none';

    const taskId     = document.getElementById('Label1')?.textContent?.trim() || '';
    const fileInputs = $$('input[type=file]', origForm);
    const submitBtns = $$('input[type=submit]', origForm);
    const qSpans     = viewDiv
      ? $$('span[id^="div"]', viewDiv).filter(s => /^div\d+$/.test(s.id) && parseInt(s.id.slice(3)) < 1000)
      : [];
    const pdivs = viewDiv ? $$('span[id^="pdiv"]', viewDiv) : [];

    const root = document.createElement('div');
    root.id = 'sp-root';
    root.innerHTML = `
      <div class="sp-page-subtitle"># ${taskId}</div>
      <div class="sp-page-title">${document.title}</div>
    `;
    document.body.appendChild(root);
    const _isEnded = buildExpiredBanner(root);

    qSpans.forEach((qSpan, idx) => {
      const origFile   = fileInputs[idx];
      const origSubmit = submitBtns[idx];
      const card = document.createElement('div');
      card.className = 'sp-q-card';

      const body = document.createElement('div');
      body.className = 'sp-q-body';
      body.innerHTML = qSpan.innerHTML;
      card.appendChild(body);

      // 已提交图片
      const pdiv = pdivs[idx];
      if (pdiv?.innerHTML.trim()) {
        const prevWrap = document.createElement('div');
        prevWrap.innerHTML = '<div style="font-size:12px;color:var(--text-dim);margin-bottom:6px;">已提交：</div>';
        $$('img', pdiv).forEach(img => {
          const i = document.createElement('img');
          i.src = img.src; i.className = 'sp-submitted-img';
          prevWrap.appendChild(i);
        });
        card.appendChild(prevWrap);
      }

      if (origFile && origSubmit) {
        const area = document.createElement('div');
        area.className = 'sp-upload-area';

        const row = document.createElement('div');
        row.className = 'sp-upload-row';

        const label = document.createElement('label');
        label.className = 'sp-file-pick';
        label.innerHTML = `
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="16 16 12 12 8 16"/>
            <line x1="12" y1="12" x2="12" y2="21"/>
            <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/>
          </svg>
          选择图片
          <span class="sp-pick-hint">或将图片拖拽至此</span>
          <input type="file" accept="image/*">
        `;
        const fakeInput = label.querySelector('input[type=file]');
        const fileName  = document.createElement('span');
        fileName.className = 'sp-file-name';
        fileName.textContent = '未选择';
        const thumb = document.createElement('img');
        thumb.className = 'sp-thumb';
        thumb.style.display = 'none';
        row.appendChild(label); row.appendChild(fileName); row.appendChild(thumb);

        const submitRow = document.createElement('div');
        submitRow.className = 'sp-submit-row';
        const upBtn = document.createElement('button');
        upBtn.className = 'sp-btn sp-btn-primary';
        upBtn.textContent = '提交图片';
        upBtn.disabled = true;
        if (_isEnded) { label.style.opacity = '0.45'; label.style.pointerEvents = 'none'; }
        const hint = document.createElement('span');
        hint.className = 'sp-submit-hint';
        if (_isEnded) hint.textContent = '已截止，仅供查看';
        submitRow.appendChild(upBtn); submitRow.appendChild(hint);
        area.appendChild(row); area.appendChild(submitRow);
        card.appendChild(area);

        // 拖拽支持
        area.addEventListener('dragover', e => {
          e.preventDefault();
          if (!_isEnded) area.classList.add('sp-drag-over');
        });
        area.addEventListener('dragleave', () => area.classList.remove('sp-drag-over'));
        area.addEventListener('drop', async e => {
          e.preventDefault();
          area.classList.remove('sp-drag-over');
          if (_isEnded) return;
          const file = e.dataTransfer?.files[0];
          if (!file || !file.type.startsWith('image/')) {
            toast('请拖入图片文件', 'error'); return;
          }
          await handleFile(file);
        });

        async function handleFile(file) {
          fileName.textContent = '裁切中…';
          thumb.style.display = 'none'; upBtn.disabled = true;
          const blob = await openCropModal(file);
          if (!blob) { fileName.textContent = '已取消'; return; }
          const url = URL.createObjectURL(blob);
          thumb.src = url; thumb.style.display = 'block';
          const kb = Math.round(blob.size / 1024);
          fileName.textContent = `${file.name} → ${kb} KB`;
          hint.textContent = `已压缩至 ${kb} KB`;
          upBtn.disabled = false;
          const dt = new DataTransfer();
          dt.items.add(new File([blob], file.name.replace(/\.[^.]+$/, '.jpg'), { type: 'image/jpeg' }));
          origFile.files = dt.files;
          toast(`裁切完成，${kb} KB`, 'success');
        }

        fakeInput.addEventListener('change', async () => {
          if (_isEnded) return;
          const file = fakeInput.files[0];
          if (!file) return;
          await handleFile(file);
        });

        upBtn.addEventListener('click', () => {
          if (_isEnded) { toast('作业已截止，无法提交', 'error'); return; }
          if (!origFile.files[0]) { toast('请先选择图片', 'error'); return; }
          // 终态校验：已截止且未解锁则拦截
          const _endStr = sessionStorage.getItem('sp_task_end') || '';
          const _unlocked = sessionStorage.getItem('sp_force_unlock') === '1';
          if (_endStr && !_unlocked && new Date() >= new Date(_endStr.replace(/\//g, '-'))) {
            toast('作业已截止，无法提交', 'error');
            upBtn.textContent = '提交图片'; upBtn.disabled = false;
            return;
          }
          upBtn.textContent = '提交中…'; upBtn.disabled = true;
          hint.textContent = '正在提交…';

          if (!_unlocked) {
            // 进行中：走原始提交，提交后跳转到 result 页
            origForm.style.display = '';
            requestAnimationFrame(() => origSubmit.click());
            return;
          }

          // 已截止强制解锁：用 fetch 提交，不跳转，原地显示结果
          const fd = new FormData(origForm);
          fd.set(origFile.name, origFile.files[0]);
          fd.set(origSubmit.name, origSubmit.value);
          fetch(origForm.action, { method: 'POST', body: fd })
            .then(res => res.text())
            .then(html => {
              const parser = new DOMParser();
              const doc = parser.parseFromString(html, 'text/html');
              const label = doc.getElementById('Label1')?.textContent?.trim();
              const isSuccess = label === '已保存' || /^\d+$/.test(label || '');
              if (isSuccess) {
                hint.textContent = '✓ 提交成功，刷新页面可查看';
                upBtn.textContent = '已提交';
                upBtn.disabled = true;
                toast('提交成功！刷新页面可查看已提交图片', 'success', 5000);
              } else {
                hint.textContent = label || '服务器响应异常';
                upBtn.textContent = '提交图片';
                upBtn.disabled = false;
                toast(label || '提交失败，请重试', 'error');
              }
            })
            .catch(err => {
              hint.textContent = '网络错误';
              upBtn.textContent = '提交图片';
              upBtn.disabled = false;
              toast('网络错误：' + err.message, 'error');
            });
        });
      }

      root.appendChild(card);
    });

    if (qSpans.length === 0) {
      const fb = document.createElement('div');
      fb.className = 'sp-card';
      fb.style.cssText = 'text-align:center;padding:40px;color:var(--text-dim);';
      fb.textContent = '⚠ 解析题目失败，请刷新重试';
      root.appendChild(fb);
    }
  }

  // ── 选择题 / 判断题 ──────────────────────────────
  function enhanceChoicePage() {
    const origForm = document.getElementById('form1');
    if (!origForm) return;

    injectGlobalStyles();
    initToast();

    const viewDiv = document.getElementById('viewDiv');
    // viewDiv 用 opacity:0 隐藏，radio 保持正常参与表单提交
    if (viewDiv) viewDiv.style.cssText = 'opacity:0;pointer-events:none;position:fixed;z-index:-1;top:0;left:0;width:100%;';
    $$('body > form > div:not(.aspNetHidden)').forEach(d => {
      if (d !== viewDiv) d.style.display = 'none';
    });

    // 隐藏原始 submit 按钮
    const origSubmitBtn = $('input[type=submit]', origForm);
    if (origSubmitBtn) origSubmitBtn.style.display = 'none';

    const taskId    = document.getElementById('Label1')?.textContent?.trim() || '';
    const qSpans    = viewDiv ? $$('span[id^="div"]', viewDiv).filter(s => /^div\d+$/.test(s.id) && parseInt(s.id.slice(3)) < 1000) : [];
    const ctrlSpans = viewDiv ? $$('span[id^="div"]', viewDiv).filter(s => /^div1\d{3}$/.test(s.id)) : [];

    const root = document.createElement('div');
    root.id = 'sp-root';
    root.innerHTML = `
      <div class="sp-page-subtitle"># ${taskId}</div>
      <div class="sp-page-title">${document.title}</div>
    `;
    document.body.appendChild(root);
    const _isEnded = buildExpiredBanner(root);

    // syncMap：视觉 radio → origRadio，提交时同步 checked 状态
    const syncMap = [];

    qSpans.forEach((qSpan, idx) => {
      const ctrlSpan = ctrlSpans[idx];
      const card = document.createElement('div');
      card.className = 'sp-q-card';

      const body = document.createElement('div');
      body.className = 'sp-q-body';
      body.innerHTML = qSpan.innerHTML;
      card.appendChild(body);

      if (ctrlSpan) {
        // 从 origForm 里按 name 查 radio（ctrlSpan 内的 radio 可能已游离）
        const groupName = $('input[type=radio]', ctrlSpan)?.name;
        const origRadios = groupName ? $$(`input[name="${groupName}"]`, origForm) : [];
        const origLabels = $$('label', ctrlSpan);

        // 已作答标记
        const answered = origRadios.find(r => r.checked);
        if (answered) {
          const badge = document.createElement('div');
          badge.className = 'sp-answered-badge';
          badge.textContent = `✓ 已作答：${answered.value}`;
          card.appendChild(badge);
        }

        const optGroup = document.createElement('div');
        optGroup.className = 'sp-radio-group';

        origRadios.forEach((origRadio, rIdx) => {
          const labelText = origLabels[rIdx]?.textContent?.trim() || origRadio.value;

          const visualRadio = document.createElement('input');
          visualRadio.type  = 'radio';
          visualRadio.name  = '__sp_visual_' + origRadio.name;
          visualRadio.value = origRadio.value;
          visualRadio.style.accentColor = 'var(--accent)';
          if (origRadio.checked) visualRadio.checked = true;
          syncMap.push({ visualRadio, origRadio });

          const lbl = document.createElement('label');
          lbl.className = 'sp-radio-opt';
          if (origRadio.checked) lbl.classList.add('sp-selected');

          visualRadio.addEventListener('change', () => {
            optGroup.querySelectorAll('.sp-radio-opt').forEach(l => l.classList.remove('sp-selected'));
            if (visualRadio.checked) lbl.classList.add('sp-selected');
          });

          lbl.appendChild(visualRadio);
          lbl.appendChild(document.createTextNode(' ' + labelText));
          optGroup.appendChild(lbl);
        });

        card.appendChild(optGroup);
      }

      root.appendChild(card);
    });

    if (qSpans.length > 0) {
      const row = document.createElement('div');
      row.className = 'sp-submit-row';
      const submitBtn = document.createElement('button');
      submitBtn.className = 'sp-btn sp-btn-primary';
      submitBtn.textContent = '提交答案';
      const hint = document.createElement('span');
      hint.className = 'sp-submit-hint';
      hint.textContent = `共 ${qSpans.length} 题`;
      row.appendChild(submitBtn); row.appendChild(hint);
      root.appendChild(row);

      if (_isEnded) {
        submitBtn.disabled = true;
        hint.textContent = '已截止，仅供查看';
      }

      submitBtn.addEventListener('click', () => {
        if (_isEnded) return;
        // 同步视觉选中状态回 origRadio
        syncMap.forEach(({ visualRadio, origRadio }) => {
          if (visualRadio.checked) origRadio.checked = true;
        });
        submitBtn.textContent = '提交中…'; submitBtn.disabled = true;

        const forceUnlock = sessionStorage.getItem('sp_force_unlock') === '1';
        if (!forceUnlock) {
          // 进行中：走原始跳转流程，提交后跳转到 result 页
          if (origSubmitBtn) {
            origSubmitBtn.style.display = '';
            origSubmitBtn.click();
          } else origForm.submit();
          return;
        }

        // 已截止强制解锁：用 fetch 提交，不跳转
        const fd = new FormData(origForm);
        if (origSubmitBtn) fd.set(origSubmitBtn.name, origSubmitBtn.value);
        fetch(origForm.action, { method: 'POST', body: fd })
          .then(res => res.text())
          .then(html => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const label = doc.getElementById('Label1')?.textContent?.trim();
            const isSuccess = label === '已保存' || /^\d+$/.test(label || '');
            if (isSuccess) {
              submitBtn.textContent = '已提交';
              hint.textContent = '✓ 提交成功，刷新页面可查看';
              toast('提交成功！刷新页面可查看结果', 'success', 5000);
            } else {
              submitBtn.textContent = '提交答案';
              submitBtn.disabled = false;
              hint.textContent = label || '服务器响应异常';
              toast(label || '提交失败，请重试', 'error');
            }
          })
          .catch(err => {
            submitBtn.textContent = '提交答案';
            submitBtn.disabled = false;
            toast('网络错误：' + err.message, 'error');
          });
      });
    }
  }

  // ── 结果页 ───────────────────────────────────────
  function enhanceResultPage() {
    injectGlobalStyles();
    $$('body > form > div:not(.aspNetHidden)').forEach(d => d.style.display = 'none');
    const origBtn = document.getElementById('Button1');
    if (origBtn) origBtn.style.display = 'none';

    const isSaved = document.getElementById('Label1')?.textContent?.trim() === '已保存';

    const root = document.createElement('div');
    root.id = 'sp-root';
    root.style.cssText = 'display:flex;align-items:center;justify-content:center;min-height:60vh;';

    const card = document.createElement('div');
    card.className = 'sp-card';
    card.style.cssText = 'text-align:center;padding:40px 48px;max-width:360px;';
    card.innerHTML = `
      <div style="font-size:40px;margin-bottom:16px;">${isSaved ? '✅' : 'ℹ️'}</div>
      <div style="font-size:18px;font-weight:700;margin-bottom:8px;">${isSaved ? '提交成功' : '已处理'}</div>
      <div style="font-size:13px;color:var(--text-dim);margin-bottom:24px;">${isSaved ? '答案已保存，可以关闭此页面' : ''}</div>
      <button class="sp-btn sp-btn-primary" id="sp-close-btn" style="width:100%;justify-content:center;padding:10px;">关闭页面</button>
    `;
    root.appendChild(card);
    document.body.appendChild(root);

    document.getElementById('sp-close-btn').addEventListener('click', () => {
      window.close();
      setTimeout(() => { if (origBtn) origBtn.click(); }, 300);
    });
  }

  // ── 入口 ─────────────────────────────────────────
  function main() {
    const page = getPage();
    console.log('[sspuhw-plus] page:', page);
    switch (page) {
      case 'login':              enhanceLogin();      break;
      case 'tasklist':           enhanceTaskList();   break;
      case 'short':
      case 'analysis':           enhanceUploadPage(); break;
      case 'choice':
      case 'judge':              enhanceChoicePage(); break;
      case 'result':             enhanceResultPage(); break;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', main);
  } else {
    main();
  }

})();