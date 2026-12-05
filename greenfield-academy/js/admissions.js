/* Client-side validation for every demo form (admissions, contact, newsletter). Not a security control. */
const rules={
 email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||'Enter a valid email, for example name@example.com.',
 tel:v=>/^(\+254|0)[17]\d{8}$/.test(v.replace(/[\s-]/g,''))||'Enter a Kenyan number like 0712 345 678 or +254 712 345 678.'};
$$('form.demo').forEach(f=>{
 const check=el=>{const v=el.value.trim(),m=el.closest('.f').querySelector('.err');let r=true;
  if(el.required&&!v)r='This field is required.';else if(v&&rules[el.type])r=rules[el.type](v);
  el.setAttribute('aria-invalid',r!==true);el.setAttribute('aria-describedby',m.id);m.textContent=r===true?'':'⚠ '+r;return r===true};
 f.addEventListener('focusout',e=>e.target.matches('input,select,textarea')&&check(e.target));
 f.onsubmit=e=>{e.preventDefault();
  const bad=[...f.elements].filter(el=>el.name&&!check(el));if(bad.length){bad[0].focus();return}
  f.querySelector('.fields').hidden=true;const d=f.querySelector('.done');d.hidden=false;d.focus();
 };
});
