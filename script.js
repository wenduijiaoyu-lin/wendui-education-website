// 移动端菜单
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); }
});

// 当前栏目高亮
const links = [...nav.querySelectorAll('a')];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });

// 案例筛选
const filters = document.querySelectorAll('.filters button');
const cases = document.querySelectorAll('#case-grid figure');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.toggle('on', b === btn));
  const f = btn.dataset.f;
  cases.forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.c !== f));
}));

// 发展历程左右滚动
const tl = document.getElementById('timeline');
document.querySelectorAll('.scroll-btns button').forEach(b =>
  b.addEventListener('click', () => tl.scrollBy({ left: b.dataset.dir * 492, behavior: 'smooth' })));

// 专家智库
const experts = [
  ['资中筠','著名学者'],['陈丹青','著名学者'],['秦晖','著名学者'],['张鸣','著名学者'],['吴思','著名学者'],['余世存','著名学者'],
  ['六神磊磊','网红作家'],['李淼','著名物理学家'],['钱志龙','著名学者'],['张守礼','著名学者'],['杨庆','著名心理学家'],['夏中义','著名教授'],
  ['刘艺','著名建筑设计师'],['赵楚','著名军事评论家'],['袁腾飞','著名历史学者'],['杨小薇','华东师大教授'],['唐浩','华南师大教授'],['罗三最','麓湖生态城总设计师'],
  ['龚学萍','著名心理学专家'],['黄晓丹','江南大学副教授'],['徐百柯','中国青年报主编'],['伏彩瑞','沪江网创始人'],['傅国涌','著名历史学者'],['樊建川','著名博物馆馆长'],
  ['魏勇','著名历史特级教师'],['窦桂梅','清华附小校长'],['杨东平','国务院教育督学'],['李政涛','华东师大教授'],['刘铁芳','湖南师大教授'],['卡尔尔文','北京十一学校'],
  ['王德生','南洋理工大学教授'],['梁晓燕','著名公益学者'],['唐映红','心理学教授'],['顾远','AHH社会创新学院院长'],['唐峰卢','著名文化学者'],['王荣生','上海师大教授'],
  ['闫学','著名教育学者'],['姚敏','教育专家'],['李镇西','著名教育学者'],['张文质','著名教育学者'],['薛野','西西弗书店创始人'],['赵群筠','著名教育学者'],
  ['陈长河','著名教育学者'],['郭兆凡','著名教育学者'],['刘晓伟','先锋教育创始人'],['詹大年','丑小鸭中学校长'],['陈刚','天府七中校长'],['汪帅','著名艺术评论家'],
  ['陈耀','著名科学特级教师'],['蓝继红','著名特级教师'],['武凤霞','著名特级教师'],['范棱瑱','著名特级教师'],['王胜','著名教育学者'],['李蓓','成都实小校长']
];
const list = document.getElementById('experts-list');
list.innerHTML = experts.map(([n, r], i) => `<li${i >= 18 ? ' class="extra"' : ''}><b>${n}</b><span>${r}</span></li>`).join('');
const toggle = document.getElementById('expert-toggle');
toggle.addEventListener('click', () => {
  const open = list.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? '收起 ↑' : `查看全部 ${experts.length} 位 →`;
});
toggle.textContent = `查看全部 ${experts.length} 位 →`;
