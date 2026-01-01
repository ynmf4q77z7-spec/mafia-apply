document.getElementById('applyForm')?.addEventListener('submit',e=>{
e.preventDefault();
const data=Array.from(e.target.elements).filter(el=>el.value).map(el=>el.value);
const list=JSON.parse(localStorage.getItem('applications')||'[]');
list.push(data);
localStorage.setItem('applications',JSON.stringify(list));
alert('지원서 제출 완료');
e.target.reset();
});