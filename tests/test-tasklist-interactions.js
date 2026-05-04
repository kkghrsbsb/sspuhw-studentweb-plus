// 题型 radio 和作业链接 postback 探测

// 1. 当前四个 radio 的 label 文字和 value
Array.from(document.querySelectorAll('#RadioButtonList1 input')).forEach(r => {
  console.log(`value: ${r.value}, label: ${r.nextElementSibling?.textContent}`);
});

// 2. GridView 里所有作业链接的 postback 目标
Array.from(document.querySelectorAll('#GridView1 a')).forEach(a => {
  console.log(`text: ${a.textContent}, href: ${a.href}`);
});

// 3. 确认 __doPostBack 函数是否存在（沙箱隔离排查用）
console.log('__doPostBack type:', typeof window.__doPostBack);
console.log('__EVENTTARGET element:', document.getElementById('__EVENTTARGET'));
