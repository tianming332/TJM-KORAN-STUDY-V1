/*
 * TJM Korean Study — 2026.11.25 更新
 * 运行在原站 app.js、notes.js、update-2026-11-18.js 之后。
 * 把 11.25 课件的场所助词、距离表达和否定复习并入原有知识点卡片；
 * 不新增章节、目录项或独立课堂板块。
 */
(function () {
  'use strict';

  const report = window.__tjm1125MergeReport = {};

  function sourceLabel(text) {
    return `<div class="tjm-source-label">文件名日期 2026.11.25 | ${esc(text)}</div>`;
  }
  function lessonSentenceHTML(sentence) {
    return `<div class="tjm-lesson-sent">${glossHTML(sentence, false)}<div class="sent-zh">${esc(sentence.zh)}</div></div>`;
  }
  function lessonGroupHTML(src, title, filterFn) {
    const list = SENTENCES.filter(s => s.src === src && (!filterFn || filterFn(s)));
    if (!list.length) return '';
    return `<div class="tjm-lesson-group"><h5>${esc(title)}</h5>${list.map(lessonSentenceHTML).join('')}</div>`;
  }
  function lessonBlock(key, page, title, description, body) {
    return `<div class="tjm-lesson-block tjm-lesson-inline" data-tjm-lesson="${esc(key)}">
      ${sourceLabel(page)}
      <h4>${esc(title)}</h4>
      ${description ? `<p class="tjm-lesson-caption">${esc(description)}</p>` : ''}
      ${body}
    </div>`;
  }
  function dialogueCard(key, dateLabel, number, title, description, body) {
    return `<div class="card" data-tjm-lesson="${esc(key)}">
      <div class="lesson-head"><h3>${esc(number)} ${esc(title)}</h3><span class="lesson-date">${esc(dateLabel)}</span></div>
      ${description ? `<p>${esc(description)}</p>` : ''}
      ${body}
    </div>`;
  }
  function normalizeHeading(s) {
    return String(s || '').replace(/\s+/g, ' ').replace(/[：:]/g, '').trim();
  }
  function appendToExistingKnowledgeCard(targetPattern, block, reportKey, fallbackPattern) {
    for (const chapter of KB_CHAPTERS) {
      if (!chapter || typeof chapter.html !== 'string' || !chapter.html) continue;
      const doc = new DOMParser().parseFromString(chapter.html, 'text/html');
      const headings = [...doc.querySelectorAll('h1,h2,h3,h4,h5')];
      const heading = headings.find(h => targetPattern.test(normalizeHeading(h.textContent)));
      if (!heading) continue;
      const card = heading.closest('.card') || heading.parentElement;
      if (!card) continue;
      if (card.querySelector(`[data-tjm-lesson="${reportKey}"]`)) {
        report[reportKey] = 'already-present';
        return true;
      }
      card.insertAdjacentHTML('beforeend', block);
      chapter.html = doc.body.innerHTML;
      report[reportKey] = `merged:${chapter.id || chapter.title || 'existing-card'}`;
      return true;
    }
    const chapter = KB_CHAPTERS.find(ch =>
      targetPattern.test(normalizeHeading(`${ch.title || ''} ${ch.desc || ''}`))
    ) || (fallbackPattern ? KB_CHAPTERS.find(ch =>
      fallbackPattern.test(normalizeHeading(`${ch.title || ''} ${ch.desc || ''}`))
    ) : null);
    if (chapter && typeof chapter.html === 'string') {
      if (!chapter.html.includes(`data-tjm-lesson="${reportKey}"`)) chapter.html += block;
      report[reportKey] = `merged:${chapter.id || chapter.title || 'existing-chapter'}`;
      return true;
    }
    report[reportKey] = 'target-not-found';
    return false;
  }

  const particleBody = `
    <div class="tjm-lesson-examples">
      <div><b class="ko">에</b><span>移动目的地“到……”／存在场所“在……”／时间“在……（时间）”</span></div>
      <div><b class="ko">에서</b><span>动作场所“在……做……”／出发地“从……”／距离基准“离……”／集体主语</span></div>
    </div>
    <div class="table-wrap"><table><thead><tr><th>前面名词</th><th>后面谓语</th><th>意思</th></tr></thead><tbody>
      <tr><td>地点名词 + <span class="ko">에</span></td><td>移动类动词</td><td>到……</td></tr>
      <tr><td>地点名词 + <span class="ko">에</span></td><td>存在类动词、形容词</td><td>在……（存在）</td></tr>
      <tr><td>时间名词 + <span class="ko">에</span></td><td>任何谓语</td><td>在……（时间）</td></tr>
      <tr><td>地点名词 + <span class="ko">에서</span></td><td>动作动词</td><td>在……做……</td></tr>
      <tr><td>地点名词 + <span class="ko">에서</span></td><td>出发类动词</td><td>从……</td></tr>
      <tr><td>地点名词 + <span class="ko">에서</span></td><td>远近类形容词</td><td>离……</td></tr>
      <tr><td>团体名词 + <span class="ko">에서</span></td><td>动作动词</td><td>集体主语</td></tr>
    </tbody></table></div>
    <p class="tjm-lesson-caption">时间名词只能用 에，不能用 에서；地点名词 + 에서 用于动作、出发、距离和集体主语。</p>
    ${lessonGroupHTML('11.25 문법예문', '에：目的地、存在场所、时间', s => !s.ko.includes('에서'))}
    ${lessonGroupHTML('11.25 문법예문', '에서：动作场所、出发地、距离基准、集体主语', s => s.ko.includes('에서'))}
    <div class="tjm-errata"><b>课件核对</b>${LESSON_1125_CORRECTIONS.map(([old, correct, why]) =>
      `<p><b>${esc(old)}</b> → <b>${esc(correct)}</b>：${esc(why)}</p>`).join('')}</div>`;

  appendToExistingKnowledgeCard(
    /3\.2(?:\s|$)|助词系统|地点助词|场所助词/i,
    lessonBlock('2026.11.25-particles', '场所助词页 / 对话1—3',
      '场所助词 에／에서：目的地、存在、动作与出发',
      '本课把场所名词、移动／存在／动作动词与 에／에서 一起练习；单词表只收《종합한국어》的 11.25 词汇，PPT 词汇只用于本卡例句。',
      particleBody),
    '2026.11.25-particles',
    /语法|助词|句子结构/i
  );

  const distanceBody = `
    <div class="formula">집에서 학교까지 10분 걸립니다.</div>
    ${lessonGroupHTML('11.25 대화2', '가깝다／멀다：距离与所需时间', s => /가깝|멉|걸립|출발/.test(s.ko))}
    <p class="tjm-lesson-caption">远近类形容词前用 에서 表示距离基准；에서…까지 表示“从哪里到哪里”，谓语用 걸리다 表示花费时间。</p>`;
  appendToExistingKnowledgeCard(
    /3\.5(?:\s|$)|词干.*语尾|语尾.*句子类型|形容词谓语/i,
    lessonBlock('2026.11.25-distance', '对话2 / 上课PPT',
      '가깝다／멀다：距离与所需时间',
      '将 11.25 对话2中的距离、出发时间和教室存在句并入原有谓语与句子类型知识点。',
      distanceBody),
    '2026.11.25-distance',
    /语法|谓语|句子结构/i
  );

  const negationBody = `
    <p class="tjm-lesson-caption">안／못 是短型否定；-지 않다／-지 못하다 是长型否定。长型否定不用于命令句和共动句。</p>
    ${lessonGroupHTML('11.25 대화3', '本课对话中的否定句', s => /안 |가지 않|못 |달리지/.test(s.ko))}`;
  appendToExistingKnowledgeCard(
    /3\.13(?:\s|$)|短型否定|长型否定|否定/i,
    lessonBlock('2026.11.25-negation', '对话3 / 上课PPT第48页',
      '안／못 与 -지 않다／-지 못하다：本课否定复习',
      '将 11.25 对话3中的 안 갑니까、가지 않습니다、못 달립니다、달리지 못합니까 并入原有否定知识点。',
      negationBody),
    '2026.11.25-negation',
    /语法|否定/i
  );

  const dialogueBody = [
    lessonGroupHTML('11.25 대화1', '对话1：去哪里、在学校做什么'),
    lessonGroupHTML('11.25 대화2', '对话2：距离、时间与存在'),
    lessonGroupHTML('11.25 대화3', '对话3：不去餐厅、在公园散步'),
  ].join('');
  const dialogueBlock = dialogueCard('2026.11.25-dialogues',
    '文件名日期 2026.11.25 | 对话1—3',
    '4.9',
    '场所、移动与否定（2026.11.25 对话1—3）',
    '对话3第2、4行在原 PDF 中被截断，完整内容按上课 PPT 第44页补全。',
    dialogueBody);
  const dialogueChapter = KB_CHAPTERS.find(c => c.id === 'dialogues');
  if (dialogueChapter && !dialogueChapter.html.includes('data-tjm-lesson="2026.11.25-dialogues"')) {
    dialogueChapter.html += dialogueBlock;
    report['2026.11.25-dialogues'] = 'appended:dialogues';
  } else {
    report['2026.11.25-dialogues'] = dialogueChapter ? 'already-present' : 'target-not-found';
  }

  const sourceBlock = `
    <div class="tjm-lesson-block" data-tjm-lesson="2026.11.25-sources">
      ${sourceLabel('资料清单')}
      <div class="source"><b>2026.11.25 종합한국어.pdf</b><span>词汇表（39 条，三列并排）、문장1—3；문장3 第 2、4 行被截断</span></div>
      <div class="source"><b>3. 基础韩语-上课PPT-研究生用—11月25日.pdf</b><span>场所名词、移动／存在／动作动词、形容词、에／에서 用法、안／못 与长型否定、对话1—3</span></div>
    </div>`;
  const sourceChapter = KB_REFERENCE.find(c => c.id === 'sources');
  if (sourceChapter && !sourceChapter.html.includes('data-tjm-lesson="2026.11.25-sources"')) {
    sourceChapter.html += sourceBlock;
    report['2026.11.25-sources'] = 'appended:sources';
  } else {
    report['2026.11.25-sources'] = sourceChapter ? 'already-present' : 'target-not-found';
  }

  report.totalVocabulary = LESSON_1125_WORDS.length;
  report.totalSentences = LESSON_1125_SENTENCES.length;
  report.chapterCountAfterMerge = KB_CHAPTERS.length;

  if (currentView === 'knowledge') renderKnowledge();
  else if (currentView === 'reference') renderReference();
})();
