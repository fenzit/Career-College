// Blueprint extension: original visual composition, full-prototype data and routes.
const bpArrow='<span class="arrow" aria-hidden="true">↗</span>';
const bpTypeIds={practice:TYPES[2],intern:TYPES[1],work:TYPES[0]};
const bpLink=(label,path,cls='text-link')=>link(label,path,cls,'external');
const bpHeader=showHeader;
const bpOriginalSearch=searchForm;
searchForm=(label,options={})=>bpOriginalSearch(label,{labeled:true,...options});
function bpCompanyMark(c,cls=''){
 return c.logo?'<img class="square bp-company-img '+cls+'" src="'+esc(c.logo)+'" width="42" height="42" alt="">':square(esc(c.mark||initials(c.title)),cls||'blue');
}
companyLine=function(company,linked=false){
 return '<span class="company-line">'+bpCompanyMark(company)+(linked?link(company.title,'companies/'+company.id):esc(company.title))+'</span>';
};
companyCard=function(c,simple=false){
 const available=catalogOffers().filter(item=>item.company===c.id).length;
 return '<article class="card"><div class="card-top">'+bpCompanyMark(c)+(simple?'':status(c.status))+'</div><h3>'+link(c.title,'companies/'+c.id)+'</h3><p>'+esc(c.area)+'</p>'+
 (simple?'':'<div class="meta"><span>'+icon('pin')+esc(c.city)+'</span><span>Открытых предложений: '+available+'</span></div><p>'+esc(c.description)+'</p>')+'<div class="actions">'+link('О компании','companies/'+c.id,'text-link','arrow')+'</div></article>';
};
showHeader=function(){
  bpHeader();
  const nav=header.querySelector('.header .nav')||header.querySelector('.nav');
  const homeLink='<a href="#/"'+(!route.length||route[0]==='start'?' aria-current="page"':'')+'>Главная</a>';
  nav?.insertAdjacentHTML('afterbegin',homeLink);
  header.querySelector('#mobile-nav')?.insertAdjacentHTML('afterbegin',homeLink);
  if(state.role!=='guest'){
    const account=header.querySelector('[data-do=account-menu]');
    if(account){const who=state.role==='student'?getStudent():state.role==='company'?getCompany():null;
      account.innerHTML='<span class="bp-account-initial">'+esc(initials(who?(state.role==='student'?studentName(who):who.title):'Колледж'))+'</span>';
      account.setAttribute('aria-label','Меню аккаунта');}
  }
  footer.querySelector('.footer-links')?.insertAdjacentHTML('beforeend','<a href="#/map">Демонстрационные экраны</a>');
};
function bpLabels(full=false){return '<div class="list-labels" aria-hidden="true"><span>Позиция / компания</span><span>Тип'+(full?' / условия':'')+'</span><span>Город / формат</span><span>Оплата'+(full?' / дата':'')+'</span></div>';}
function bpRow(o,full=false){
 const c=getCompany(o.company),applied=state.role==='student'&&matchingInteraction('apply',o.id);
 const mark=c.logo?'<img src="'+esc(c.logo)+'" alt="" class="bp-company-mark" width="28" height="28">':'<span class="bp-company-mark" aria-hidden="true">'+esc(c.mark||initials(c.title))+'</span>';
 return '<article class="offer-line'+(full?' bp-full-row':'')+'" data-catalog-offer="'+esc(o.id)+'">'+
 '<div class="line-title"><h3>'+link(o.title,'offers/'+o.id,'open-offer','external')+'</h3><p class="bp-company-name">'+mark+link(c.title,'companies/'+c.id)+'</p></div>'+
 '<div><p class="offer-type">'+esc(o.type)+'</p>'+(full?'<span class="bp-row-meta">'+esc(o.employment)+'</span><span class="bp-row-meta">'+esc(o.experience)+'</span>':'')+'</div>'+
 '<p class="line-location">'+esc(o.city)+'<span>'+esc(o.format)+'</span></p><div class="line-pay">'+esc(money(o))+(full?'<span class="bp-row-meta">'+esc(o.date)+'</span>':'')+'</div>'+
 (full?'<div class="bp-row-actions actions">'+catalogOfferActions(o)+catalogBookmark(o)+'</div>':'')+'</article>';
}
function bpRecent(){return '<section class="wrap latest bp-latest"><div class="section-title"><h2>Свежие предложения</h2>'+bpLink('Все предложения','offers')+'</div>'+bpLabels()+'<div class="lines">'+catalogOffers().slice(0,3).map(o=>bpRow(o)).join('')+'</div></section>';}
home=function(){
 const featured=state.companies.filter(c=>c.status===S.confirmed).slice(0,3);
 return '<section class="blueprint-hero"><div class="wrap blueprint-grid">'+
 '<div class="hero-copy"><h1>Начни карьеру<br>вместе<br><em>с колледжем.</em></h1><p class="hero-deck">Создай резюме, покажи свои проекты и найди практику, стажировку или работу у компаний-партнёров.</p><div class="hero-actions actions">'+bpLink('Смотреть предложения','offers','cta')+link('Я студент','register/student','btn outline')+link('Я работодатель','register/company','btn outline')+'</div></div>'+
 '<aside class="plan" aria-label="Как устроен поиск"><p class="eyebrow">Как устроен поиск</p><ol class="plan-steps"><li><span class="node"></span><div><strong>Профиль</strong><small>Укажи специальность и навыки</small></div></li><li><span class="node"></span><div><strong>Проекты</strong><small>Добавь работы из портфолио</small></div></li><li><span class="node"></span><div><strong>Отклик</strong><small>Выбери предложение и напиши компании</small></div></li></ol><div class="plan-links">'+Object.entries(bpTypeIds).map(([id,label])=>bpLink(label,'offers?type='+id)).join('')+'</div></aside></div></section>'+bpRecent()+
 '<section class="wrap bp-home-block"><div class="section-title"><h2>Как это работает</h2></div><div class="grid two"><div class="panel stack"><h3>Для студентов</h3><ol><li>Заполни профиль.</li><li>Добавь проекты.</li><li>Откликайся и получай приглашения.</li></ol>'+bpLink('Создать профиль','register/student')+'</div><div class="panel stack"><h3>Для компаний</h3><ol><li>Зарегистрируй компанию.</li><li>Пройди подтверждение колледжем.</li><li>Публикуй предложения и приглашай студентов.</li></ol>'+bpLink('Стать партнёром','register/company')+'</div></div></section>'+
 '<section class="wrap bp-home-block"><div class="section-title"><h2>Компании-партнёры</h2>'+bpLink('Все компании','companies')+'</div><div class="grid three">'+featured.map(c=>companyCard(c,true)).join('')+'</div></section>'+
 '<section class="wrap bp-home-block"><div class="section-title"><h2>Вопросы и ответы</h2></div>'+faqList()+'</section>';
};
catalogPrototypeVariant=()=> 'list';
catalogPrototypeSwitcher=()=> '';
catalog=function(){
 const filters=memory.filters??{},source=memory.catalogPreview==='empty-list'?[]:catalogOffers();
 const rows=source.filter(o=>matches(o,filters)&&contains([o.title,o.skills,getCompany(o.company).title,o.track].join(' ')));
 if(memory.sort==='match')rows.sort((a,b)=>Number(a.experience!==EXPERIENCE[0])-Number(b.experience!==EXPERIENCE[0])||Number(b.city===CITIES[0])-Number(a.city===CITIES[0]));
 const batch=4,pages=Math.ceil(rows.length/batch),current=Math.min(memory.page??1,pages||1),busy=memory.catalogPreview==='loading',failed=memory.catalogPreview==='error';
 const count=busy?'Загрузка предложений…':failed?'Не удалось загрузить предложения':'Найдено предложений: '+rows.length;
 const list=busy?catalogLoading('list'):failed?'<div role="alert">'+empty('Не удалось загрузить предложения','Ваш запрос и фильтры сохранены.',button('Попробовать снова','catalog-retry',{cls:'primary'}),'search')+'</div>':!source.length?empty('Открытых предложений пока нет','Посмотрите компании-партнёры.',link('Смотреть компании','companies','btn primary')):!rows.length?empty('По вашим условиям ничего не найдено','Попробуйте другой запрос или сбросьте фильтры.',button('Сбросить фильтры','clear-search',{cls:'primary'}),'search'):bpLabels(true)+'<div class="lines">'+rows.slice((current-1)*batch,current*batch).map(o=>bpRow(o,true)).join('')+'</div>';
 const typeButtons=[['','Все'],...Object.entries(bpTypeIds)].map(([key,label])=>'<button type="button" data-do="bp-type" data-id="'+esc(key)+'" aria-pressed="'+String((filters.type||'')===(key?label:''))+'"'+(busy?' disabled':'')+'>'+esc(label)+'</button>').join('');
 const city='<div class="city-control"><label for="bp-city">Город</label><select id="bp-city"'+(busy?' disabled':'')+'><option value="">Все города</option>'+CITIES.map(c=>'<option value="'+esc(c)+'"'+(filters.city===c?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select></div>';
 return '<section class="wrap catalog blueprint-catalog"><div class="blueprint-catalog-top"><div class="catalog-heading">'+link('← Главная','','back')+'<p class="eyebrow">Каталог предложений</p><h1>Вакансии, стажировки<br>и практика</h1></div>'+searchForm('Должность, навык или компания',{labeled:true,busy})+'</div>'+
 '<div class="toolbox"><div><span class="catalog-field-label">Тип предложения</span><div class="type-control" role="group" aria-label="Тип предложения">'+typeButtons+'</div></div><div class="bp-tool-actions">'+city+button('Фильтры','open-filters',{icon:'sliders',cls:'outline bp-filter-toggle',expanded:!!memory.filterOpen,controls:'filters'})+'</div></div>'+
 '<div class="bp-catalog-layout"><div class="bp-filter-panel">'+filterForm(offerFilters,'',{busy})+'</div><section class="results" aria-label="Результаты поиска" aria-busy="'+busy+'"><div class="split results-bar"><p role="status" class="results-count">'+count+'</p><div class="catalog-sort-field"><label class="catalog-field-label" for="catalog-sort">Сортировка</label><select class="sort" id="catalog-sort" data-sort'+(busy?' disabled':'')+'><option value="new">Сначала новые</option><option value="match"'+(memory.sort==='match'?' selected':'')+'>По соответствию</option></select></div></div>'+
 (Object.keys(filters).length?'<div class="chips applied-filters">'+resultFilters(filters,offerFilters)+'</div>':'')+list+
 (!busy&&!failed&&pages>1?'<nav class="pagination" aria-label="Страницы результатов">'+Array.from({length:pages},(_,i)=>button(String(i+1),'page',{id:i+1,pressed:current===i+1,cls:current===i+1?'primary':'outline'})).join('')+'</nav>':'')+'</section></div></section>';
};
function bpType(key){
 delete memory.catalogPreview;
 memory.filters={...(memory.filters||{})};
 if(key&&bpTypeIds[key])memory.filters.type=bpTypeIds[key];else delete memory.filters.type;
 memory.page=1;renderResults();
}
document.addEventListener('change',event=>{
 if(event.target.id!=='bp-city')return;
 memory.filters={...(memory.filters||{})};delete memory.catalogPreview;
 if(event.target.value)memory.filters.city=event.target.value;else delete memory.filters.city;
 memory.page=1;renderResults();
});
function bpRoleNav(){
 const role=state.role;
 return '<div class="bp-role-menu">'+button('Разделы кабинета','sidebar-menu',{icon:'menu',cls:'outline bp-role-toggle',expanded:false,controls:'sidebar-nav'})+'<nav class="bp-role-nav" id="sidebar-nav" aria-label="Разделы кабинета">'+menu[role].map(([label,suffix,glyph])=>{
 const path=suffix.startsWith('/')?suffix.slice(1):role+(suffix?'/'+suffix:'');
 const selected=route.join('/')===path;
 return '<a href="#/'+path+'"'+(selected?' aria-current="page"':'')+'>'+icon(glyph)+esc(label)+'</a>';
 }).join('')+'</nav></div>';
}
function bpProfilePhoto(student,name){
 return student.photo?'<img class="bp-profile-photo" src="'+esc(student.photo)+'" alt="Фото профиля" width="264" height="222">':'<div class="bp-profile-photo bp-profile-initials" role="img" aria-label="Инициалы '+esc(name)+'"><span>'+esc(initials(name))+'</span></div>';
}
function bpResumeBlock(label,content,fallback='Не указано'){
 return '<section class="bp-resume-block"><h3>'+esc(label)+'</h3><div class="bp-resume-value">'+(content||'<p class="muted">'+esc(fallback)+'</p>')+'</div></section>';
}
function bpParagraph(s){return s?'<p>'+esc(s)+'</p>':'';}
function bpListRecords(records,keys){
 if(!records?.length)return '';
 return records.map(row=>'<div class="bp-record">'+keys.map(([k,label])=>row[k]?'<div><span class="meta">'+esc(label)+'</span><p>'+esc(row[k])+'</p></div>':'').join('')+'</div>').join('');
}
function bpCertificateRows(student){
 if(student.certificateEntries?.length)return student.certificateEntries.map(r=>{
 const href=safeUrl(r.url);
 return '<article class="bp-record"><strong>'+esc(r.title)+'</strong><p>'+esc([r.organization,r.date].filter(Boolean).join(' · '))+'</p><div class="actions">'+(href?'<a class="text-link" href="'+esc(href)+'" target="_blank" rel="noopener">Открыть сертификат</a>':'')+(r.attachment?'<a class="text-link" href="'+esc(r.attachment.data)+'" download="'+esc(r.attachment.name)+'">Скачать файл</a>':'')+'</div></article>';
 }).join('');
 return student.certificates?bpParagraph(student.certificates):'';
}
studentProfile=function(student,owner=false,preview=false){
 if(!canSeeStudent(student))return work('Профиль недоступен',empty('Резюме и проекты скрыты','Студент мог изменить видимость профиля.',link('К списку студентов',state.role+'/students','btn primary'),'user'));
 const name=studentName(student),tab=memory.tab??'resume',isCompany=state.role==='company',role=state.role;
 const related=myInteractions().find(item=>item.student===student.id&&(item.kind==='apply'||item.status===S.interested));
 const invitation=isCompany?myInteractions('invite').find(item=>item.student===student.id&&item.status!==S.revokedInvite):null;
 const contacts=isCompany&&myInteractions().some(item=>item.student===student.id&&item.contacts);
 const projectPath=role+'/project',projects=studentProjects(student,owner);
 const cards=projects.length?'<div class="grid two">'+projects.map(p=>projectCard(p,projectPath,owner)).join('')+'</div>':empty('Проектов пока нет',owner?'Покажите свою первую работу.':'Студент пока не опубликовал проекты.',owner?link('Добавить проект','student/project-edit','btn primary'):'','code');
 const certs=bpCertificateRows(student);
 const content=tab==='portfolio'?'<div class="stack">'+(owner?'<div class="split"><h2>Проекты</h2>'+link('Управлять портфолио','student/portfolio','btn outline')+'</div>':'')+cards+'</div>':tab==='certificates'?(certs?'<section class="panel stack"><h2>Сертификаты</h2>'+certs+'</section>':empty('Сертификатов пока нет','Сертификаты появятся после добавления в резюме.',owner?link('Редактировать резюме','student/resume','btn outline'):'','file')): '<section class="panel bp-resume-sheet"><div class="split"><h2>Моё резюме</h2>'+(owner?link('Редактировать','student/resume','btn outline','external'):'')+'</div>'+
 bpResumeBlock('О себе',bpParagraph(student.about))+
 bpResumeBlock('Образование',bpParagraph([student.specialty,student.course,student.graduation&&'Выпуск: '+student.graduation].filter(Boolean).join(' · ')))+
 bpResumeBlock('Навыки','<div class="chips">'+tags(student.skills)+'</div>')+
 bpResumeBlock('Практика и опыт',bpListRecords(student.experienceEntries,[['organization','Организация'],['role','Роль'],['period','Период'],['tasks','Задачи'],['results','Достижения']])||bpParagraph(student.experience),'Пока нет опыта работы. Навыки можно оценить по учебным проектам.')+
 bpResumeBlock('Языки',bpListRecords(student.languageEntries,[['language','Язык'],['level','Уровень']])||bpParagraph(student.languages))+
 bpResumeBlock('Достижения',bpListRecords(student.achievementEntries,[['title','Название'],['description','Описание'],['date','Дата']])||bpParagraph(student.achievements))+
 bpResumeBlock('Желаемые условия',bpParagraph([student.interests,student.format,student.employment,student.start&&'Готовность начать: '+student.start].filter(Boolean).join(' · ')))+'</section>';
 const visibilityAction=owner?button('Настроить видимость','visibility',{cls:'outline',icon:'settings'}):'';
 const companyActions=isCompany?((invitation?link('Открыть приглашение','company/thread/'+invitation.id,'btn primary'):button('Пригласить','invite',{id:student.id,cls:'primary'}))+button((state.savedStudents[state.companyId]??[]).includes(student.id)?'Убрать из избранного':'В избранное','save-student',{id:student.id,icon:'bookmark',cls:'outline',pressed:(state.savedStudents[state.companyId]??[]).includes(student.id)})+(related?link('Открыть переписку','company/thread/'+related.id,'btn outline'):'')):'';
 return page('<div class="bp-profile-top"><div class="split"><p class="eyebrow">'+esc(owner?'Кабинет студента / Профиль':preview?'Предпросмотр для работодателя':'Профиль студента')+'</p>'+(preview?link('Назад к моему профилю','student/profile','text-link'):isCompany?link('К каталогу студентов','company/students','text-link'):role==='coordinator'?link('К студентам','coordinator/students','text-link'):'')+'</div>'+bpRoleNav()+'</div>'+
 '<div class="bp-profile-layout"><aside class="bp-profile-aside stack"><div class="panel bp-photo-panel">'+bpProfilePhoto(student,name)+'<div class="bp-photo-details"><div class="chips">'+status(student.status)+'</div><p class="muted">'+esc(student.specialty||'Специальность не указана')+'</p><p>'+esc([student.course,student.city].filter(Boolean).join(' · '))+'</p>'+(owner?link('Изменить фото и данные','student/resume','text-link','external'):'')+'</div></div>'+
 '<section class="panel stack"><h2>Портфолио</h2><strong class="bp-large-number">'+projects.length+'</strong><p class="muted">'+(owner?'Ваши проекты':'Опубликованные проекты')+'</p>'+(owner?link('Управлять проектами','student/portfolio','btn outline'):button('Посмотреть проекты','tab',{id:'portfolio',cls:'outline'}))+'</section>'+
 '<section class="panel stack"><h2>Контакты</h2>'+(owner?bpParagraph(student.email)+bpParagraph(student.phone)+(safeUrl(student.professional)?'<a class="text-link" href="'+esc(safeUrl(student.professional))+'" target="_blank" rel="noopener">Профессиональная ссылка</a>':''):contacts?bpParagraph(student.email)+bpParagraph(student.phone):'<p class="muted">Контакты доступны после согласия студента.</p>')+(owner?link('Редактировать контакты','student/resume','text-link'):'')+'</section></aside>'+
 '<div class="bp-profile-main stack"><section class="bp-profile-title"><div class="split"><h1>'+esc(name)+'</h1>'+(owner?link('Редактировать резюме','student/resume','btn primary','external'):'')+'</div><p class="bp-profile-job">'+esc(student.title||'Желаемая профессия не указана')+'</p><div class="meta">'+esc([student.specialty,student.course,student.city].filter(Boolean).join(' · '))+'</div><div class="chips"><span class="chip">'+esc(visibility(student))+'</span>'+chip(student.interests)+tags(student.skills)+'</div><div class="actions">'+(owner?link('Добавить проект','student/project-edit','btn outline','plus')+link('Посмотреть глазами работодателя','student/preview','btn outline'):companyActions)+'</div></section>'+
 '<section class="panel bp-search-settings"><div class="split"><h2>Настройки поиска</h2>'+visibilityAction+'</div><dl class="bp-facts"><div><dt>Статус поиска</dt><dd>'+esc(visibility(student))+'</dd></div><div><dt>Тип предложения</dt><dd>'+esc(student.interests||'Не указан')+'</dd></div><div><dt>Формат и занятость</dt><dd>'+esc([student.format,student.employment].filter(Boolean).join(' · ')||'Не указано')+'</dd></div></dl></section>'+
 tabs([['resume','Резюме'],['portfolio','Портфолио'],['certificates','Сертификаты']],tab)+content+'</div></div>');
};

// Structured resume editing: repeated entries are actual form rows.
// Existing values stay in the live form when rows are added or removed.
const bpRecordDefs={
  experience:{title:'Практика и опыт',add:'Добавить опыт',list:'experienceEntries',fields:[['organization','Организация',{required:true}],['role','Роль',{required:true}],['period','Даты / период'],['tasks','Задачи',{type:'textarea'}],['results','Достижения',{type:'textarea'}]]},
  language:{title:'Языки',add:'Добавить язык',list:'languageEntries',fields:[['language','Язык',{required:true}],['level','Уровень владения',{required:true}]]},
  achievement:{title:'Достижения',add:'Добавить достижение',list:'achievementEntries',fields:[['title','Название',{required:true}],['description','Описание',{type:'textarea'}],['date','Дата',{type:'date'}]]},
  certificate:{title:'Сертификаты',add:'Добавить сертификат',list:'certificateEntries',fields:[['title','Название',{required:true}],['organization','Организация',{required:true}],['date','Дата получения',{type:'date'}],['url','Ссылка',{type:'url'}],['attachment','Файл',{type:'file',help:'До 1 МБ; файл сохраняется только в демонстрации.'}]]}
};
function bpInitialRecords(student,kind){
 const def=bpRecordDefs[kind];
 if(Array.isArray(student[def.list]))return student[def.list];
 if(kind==='experience'&&student.experience)return [{organization:'Учебные проекты',role:'Участник проекта',tasks:student.experience}];
 if(kind==='language'&&student.languages)return student.languages.split(',').map(s=>{const e=s.trim().match(/^(.*?)(?:\s+([ABC][12]))?$/i);return {language:e[1],level:e[2]||'Уровень не указан'}});
 if(kind==='achievement'&&student.achievements)return [{title:'Достижение',description:student.achievements}];
 if(kind==='certificate'&&student.certificates)return [{title:student.certificates,organization:'Не указано'}];
 return [];
}
function bpRecordRow(kind,index,row={}){
 const def=bpRecordDefs[kind];
 return '<div class="bp-repeat-row" data-record-index="'+index+'"><div class="split"><h3>Запись '+(index+1)+'</h3><button type="button" class="btn ghost" data-bp-record-remove aria-label="Удалить запись">Удалить</button></div><div class="grid two">'+def.fields.map(([key,label,opts])=>field('bp-'+kind+'-'+index+'-'+key,label,{...(opts||{}),value:row[key] instanceof Object?'':row[key]})).join('')+'</div>'+(row.attachment?'<p class="meta" data-attachment-name>Текущий файл: '+esc(row.attachment.name)+'</p>':'')+'</div>';
}
function bpRepeatGroup(student,kind){
 const def=bpRecordDefs[kind],rows=bpInitialRecords(student,kind);
 return panel('<h2>'+esc(def.title)+'</h2><div class="bp-repeat-group" data-bp-record-kind="'+kind+'" data-next-index="'+rows.length+'"><div class="stack" data-record-rows>'+rows.map((r,i)=>bpRecordRow(kind,i,r)).join('')+'</div><button type="button" class="btn outline" data-bp-record-add="'+kind+'">'+icon('plus')+esc(def.add)+'</button></div>');
}
function bpPrefixResume(html){return html.replace(/\b(id|for|aria-describedby)="(field|help|error)-([\w-]+)"/g,'$1="$2-resume-$3"');}
document.addEventListener('click',event=>{
 const add=event.target.closest('[data-bp-record-add]'),remove=event.target.closest('[data-bp-record-remove]');
 if(add){
  const group=add.closest('[data-bp-record-kind]'),index=Number(group.dataset.nextIndex);
  group.dataset.nextIndex=String(index+1);
  const rows=group.querySelector('[data-record-rows]');rows.insertAdjacentHTML('beforeend',bpPrefixResume(bpRecordRow(add.dataset.bpRecordAdd,index)));
  dirty=true;rows.lastElementChild.querySelector('input,textarea,select')?.focus();return;
 }
 if(remove){const row=remove.closest('[data-record-index]'),group=row.closest('[data-bp-record-kind]');row.remove();dirty=true;group.querySelector('[data-bp-record-add]')?.focus();}
});
resume=function(){
 const student=getStudent();
 const blocks=[
 ['Основная информация',[['photo','Фото',{type:'file',accept:'image/png,image/jpeg,image/webp',help:'PNG, JPEG или WebP, до 1 МБ.'}],['first','Имя',required],['last','Фамилия',required],['city','Город',requiredSelect(CITIES)],['title','Желаемая профессия',required]]],
 ['Обучение',[['specialty','Специальность',requiredSelect(valuesFor('specialties'))],['course','Курс',requiredSelect(COURSES)],groupField,['graduation','Предполагаемый год выпуска']]],
 ['О себе и навыки',[['about','Кратко о себе и профессиональных интересах',requiredArea],['skills','Навыки',{...required,help:'Перечислите навыки через запятую, например HTML, CSS.'}]]],
 ['Предпочтения',[['interests','Какое предложение ищете',requiredSelect(TYPES)],['format','Формат',{choices:FORMATS}],['employment','Занятость',{choices:SCHEDULES}],['start','Готовность начать',{type:'date'}]]],
 ['Контакты',[['email','Электронная почта',{type:'email',required:true}],['phone','Телефон',{type:'tel'}],['professional','Профессиональная ссылка',{type:'url'}]]]
 ];
 const bloc=([title,descs])=>panel('<h2>'+title+'</h2><div class="grid two">'+fields(descs,student)+'</div>');
 return work('Редактирование резюме',form('resume',blocks.slice(0,3).map(bloc).join('')+Object.keys(bpRecordDefs).map(kind=>bpRepeatGroup(student,kind)).join('')+blocks.slice(3).map(bloc).join('')+
 '<div class="actions">'+submit('Сохранить изменения')+link('Отмена','student/profile','btn outline')+'</div>',async(data,_intent,f)=>{
   let image;
   try{image=await readImage(data.photo)}catch(error){formError(f.elements.photo,error.message);f.elements.photo.focus();return}
   if([...state.students,...state.companies].some(item=>item.id!==student.id&&item.email?.toLowerCase()===data.email.trim().toLowerCase())){
     formError(f.elements.email,'Эта почта уже используется.');f.elements.email.focus();return;
   }
   const recordUpdates={};
   for(const [kind,def] of Object.entries(bpRecordDefs)){
     const old=bpInitialRecords(student,kind),rows=[];
     for(const div of f.querySelectorAll('[data-bp-record-kind="'+kind+'"] [data-record-index]')){
       const index=Number(div.dataset.recordIndex),record={};
       for(const [key] of def.fields){
         const name='bp-'+kind+'-'+index+'-'+key,value=data[name];
         if(key==='attachment'){
           if(fileName(value)){try{record.attachment=await readAttachment(value)}catch(error){formError(f.elements[name],error.message);f.elements[name].focus();return}}
           else if(old[index]?.attachment)record.attachment=old[index].attachment;
         }else record[key]=String(value??'').trim();
       }
       rows.push(record);
     }
     recordUpdates[def.list]=rows;
   }
   const normal=updateFromForm(data,Object.keys(data).filter(k=>k.startsWith('bp-')));
   Object.assign(student,normal,recordUpdates,image?{photo:image}:{},{
     experience:recordUpdates.experienceEntries.map(r=>[r.organization,r.role,r.period,r.tasks,r.results].filter(Boolean).join(' · ')).join('\n'),
     languages:recordUpdates.languageEntries.map(r=>r.language+' · '+r.level).join(', '),
     achievements:recordUpdates.achievementEntries.map(r=>[r.title,r.description,r.date].filter(Boolean).join(' · ')).join('\n'),
     certificates:recordUpdates.certificateEntries.map(r=>[r.title,r.organization,r.date,r.url].filter(Boolean).join(' · ')).join('\n')
   });
   finish('Изменения сохранены','student/profile');
 },{edit:true}),{description:'Резюме используется для всех ваших откликов. Поля со звёздочкой обязательны.',back:['Мой профиль','student/profile']});
};


