(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const root=$('#app'), pop=$('#popup');
  const source=window.DE, {math,draw}=window.HINH;
  const storeKey='hinh-hoc-k1-2026-v1';
  const letters='ABCD';
  const meta=[
    ['',''],
    ['Điểm và mặt phẳng','7–12','midAC'],
    ['Vị trí tương đối','7–12','diagonals'],
    ['Xác định mặt phẳng','9–12','tetra'],
    ['Giao tuyến và đường thẳng','7–12','trapezoid'],
    ['Trọng tâm và trung điểm','7–12','midAC'],
    ['Hình hộp và tứ diện','7–12','box'],
    ['Đường trung bình','9–12','section'],
    ['Quan hệ song song','1, 2, 3, 6, 8, 12','mismatch']
  ];
  const icons={
    moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
    next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
    map:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    flag:'<path d="M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
    zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    done:'<path d="m4 12 5 5L20 6"/>',
    restart:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>'
  };
  const icon=name=>'<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none" aria-hidden="true">'+icons[name]+'</svg>';
  const btn=(act,label,cls='',attrs='')=>'<button type="button" data-act="'+act+'" class="'+cls+'" '+attrs+'>'+label+'</button>';
  const blank=()=>({items:{},pos:{},sent:{}});
  let db={dark:false,exam:false,practice:blank(),test:blank()}, disk=true;
  const session=()=>db.exam?db.test:db.practice;
  function save(){
    try { window.localStorage.setItem(storeKey,JSON.stringify(db)); disk=true; }
    catch {disk=false;}
  }
  try {
    const data=JSON.parse(window.localStorage.getItem(storeKey));
    if(data && data.practice?.items && data.test?.items) {
      db.dark=!!data.dark; db.exam=!!data.exam;
      for(const mode of ['practice','test']){
        const src=data[mode], dest=db[mode];
        for(const q of source) {
          const v=src.items[q.id];
          if(v && typeof v.value==='string' && (q.tf?/^[ĐS-]{4}$/:/^[A-D]?$/).test(v.value))
            dest.items[q.id]={value:v.value,lock:!!v.lock,flag:!!v.flag};
        }
        for(let i=0;i<=8;i++) {
          if(Number.isInteger(src.pos?.[i]))dest.pos[i]=src.pos[i];
          if(src.sent?.[i]===true)dest.sent[i]=true;
        }
      }
    }
  } catch {disk=false;}
  save();
  let de=0, list=[], at=0, page='home', showResult=false, timer;
  const group=n=>source.filter(q=>!n||q.de===n);
  const item=q=>session().items[q.id]??={value:q.tf?'----':'',flag:false,lock:false};
  const complete=q=>q.tf?!item(q).value.includes('-'):!!item(q).value;
  const accepted=(q,val)=>val===q.key || (q.also && val===q.also);
  const correct=q=>!!accepted(q,item(q).value);
  const checked=q=>!!item(q).lock;
  const count=qs=>qs.filter(complete).length;
  const where=q=>'Đề '+q.de+' · '+(q.tf?'Phần 2 · ':'')+'Câu '+q.no;
  const name=()=>de?'Đề '+de:'Tổng hợp';
  const theme=()=>btn('theme',icon(db.dark?'sun':'moon')+'<span>'+(db.dark?'Sáng':'Tối')+'</span>','theme','aria-label="Chuyển giao diện '+(db.dark?'sáng':'tối')+'"');
  const modeSwitch=()=>'<div class="modes" role="group" aria-label="Chế độ làm bài">'+[false,true].map(x=>btn(x?'exam':'practice',x?'Thi thử':'Luyện tập',x===db.exam?'active':'','aria-pressed="'+(x===db.exam)+'"')).join('')+'</div>';
  const notice=()=>disk?'':'<p class="storage">Trình duyệt đang chặn lưu dữ liệu. Tiến độ chỉ giữ trong lần mở này.</p>';
  function toast(msg) {
    const t=$('#toast'); t.textContent=msg;t.hidden=false;
    clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,2600);
  }
  function home() {
    const total=count(source), n=source.length;
    const next=source.find(q=>!complete(q))||source[0];
    const cards=meta.slice(1).map(([title,nos,fig],i)=>{
      const d=i+1, qs=group(d), done=count(qs);
      return '<a href="#de-'+d+'" class="plate" aria-label="Đề '+d+' · '+title+', đã làm '+done+' trên '+qs.length+' câu">'+
        '<div class="row"><span class="tag">ĐỀ '+String(d).padStart(2,'0')+'</span><span class="stat">'+done+' / '+qs.length+' câu</span></div>'+
        '<div class="diagram" aria-hidden="true">'+draw(fig)+'</div>'+
        '<h3>'+title+'</h3><p>Câu '+nos+(d===8?' · Đúng/sai câu 3':'')+'</p>'+
        '<div class="row start"><span>'+(done===qs.length?'Xem lại':done?'Làm tiếp':'Bắt đầu')+'</span>'+icon('next')+'</div>'+
        '<div class="rule"><b style="width:'+100*done/qs.length+'%"></b></div></a>';
    }).join('');
    root.innerHTML='<div class="lobby">'+notice()+'<header class="mast"><div class="row mastTop"><span class="eyebrow"><b></b> TOÁN 11 <span>·</span> HỌC KỲ I <span class="year">· 2026</span></span>'+theme()+'</div>'+
      '<div class="hero"><div><h1>Hình học không gian</h1><p>Trắc nghiệm từ 8 đề ôn tập cuối kỳ. Mỗi câu giữ số thứ tự trong đề gốc và có lời giải sau khi chấm.</p>'+
      '<div class="kpi"><span><b>44</b> câu A–D</span><span><b>1</b> câu đúng/sai</span></div>'+
      '<div class="actions"><a class="gold" href="#de-0" data-act="all">'+(total===n?'Xem lại cả bộ':total?'Tiếp tục ôn tập':'Làm cả bộ')+icon('next')+'</a><div class="overall"><div class="row"><span>Đã làm</span><strong>'+total+' / '+n+'</strong></div><div class="rule"><b style="width:'+100*total/n+'%"></b></div></div></div></div>'+
      $('#blueprint').innerHTML+'</div></header>'+
      '<div class="row section"><h2>Chọn đề ôn tập</h2>'+modeSwitch()+'</div><p class="hint">'+(db.exam?'Xem kết quả sau khi nộp bài.':'Kiểm tra đáp án và xem lời giải từng câu.')+(disk?' Tiến độ từng chế độ được lưu riêng trên máy.':'')+'</p>'+
      '<section class="plates" aria-label="Các đề ôn tập">'+cards+'</section>'+
      '<footer class="lobbyFoot">Các câu xuất hiện ở nhiều đề được giữ theo từng đề gốc. <span class="keys">Chọn đáp án bằng A–D hoặc 1–4, chuyển câu bằng ← →.</span></footer></div>';
    if(session().pos[0]===undefined)session().pos[0]=source.indexOf(next);
  }
  function header(){
    const done=count(list);
    return '<header class="top"><div class="row wrap"><a class="back" href="#sanh">'+icon('back')+' Sảnh</a><span class="counter">'+name()+' <b>·</b> '+(showResult?'Kết quả':(at+1)+'/'+list.length)+'</span><div class="row tools">'+theme()+btn('map',icon('map')+'<span>Bản đồ</span>','map','aria-label="Bản đồ câu hỏi"')+'</div></div><div class="rule"><b style="width:'+done*100/list.length+'%"></b></div></header>';
  }
  function feedback(q) {
    const ok=correct(q), picked=item(q).value;
    const title=(ok?'Chính xác':complete(q)?'Chưa đúng':picked.replaceAll('-','')?'Chưa đủ đáp án':'Chưa trả lời');
    return '<aside id="feedback" class="feedback '+(ok?'yes':'no')+'" aria-live="polite"><strong>'+title+' · '+(q.tf?q.key.split('').join(' – '):'Đáp án '+q.key+(q.also?' hoặc '+q.also+'*':''))+'</strong>'+
      (q.tf?q.why.map((s,i)=>'<p><b>'+('abcd'[i])+') '+(q.key[i]==='Đ'?'Đúng':'Sai')+'.</b> '+math(s)+'</p>').join(''):'<p>'+math(q.why)+'</p>')+
      (q.note?'<div class="note"><b>Lưu ý bản in.</b> '+math(q.note)+'</div>':'')+'</aside>';
  }
  function answers(q) {
    const v=item(q).value, locked=checked(q);
    return q.options.map((opt,i)=>{
      if(q.tf) return '<div class="sub"><div><b>'+('abcd'[i])+')</b> '+math(opt)+'</div><div class="pair">'+['Đ','S'].map(x=>{
        const picked=v[i]===x, good=x===q.key[i];
        return btn('tf-'+i+'-'+x,(x==='Đ'?'Đúng':'Sai')+(locked&&good?icon('done'):locked&&picked?icon('close'):''),
          (picked?'picked ':'')+(locked?(good?'right':picked?'wrong':''):''),'aria-label="Ý '+('abcd'[i])+' '+(x==='Đ'?'đúng':'sai')+'" aria-pressed="'+picked+'" '+(locked?'disabled':''));
      }).join('')+'</div></div>';
      const letter=letters[i], picked=v===letter, good=accepted(q,letter);
      return btn('pick-'+letter,'<span class="letter">'+letter+'</span><span>'+math(opt)+'</span>'+(locked&&good?icon('done'):locked&&picked?icon('close'):''),
        'opt '+(picked?'picked ':'')+(locked?(good?'right':picked?'wrong':''):''),'aria-pressed="'+picked+'" '+(locked?'disabled':''));
    }).join('');
  }
  function question() {
    const q=list[at], v=item(q), last=at===list.length-1, locked=checked(q), final=!!session().sent[de];
    const check=!db.exam&&!locked;
    root.innerHTML=header()+'<div class="wrap runner">'+notice()+'<div class="row switches">'+modeSwitch()+btn(final?'results':'submit',final?'Kết quả':'Nộp bài','submit')+'</div>'+
      '<article><div class="row qtop"><h2 tabindex="-1">'+where(q)+'</h2>'+btn('flag',icon('flag')+'<span>'+(v.flag?'Đã đánh dấu':'Đánh dấu')+'</span>',v.flag?'flag flagged':'flag','aria-pressed="'+v.flag+'" aria-label="Đánh dấu câu"')+'</div>'+
      '<div class="stem">'+math(q.text)+'</div>'+(q.fig?btn('zoom',draw(q.fig)+'<span>'+icon('zoom')+' Phóng to</span>','figure'):'')+
      '<div class="choices">'+answers(q)+'</div>'+(locked?feedback(q):'')+'</article>'+
      '<div class="row beneath"><span>'+count(list)+' / '+list.length+' câu đã làm</span>'+btn('reset',icon('restart')+' Làm lại','minor')+'</div></div>'+
      '<footer class="dock"><div class="wrap">'+btn('prev',icon('back')+'<span>Trước</span>','step','aria-label="Câu trước" '+(at===0?'disabled':''))+
      btn(check?'check':last?(final?'results':'submit'):'next',check?'Kiểm tra đáp án':last?(final?'Xem kết quả':'Nộp bài'):'Câu tiếp theo','primary','id="mainAction" '+(check&&!complete(q)?'disabled':''))+
      btn('next','<span>Tiếp</span>'+icon('next'),'step','aria-label="Câu tiếp theo" '+(last?'disabled':''))+'</div></footer>';
  }
  function mapHTML(){
    return meta.slice(1).map((_,i)=>{
      const qs=list.filter(q=>q.de===i+1);
      if(!qs.length)return '';
      return '<section class="mapset"><h3>Đề '+(i+1)+'</h3><div>'+qs.map(q=>{
        const v=item(q), n=list.indexOf(q), state=checked(q)?(correct(q)?'right':'wrong'):complete(q)?'picked':v.value.replaceAll('-','')?'partial':'';
        return btn('go-'+n,(q.tf?'Đ/S ':'')+q.no+(v.flag?' <sup>★</sup>':''),'num '+state+(!showResult&&at===n?' current':''),'aria-label="'+where(q)+(v.flag?' đã đánh dấu':'')+'"');
      }).join('')+'</div></section>';
    }).join('');
  }
  function summary(){
    const good=list.filter(correct).length, done=count(list), bad=list.length-good;
    root.innerHTML=header()+'<section class="wrap summary"><article><div class="row qtop"><h2>'+name()+' · Kết quả</h2>'+btn('reset',icon('restart')+' Làm lại','minor')+'</div>'+
      '<div class="score">'+good+'<small> / '+list.length+' câu đúng</small></div><p>'+ (bad? (done-good)+' câu sai · '+(list.length-done)+' câu bỏ trống hoặc chưa đủ ý.':'Đúng toàn bộ câu hỏi.')+'</p>'+
      (list.some(q=>q.tf)?'<p>Câu đúng/sai được tính đúng khi cả 4 ý đều đúng.</p>':'')+
      (bad?btn('retry','Luyện lại '+bad+' câu chưa đúng','primary'):'')+
      '<h3>Xem lời giải từng câu</h3>'+mapHTML()+'</article><a href="#sanh" class="minor">'+icon('back')+' Về sảnh</a></section>';
  }
  function render(scroll=true){
    document.documentElement.dataset.theme=db.dark?'dark':'light';
    if(page==='home')home();else if(showResult)summary();else question();
    if(scroll)window.scrollTo(0,0);
    save();
  }
  function route() {
    if(pop.open)pop.close();
    const found=/^#de-([0-8])$/.exec(location.hash);
    if(!found) {page='home';showResult=false;render();return;}
    page='quiz';de=Number(found[1]);list=group(de);
    at=Math.min(list.length-1,Math.max(0,session().pos[de]??0));
    showResult=!!session().sent[de];
    render();
  }
  function goto(index) {
    if(index<0||index>=list.length)return;
    if(pop.open)pop.close();
    at=index;session().pos[de]=index;showResult=false;render();
  }
  function dialog(title,html,cls=''){
    pop.className=cls;
    pop.innerHTML='<div class="row dlgHead"><h2 id="dlgTitle">'+title+'</h2>'+btn('cancel',icon('close'),'minor','aria-label="Đóng"')+'</div>'+html;
    pop.showModal();
  }
  function ask(action) {
    const retry=action==='retry', reset=action==='reset', missing=list.length-count(list);
    const msg=reset?'Xóa lựa chọn và đánh dấu trong '+(de?'Đề '+de:'cả 8 đề')+' ở chế độ hiện tại?':retry?'Giữ các câu đúng, xóa lựa chọn ở các câu sai hoặc chưa hoàn thành để làm lại.':
       (missing?'Còn '+missing+' câu chưa làm đủ. ':'Đã trả lời đủ '+list.length+' câu. ')+'Sau khi nộp, các lựa chọn sẽ được khóa để xem kết quả.';
    dialog(reset?'Làm lại từ đầu?':retry?'Luyện lại câu sai?':'Nộp bài?', '<p>'+msg+'</p><div class="confirm">'+btn('cancel','Hủy','step')+btn('ok-'+action,reset?'Làm lại':retry?'Luyện lại':'Nộp bài','primary')+'</div>');
  }
  function act(a) {
    if(a==='theme'){db.dark=!db.dark;render(false);return;}
    if(a==='practice'||a==='exam'){
      if(db.exam===(a==='exam'))return;
      db.exam=a==='exam';
      if(page==='quiz')session().pos[de]=at;
      route();return;
    }
    if(a==='all'){
      const n=source.findIndex(q=>!complete(q));
      if(n!==-1)session().pos[0]=n;
      return;
    }
    if(a==='cancel'){pop.close();return;}
    if(page!=='quiz')return;
    const q=list[at],v=item(q);
    if(a==='map')dialog('Bản đồ câu hỏi','<div class="legend"><span>Đã chọn</span><span>Đúng</span><span>Sai</span><span>★ Đánh dấu</span></div>'+mapHTML()+'<div class="confirm">'+btn('reset','Làm lại','step')+btn(session().sent[de]?'results':'submit',session().sent[de]?'Kết quả':'Nộp bài','primary')+'</div>','drawer');
    else if(a==='zoom')dialog(where(q),'<div class="largeFig">'+draw(q.fig)+'</div>'+btn('bigger','Phóng to 180%','step'),'lightbox');
    else if(a==='bigger') {const z=$('.largeFig').classList.toggle('bigger');pop.querySelector('[data-act=bigger]').textContent=z?'Vừa khung':'Phóng to 180%';}
    else if(a==='flag'){v.flag=!v.flag;render(false);}
    else if(a.startsWith('go-'))goto(Number(a.slice(3)));
    else if(a==='prev')goto(at-1);
    else if(a==='next')goto(at+1);
    else if(a==='results'){if(pop.open)pop.close();showResult=true;render();}
    else if(['reset','submit','retry'].includes(a)){if(pop.open)pop.close();ask(a);}
    else if(a==='ok-submit'){
      pop.close();
      list.forEach(x=>{item(x).lock=true;});
      session().sent[de]=true;
      showResult=true;render();
    } else if(a==='ok-reset'||a==='ok-retry'){
      pop.close();
      const changed=list.filter(x=>a==='ok-reset'||!correct(x));
      for(const x of changed) {
        delete session().items[x.id];delete session().sent[x.de];delete session().sent[0];
        delete session().pos[x.de];delete session().pos[0];
      }
      goto(Math.max(0,list.indexOf(changed[0])));
    } else if(!v.lock&&a==='check'&&complete(q)&&!db.exam){
      v.lock=true;render(false);
      $('#feedback').scrollIntoView({block:'nearest',behavior:'instant'});
    } else if(!v.lock&&(a.startsWith('pick-')||a.startsWith('tf-'))){
      if(q.tf){
        const [,idx,choice]=a.split('-'), parts=[...v.value];
        parts[idx]=choice;v.value=parts.join('');
      }else v.value=a.slice(-1);
      const focus=document.activeElement?.dataset.act;
      render(false);
      if(focus)$('[data-act="'+focus+'"]')?.focus({preventScroll:true});
    }
  }
  document.addEventListener('click',e=>{
    if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close();}
    const t=e.target.closest('[data-act]');if(t&&!t.disabled)act(t.dataset.act);
  });
  document.addEventListener('keydown',e=>{
    if(page!=='quiz'||showResult||pop.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
    const k=e.key.toUpperCase();
    if(k==='ARROWRIGHT'||k==='ARROWLEFT'){e.preventDefault();act(k==='ARROWRIGHT'?'next':'prev');}
    else if(k==='ENTER'&&(!e.target.closest('a,button')||e.target.closest('.opt,.pair'))){e.preventDefault();$('#mainAction')?.click();}
    else if(!list[at].tf&&/^[A-D1-4]$/.test(k)){e.preventDefault();act('pick-'+(letters[Number(k)-1]||k));}
  });
  window.TOAN_XEM=()=>page==='quiz'?{qs:list,o:list.map(q=>checked(q)?(correct(q)?'d':complete(q)?'s':'b'):complete(q)?'c':'')}:null;
  window.addEventListener('hashchange',route);
  route();
})();
