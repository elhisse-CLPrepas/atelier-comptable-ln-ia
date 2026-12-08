/* Atelier local : aucune requête réseau, données fictives uniquement. */
(() => {
  'use strict';
  const prompts = window.LNIA_PROMPTS;
  const $ = id => document.getElementById(id);
  const team = $('team'), cards = $('cards'), filter = $('prompt-filter');
  let state = {}, storageOK = true;
  const key = () => 'lnia-comptable-' + team.value;
  const blank = p => ({prompt:p.prompt,response:'',review:''});
  function normalize(raw) {
    const value = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    return Object.fromEntries(prompts.map(p => [p.id, Object.fromEntries(
      Object.entries(blank(p)).map(([field, fallback]) => [field,
        typeof value[p.id]?.[field] === 'string' ? value[p.id][field] : fallback]))]));
  }
  function update() {
    const n = prompts.filter(p => state[p.id].response.trim() && state[p.id].review.trim()).length;
    $('progress').value = n;
    $('status').textContent = `${team.value} : ${n} / 10 réponses avec relecture renseignée (auto-déclaration).`;
    $('storage-status').textContent = storageOK
      ? 'Brouillon enregistré sur ce navigateur. Exportez les deux fichiers avant de quitter.'
      : 'Sauvegarde locale indisponible ou brouillon invalide : exportez maintenant. Ne fermez pas la page.';
  }
  function save() {
    try { localStorage.setItem(key(), JSON.stringify(state)); storageOK = true; }
    catch { storageOK = false; }
    update();
  }
  function display() {
    cards.replaceChildren();
    for (const p of prompts) {
      if (filter.value !== 'all' && filter.value !== p.id) continue;
      const a = document.createElement('article'), h = document.createElement('h3');
      h.textContent = p.id + ' · ' + p.title; a.append(h);
      const output = document.createElement('p');
      output.textContent = 'Livrable attendu : ' + p.output + '.'; a.append(output);
      for (const [field, text] of [['prompt','Prompt à personnaliser'],['response','Réponse de l’assistant'],['review','Relecture : preuves, corrections, décision']]) {
        const label = document.createElement('label'), input = document.createElement('textarea');
        input.id = p.id + '-' + field; label.htmlFor = input.id; label.textContent = text;
        input.value = state[p.id][field]; input.spellcheck = true;
        input.oninput = () => { state[p.id][field] = input.value; save(); };
        label.append(input); a.append(label);
        if (field === 'prompt') {
          const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'Copier ' + p.id;
          copy.onclick = async () => {
            try { await navigator.clipboard.writeText(input.value); copy.textContent = p.id + ' copié'; }
            catch { input.focus(); input.select(); copy.textContent = 'Texte sélectionné : Ctrl+C pour copier'; }
          };
          a.append(copy);
        }
      }
      cards.append(a);
    }
  }
  function load() {
    storageOK = true;
    try { state = normalize(JSON.parse(localStorage.getItem(key()) || '{}')); }
    catch { state = normalize({}); storageOK = false; }
    display(); update();
  }
  $('import').onchange = async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const backup = JSON.parse(await file.text());
      if (backup.version !== 1 || backup.team !== team.value || !backup.state ||
          !prompts.every(p => ['prompt','response','review'].every(f => typeof backup.state[p.id]?.[f] === 'string'))) {
        throw new Error('Format ou binôme incorrect');
      }
      if (!confirm('Remplacer le brouillon de ' + team.value + ' par cette sauvegarde ?')) return;
      state = normalize(backup.state); save(); display();
      $('import-status').textContent = 'Sauvegarde restaurée pour ' + team.value + '.';
    } catch {
      $('import-status').textContent = 'Import refusé : sauvegarde JSON LN-IA attendue pour le binôme sélectionné. Brouillon conservé.';
    } finally { event.target.value = ''; }
  };
  $('backup').onclick = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({version:1,team:team.value,state}, null, 2)], {type:'application/json'}));
    const link = document.createElement('a'); link.href = url; link.download = team.value + '-sauvegarde.json';
    document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  function download(field) {
    const now = new Date().toISOString();
    const content = `# ${team.value} — ${field === 'prompt' ? 'Prompts' : 'Réponses et relectures'}\n\nDonnées fictives uniquement. Export : ${now}\n\n` +
      prompts.map(p => `## ${p.id} · ${p.title}\n\n${state[p.id][field] || '[Non renseigné]'}${field === 'response' ? '\n\n### Relecture humaine\n\n' + (state[p.id].review || '[À effectuer]') : ''}`).join('\n\n');
    const url = URL.createObjectURL(new Blob([content], {type:'text/markdown;charset=utf-8'}));
    const link = document.createElement('a'); link.href = url; link.download = team.value + '-' + field + '.md';
    document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  for (let i = 1; i <= 6; i++) {
    const option = document.createElement('option'); option.value = option.textContent = 'B0' + i; team.append(option);
  }
  for (const p of prompts) {
    const option = document.createElement('option'); option.value = p.id; option.textContent = p.id + ' · ' + p.title; filter.append(option);
  }
  team.onchange = () => {
    if (!storageOK && !confirm('Brouillon non sauvegardé : avez-vous exporté avant de changer de binôme ?')) {
      team.value = team.dataset.previous; return;
    }
    team.dataset.previous = team.value; load();
  };
  team.dataset.previous = team.value;
  filter.onchange = display;
  $('ep').onclick = () => download('prompt'); $('er').onclick = () => download('response');
  $('reset').onclick = () => {
    if (!confirm('Effacer uniquement les brouillons de ' + team.value + ' ? Exportez avant de confirmer.')) return;
    try { localStorage.removeItem(key()); }
    catch { storageOK = false; update(); return; }
    load();
  };
  load();
})();
