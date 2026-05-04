# sspuhw-studentweb-plus

一个 Tampermonkey 油猴脚本，为上海第二工业大学操作系统课程作业提交系统提供 UI 美化、作业状态管理与图片裁切压缩功能。

## 快速开始

<!-- TODO -->

## 项目结构

<!-- TODO -->

---

# 项目上下文文档

## 项目概述

**项目名**：sspuhw-studentweb-plus  
**脚本文件**：`sspuhw-studentweb-plus.user.js`  
**类型**：Tampermonkey 油猴用户脚本  
**目标网站**：`https://studentweb.sspu.edu.cn/*`（上海第二工业大学操作系统课程作业提交系统）

### 背景

学校信息办部署的作业提交小工具，由老师制作，界面完全无 CSS 样式（裸 HTML table 布局，青色背景，红色大字）。原始功能：学生登录后选择题型，进入题目页提交答案或上传图片。

本脚本在不破坏原始表单提交逻辑的前提下，完整重写页面 UI，并集成图片裁切/压缩功能。

---

## 原始页面结构（已探明）

### 登录页 `/`
- 单个 form `#form1`，POST 到 `./`
- `#TextBox1`：用户名（学号）
- `#TextBox2`：密码
- `#Button1`：登录按钮
- ASP.NET WebForms，含 `__VIEWSTATE` / `__EVENTVALIDATION` 等隐藏字段

### 作业列表页 `/TaskList`
- `#Label1`：显示「欢迎：学号」
- `#DropDownList1`：课程选择下拉（目前只有一个课程：2025-2026春季OS网络A2）
- `#RadioButtonList1`：题型选择（value 0~3）
- `#GridView1`：作业列表表格，每行含作业编号链接（触发 `__doPostBack`）、名称、开始日期、结束日期

**题型 radio 对应关系**：

| value | 题型 | 跳转 URL |
|-------|------|----------|
| 0 | 选择题 | `/detail` |
| 1 | 判断题 | `/detail2` |
| 2 | 简答题 | `/detail3` |
| 3 | 分析题 | `/detail4` |

**作业数据示例**（截至开发时）：

| 编号 | 名称 | 开始 | 截止 |
|------|------|------|------|
| 5161 | 20-21绪论1536请重命名 | 2026/3/23 0:00:00 | 2026/4/7 0:00:00 |
| 5162 | 20-21进程管理1536请重命名 | 2026/3/23 0:00:00 | 2026/4/7 0:00:00 |
| 5165 | 20-21处理机调度1536请重命名 | 2026/4/12 0:00:00 | 2026/4/21 0:00:00 |
| 8239 | 20-21存储管理1536请重命名 | 2026/4/23 0:00:00 | 2026/5/11 0:00:00 |

### 选择题页 `/detail`（判断题 `/detail2` 同结构）

- `#viewDiv`：题目容器
- `span#div0`, `span#div1`, ...：题目文字内容（含选项文字 A/B/C/D，含图片）
- `span#div1000`, `span#div1001`, ...：radio 控件（与题目一一对应，id 为 div1000+ 的）
- radio name 格式：`rbl0`, `rbl1`, ...，value 为 `A`/`B`/`C`/`D`（或判断题的 `对`/`错`）
- form 整体 POST 提交

**关键规律**：题目 span id 数字 < 1000 为题目内容，≥ 1000 为控件（filter 时用 `parseInt(s.id.slice(3)) < 1000` 区分）

### 简答题页 `/detail3`（分析题 `/detail4` 同结构）

- `enctype="multipart/form-data"`
- `#viewDiv` 内：
  - `span#div0`, `span#div1`, ...：题目文字
  - `span#pdiv0`, `span#pdiv1`, ...：已提交图片展示区（可能为空）
- form 内（非 viewDiv）：
  - `input[type=file][name="0"]`, `input[type=file][name="1"]`, ...：文件上传
  - `input[type=submit][name="rbl0"]`, ...：每题独立的「上传图片」按钮
- **每道题单独提交**，点对应 submit 按钮只提交该题

---

## 脚本架构

### 入口逻辑

```
main()
  ├── getPage() → 根据 pathname 判断当前页
  ├── login    → enhanceLogin()
  ├── tasklist → enhanceTaskList()
  ├── short / analysis → enhanceUploadPage()
  └── choice / judge   → enhanceChoicePage()
```

### 各模块说明

#### `enhanceLogin()`
- **不注入任何 CSS，不动原始 DOM**
- 只在右下角插入一个蓝色 toast「sspuhw-studentweb-plus 已启动，请登录」，6 秒后消失
- 原因：登录页表单有 ASP.NET 验证机制，注入会破坏提交

#### `enhanceTaskList()`
- 隐藏原始 form 内所有可见 div（保留 form 本身供 postback 用）
- 新建 `#sp-root` 容器，重写整个 UI：
  - 顶部显示欢迎用户名 + 修改密码按钮
  - 课程下拉选择（变更时触发 ASP.NET postback）
  - 每个作业显示为卡片，包含：状态 badge（进行中/未开始/已结束）、倒计时（≤2天红色，≤5天黄色）、四个题型按钮
- 点题型按钮时：
  1. 把截止日期和作业名存入 `sessionStorage`（供 detail 页横幅用）
  2. 设置对应 radio checked
  3. 直接操作 `#__EVENTTARGET` + `#__EVENTARGUMENT` 后 `form.submit()`（不用 `window.__doPostBack`，因为油猴沙箱隔离）

#### `enhanceUploadPage()`（简答题/分析题）
- 隐藏 viewDiv 和原始 form
- 解析题目 span（id 数字 < 1000）和已提交图片 span（pdiv）
- 为每道题建卡片：题目内容 + 已提交图片预览 + 新上传区
- 上传流程：选文件 → 弹裁切 Modal → 裁切压缩到 300KB 以内 → 替换 origForm 的 file input（DataTransfer API）→ 点原始 submit
- 读取 `sessionStorage` 中的截止时间，若已截止则在页顶显示黄色横幅并禁用所有上传交互

#### `enhanceChoicePage()`（选择题/判断题）
- 隐藏原始内容
- 从 `span#div0...` 取题目文字，从 `span#div1000...` 取原始 radio（直接 appendChild 移入新样式 label，天然保持 name/value，提交时无需额外同步）
- 底部「提交答案」按钮触发 `origForm.submit()`
- 同样读取截止时间，已截止时显示横幅并禁用提交

#### 裁切 Modal（`buildCropModal` / `openCropModal`）
- Cropper.js v1.6.2 **完整内联**到脚本（不依赖 CDN，学校网络可能拦截）
- 用 `var _CropperClass` 捕获，规避油猴沙箱 window 隔离问题
- 压缩逻辑：循环降低 quality（0.92 起，每次 -0.06）直到文件 < 300KB
- 通过 `DataTransfer` API 把裁切后的 File 对象塞回原始 `input[type=file]`

---

## 已知问题与注意事项

### 已修复
- `window.__doPostBack is not a function`：油猴沙箱隔离，改为直接操作 form hidden fields
- `Cropper is not defined`：CDN 被拦截，改为内联；`globalThis` 挂载后用 `_win.Cropper` 捕获
- 题目双重显示：`/^div\d+$/` 正则匹配到了 `div1000`，加 `< 1000` 过滤
- 上传区双重显示：同上原因，简答题控件 span 被误当题目内容
- `fileLabel is not defined`：变量名写错，应为 `label`

### 潜在注意点
- **sessionStorage 传参**：截止日期通过 sessionStorage 从 TaskList 传到 detail 页，直接 URL 进入 detail 页不会显示横幅（无法判断状态）
- **每题独立提交**：简答题不是整体提交，每道题的 submit 只提交那一题，脚本里每题有独立的上传按钮
- **ASP.NET ViewState**：原始 form 必须保留在 DOM 里（只 display:none），不能移除，否则提交会失败
- **判断题结构**：未实际抓包验证，假设与选择题结构相同（同为 `/detail2`，radio 选项可能是「对/错」而非 A/B/C/D）

---

## 样式系统

白色简洁主题，CSS 变量：

```css
--bg: #f5f6fa          /* 页面背景 */
--bg-white: #ffffff    /* 卡片背景 */
--border: #e2e5ec      /* 边框 */
--text: #1a1d2e        /* 主文字 */
--text-dim: #8a8fa8    /* 次要文字 */
--accent: #3b5bdb      /* 主色调（蓝） */
--green: #2f9e44       /* 进行中 */
--yellow: #e67700      /* 未开始 / 即将截止 */
--red: #c92a2a         /* 已截止 / 紧急 */
```

登录页不注入任何样式。

---

## 依赖

- **Cropper.js v1.6.2**：完整内联，来源 `npm cropperjs@1.6.2`
- 无其他外部依赖

## Tampermonkey 权限

```
@grant GM_addStyle
@grant GM_setValue
@grant GM_getValue
```

（`GM_setValue`/`GM_getValue` 目前未实际使用，预留给未来的学号自动填充等功能）
