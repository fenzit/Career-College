// Three layouts for the landing catalog and offers route, selected via ?variant=.
const catalogPrototypeLabels = new Map([
  ['list', 'Список'],
  ['preview', 'С предпросмотром'],
  ['table', 'Таблица']
]);

function catalogPrototypeVariant() {
  const variant = new URLSearchParams(location.search).get('variant');
  return catalogPrototypeLabels.has(variant) ? variant : 'list';
}

function catalogPrototypeSwitcher(current) {
  const links = [...catalogPrototypeLabels].map(([variant, label]) =>
    `<a class="btn ${variant===current?'primary':'ghost'}" href="?variant=${variant}#/offers"
      ${variant===current?'aria-current="page"':''}>${label}</a>`);
  return `<nav class="catalog-prototype-switcher" aria-label="Варианты каталога">${links.join('')}</nav>`;
}

function catalogCompany(offer) {
  const company = getCompany(offer.company);
  const mark = company.logo
    ? `<img class="catalog-company-logo" src="${esc(company.logo)}" alt="" width="30" height="30">`
    : square(esc(company.mark || initials(company.title)),company.id==='orda'?'blue':'light');
  return `<span class="catalog-company-identity">${mark}${link(company.title,'companies/'+company.id)}</span>`;
}

function catalogBookmark(offer) {
  const saved = state.role==='student' && (state.savedOffers[state.studentId] ?? []).includes(offer.id);
  return button(saved?'Убрать из избранного':'Сохранить предложение','save-offer',{id:offer.id,icon:'bookmark',only:true,cls:'ghost bookmark',pressed:saved});
}

function catalogOfferActions(offer) {
  const applied = state.role==='student' && matchingInteraction('apply',offer.id);
  const closed = offer.status===S.closed;
  return link('Подробнее','offers/'+offer.id,'btn outline')+
    (applied?link('Открыть отклик','student/thread/'+applied.id,'btn primary')+chip('Вы откликнулись','green'):
      button('Откликнуться','apply',{id:offer.id,cls:'primary',disabled:closed}))+
    (closed?status(S.closed):'');
}

function catalogListingCard(offer, showDescription=false) {
  return `<article class="card catalog-listing" data-catalog-offer="${esc(offer.id)}">
    <div class="catalog-listing-heading">
      <h3>${link(offer.title,'offers/'+offer.id)}</h3>
      ${catalogBookmark(offer)}
    </div>
    <p class="catalog-listing-pay">${esc(money(offer))}</p>
    <div class="catalog-listing-company">${catalogCompany(offer)} <span class="catalog-company-city">${esc(offer.city)}</span></div>
    <ul class="catalog-listing-facts"><li>${esc(offer.type)}</li><li>${esc(offer.experience)}</li>
      <li>${esc(offer.format)}</li><li>${esc(offer.employment)}</li></ul>
    ${showDescription?`<p>${esc(offer.description)}</p>`:''}
    <div class="split catalog-listing-footer"><div class="actions">
      ${catalogOfferActions(offer)}
    </div><span class="meta">${esc(offer.date)}</span></div>
  </article>`;
}

function catalogPrototypeResults(variant, results) {
  if (variant==='list') {
    return `<div class="stack results catalog-prototype-list">${results.map(offer=>catalogListingCard(offer)).join('')}</div>`;
  }
  if (variant==='table') {
    const rows = results.map(offer=>`<tr data-catalog-offer="${esc(offer.id)}">
      <th scope="row">${link(offer.title,'offers/'+offer.id)}${catalogCompany(offer)}</th>
      <td>${esc(offer.type)}<small>${esc(offer.employment)}</small><small>${esc(offer.experience)}</small></td>
      <td>${esc(offer.city)}<small>${esc(offer.format)}</small></td>
      <td><strong>${esc(money(offer))}</strong><small>${esc(offer.date)}</small></td>
      <td><div class="actions catalog-row-actions">${catalogOfferActions(offer)}${catalogBookmark(offer)}</div></td>
    </tr>`);
    return `<div class="catalog-prototype-table" tabindex="0" role="region" aria-label="Таблица предложений">
      <table><thead><tr><th scope="col">Предложение</th><th scope="col">Тип и условия</th>
      <th scope="col">Город и формат</th><th scope="col">Оплата и дата</th><th scope="col">Действия</th></tr></thead>
      <tbody>${rows.join('')}</tbody></table></div>`;
  }
  const selected=Math.max(0,results.findIndex(offer=>offer.id===memory.catalogSelection));
  const choices = results.map((offer,index)=>`<button type="button" data-prototype-preview="${index}"
    data-offer-id="${esc(offer.id)}" aria-controls="catalog-preview-${index}" aria-pressed="${index===selected}">
    <strong>${esc(offer.title)}</strong><span>${esc(getCompany(offer.company).title)}</span>
    <span>${esc(money(offer))}</span></button>`);
  const previews = results.map((offer,index)=>`<div id="catalog-preview-${index}"
    data-prototype-panel="${index}" ${index===selected?'':'hidden'}>${catalogListingCard(offer,true)}</div>`);
  return `<div class="catalog-prototype-preview">
    <div class="catalog-prototype-choices" role="group" aria-label="Выбрать предложение">${choices.join('')}</div>
    <div class="results">${previews.join('')}</div></div>`;
}

function catalogLoading(variant) {
  const card='<div class="card catalog-skeleton" aria-hidden="true"><span></span><span></span><span></span><span></span></div>';
  if (variant==='preview') return `<div class="catalog-prototype-preview"><div class="stack">${card.repeat(3)}</div>${card}</div>`;
  if (variant==='table') return `<div class="catalog-prototype-table catalog-table-skeleton">${card.repeat(4)}</div>`;
  return `<div class="stack results catalog-prototype-list">${card.repeat(4)}</div>`;
}

document.addEventListener('click', event=>{
  const choice = event.target.closest('[data-prototype-preview]');
  if (!choice) return;
  const preview = choice.closest('.catalog-prototype-preview');
  const selection = choice.dataset.prototypePreview;
  memory.catalogSelection=choice.dataset.offerId;
  for (const button of preview.querySelectorAll('[data-prototype-preview]')) {
    button.setAttribute('aria-pressed', String(button===choice));
  }
  for (const panel of preview.querySelectorAll('[data-prototype-panel]')) {
    panel.hidden = panel.dataset.prototypePanel!==selection;
  }
});
