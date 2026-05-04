// 作业列表页结构探测

(function() {
  const info = {
    title: document.title,
    url: location.href,
    forms: Array.from(document.forms).map(f => ({
      id: f.id,
      action: f.action,
      method: f.method,
      inputs: Array.from(f.elements).map(el => ({
        tag: el.tagName,
        type: el.type,
        name: el.name,
        id: el.id,
        placeholder: el.placeholder,
        value: el.tagName === 'INPUT' && !['password','file','hidden'].includes(el.type) ? el.value : '[skip]',
        accept: el.accept || undefined,
        options: el.tagName === 'SELECT' ? Array.from(el.options).map(o => ({value: o.value, text: o.text})) : undefined
      }))
    })),
    bodyHTML: document.body.innerHTML
  };
  console.log(JSON.stringify(info, null, 2));
})();
