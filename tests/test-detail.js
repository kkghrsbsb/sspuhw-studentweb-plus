// 题目提交页通用结构探测（detail / detail2 / detail3 / detail4 均可用）

(function() {
  const info = {
    url: location.href,
    title: document.title,
    forms: Array.from(document.forms).map(f => ({
      id: f.id,
      action: f.action,
      method: f.method,
      inputs: Array.from(f.elements).map(el => ({
        tag: el.tagName,
        type: el.type,
        name: el.name,
        id: el.id,
        accept: el.accept || undefined,
        options: el.tagName === 'SELECT'
          ? Array.from(el.options).map(o => ({value: o.value, text: o.text}))
          : undefined
      }))
    })),
    bodyHTML: document.body.innerHTML
  };
  console.log(JSON.stringify(info, null, 2));
})();

// 选择题专项：确认 span 结构和 div1000 边界
const div0 = document.getElementById('div0');
if (div0) console.log('div0 innerHTML 前200字符:', div0.innerHTML.substring(0, 200));

const div1000 = document.getElementById('div1000');
if (div1000) console.log('div1000 innerHTML:', div1000.innerHTML);

// 列出所有带 id 的 span，确认题目/控件 span 的完整分布
const spans = document.querySelectorAll('span[id]');
spans.forEach(s => console.log(
  'span id:', s.id,
  '| 前50字:', s.textContent.substring(0, 50)
));
