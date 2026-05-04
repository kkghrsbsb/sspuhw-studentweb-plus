// 登录页结构探测

(function () {
  const info = {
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
        placeholder: el.placeholder,
        value: el.tagName === 'INPUT' && el.type !== 'password' ? el.value : '[hidden]',
        accept: el.accept || undefined
      }))
    })),
    bodyHTML: document.body.innerHTML
  };
  console.log(JSON.stringify(info, null, 2));
})();
