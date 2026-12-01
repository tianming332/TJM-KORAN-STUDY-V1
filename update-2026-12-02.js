/*
 * TJM Korean Study — 2026.12.02 知识点与句子更新
 * 运行在原站 app.js、notes.js、update-2026-11-18.js、update-2026-11-25.js 之后。
 * 把方位名词、-(으)로、命令句／共动句及否定并入原有知识卡；
 * 对话1—2 并入原有对话章节；不新增章节或目录项。
 */
(function () {
  'use strict';

  const report = window.__tjm1202MergeReport = {};

  function sourceLabel(text) {
    return `<div class="tjm-source-label">文件名日期 2026.12.02 | ${esc(text)}</div>`;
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
    <p class="tjm-lesson-caption">方位名词放在 -(으)로 前，表示移动方向；一般名词放在 -(으)로 前，可表示手段、身份或转换结果。</p>
    <div class="table-wrap"><table><thead><tr><th>韩语</th><th>中文</th><th>韩语</th><th>中文</th></tr></thead><tbody>
      <tr><td class="ko">안／속</td><td>里</td><td class="ko">사이</td><td>之间</td></tr>
      <tr><td class="ko">밖／바깥</td><td>外</td><td class="ko">근처</td><td>附近</td></tr>
      <tr><td class="ko">위</td><td>上</td><td class="ko">가운데</td><td>中间</td></tr>
      <tr><td class="ko">아래／밑</td><td>下</td><td class="ko">남쪽</td><td>南边</td></tr>
      <tr><td class="ko">앞</td><td>前</td><td class="ko">북쪽</td><td>北边</td></tr>
      <tr><td class="ko">뒤</td><td>后</td><td class="ko">서쪽</td><td>西边</td></tr>
      <tr><td class="ko">옆</td><td>旁边</td><td class="ko">이쪽</td><td>这边</td></tr>
      <tr><td class="ko">오른쪽</td><td>右边</td><td class="ko">그쪽</td><td>那边（中称）</td></tr>
      <tr><td class="ko">왼쪽</td><td>左边</td><td class="ko">저쪽</td><td>那边（远称）</td></tr>
      <tr><td class="ko">이리</td><td>这里</td><td class="ko">그리</td><td>那里（中称）</td></tr>
      <tr><td class="ko">저리</td><td>那里（远称）</td><td></td><td></td></tr>
    </tbody></table></div>
    <h5>-(으)로 的四种用法</h5>
    <ul class="clean">
      <li>场所名词、方位词 + 移动类动词（가다／오다）：移动方向，“往……”。</li>
      <li>一般名词 + 动作类动词：手段或工具，“用……”。</li>
      <li>一般名词 + 动作类动词：身份或角色，“以／作为……”。</li>
      <li>一般名词 + 变化／转换类动词（바꾸다）：转换后的结果，“把……转换成……”。</li>
    </ul>
    <div class="formula">名词无收音或收音为 ㄹ + 로　｜　名词有收音 + 으로</div>
    ${lessonGroupHTML('12.02 문법예문', '方向：往……', s => /으로 갑니다|로 갑니다|어디로/.test(s.ko))}
    ${lessonGroupHTML('12.02 문법예문', '手段／工具：用……', s => /나무로|펜으로|지하철로 출근/.test(s.ko))}
    ${lessonGroupHTML('12.02 문법예문', '身份／角色：以／作为……', s => /대표로|선생님으로|친구로/.test(s.ko))}
    ${lessonGroupHTML('12.02 문법예문', '变化／转换结果：把……转换成……', s => /얼음으로|한국돈으로 바꿨/.test(s.ko))}
    <div class="tjm-errata"><b>课件核对</b>${LESSON_1202_CORRECTIONS.map(([old, correct, why]) =>
      `<p><b>${esc(old)}</b> → <b>${esc(correct)}</b>：${esc(why)}</p>`).join('')}</div>`;

  appendToExistingKnowledgeCard(
    /3\.2(?:\s|$)|助词系统|地点助词|场所助词/i,
    lessonBlock('2026.12.02-particle-ro', '方位名词 / -(으)로',
      '方位名词与助词 -(으)로：方向、手段、身份、转换',
      '将 12.02 课件的方位名词表与 -(으)로 四种用法并入原有助词系统。',
      particleBody),
    '2026.12.02-particle-ro',
    /语法|助词|句子结构/i
  );

  const endingBody = `
    <p class="tjm-lesson-caption">正式场合命令句：动词词干有收音 + 으십시오，无收音 + 십시오；否定用 지 마십시오。共动句：有收音 + 읍시다，无收音或收音为 ㄹ + ㅂ시다；否定用 지 맙시다。</p>
    <div class="table-wrap"><table><thead><tr><th>句式</th><th>肯定</th><th>否定</th></tr></thead><tbody>
      <tr><td>陈述／疑问（名词）</td><td class="ko">입니다／입니까?</td><td class="ko">이／가 아닙니다／아닙니까?</td></tr>
      <tr><td>陈述／疑问（动词·形容词）</td><td class="ko">ㅂ니다／습니까?（无收音）<br>습니다／습니까?（有收音）</td><td class="ko">안／못 + V<br>V + 지 않습니다／못합니다</td></tr>
      <tr><td>命令句</td><td class="ko">V + 십시오／으십시오</td><td class="ko">V + 지 마십시오</td></tr>
      <tr><td>共动句</td><td class="ko">V + ㅂ시다／읍시다</td><td class="ko">V + 지 맙시다</td></tr>
    </tbody></table></div>
    <p class="tjm-lesson-caption">收音为 ㄹ 的动词在 십시오／ㅂ시다 前脱落 ㄹ：놀다 → 노십시오、놉시다；만들다 → 만드십시오、만듭시다。</p>
    ${lessonGroupHTML('12.02 문법예문', '命令句：请……', s => /(찍|가|먹|만드|타|노)(으)?십시오/.test(s.ko) && !/마십시오/.test(s.ko))}
    ${lessonGroupHTML('12.02 문법예문', '命令句否定：请别……', s => /마십시오/.test(s.ko))}
    ${lessonGroupHTML('12.02 문법예문', '共动句：一起……吧', s => /(읍시다|만납시다|만듭시다|탑시다|놉시다|봅시다|합시다)/.test(s.ko) && !/맙시다/.test(s.ko))}
    ${lessonGroupHTML('12.02 문법예문', '共动句否定：我们别……吧', s => /맙시다/.test(s.ko))}`;

  appendToExistingKnowledgeCard(
    /3\.5(?:\s|$)|词干.*语尾|语尾.*句子类型|形容词谓语/i,
    lessonBlock('2026.12.02-endings', '命令句 / 共动句',
      '命令句、共动句与正式终结语尾总结',
      '将 12.02 课件的命令句、共动句及否定形式并入原有词干、语尾与句子类型知识点。',
      endingBody),
    '2026.12.02-endings',
    /语法|谓语|句子结构/i
  );

  const dialogueBody = [
    lessonGroupHTML('12.02 대화1', '对话1：去哪里、怎么去'),
    lessonGroupHTML('12.02 대화2', '对话2：命令、共动与否定'),
  ].join('');
  const dialogueBlock = dialogueCard('2026.12.02-dialogues',
    '文件名日期 2026.12.02 | 对话1—2',
    '4.10',
    '移动方向、手段与命令／共动（2026.12.02 对话1—2）',
    '对话2 与 11.25 上课 PPT 末尾的선생님／민수对话相同，这里按 12.02 课件完整收录一次。',
    dialogueBody);
  const dialogueChapter = KB_CHAPTERS.find(c => c.id === 'dialogues');
  if (dialogueChapter && !dialogueChapter.html.includes('data-tjm-lesson="2026.12.02-dialogues"')) {
    dialogueChapter.html += dialogueBlock;
    report['2026.12.02-dialogues'] = 'appended:dialogues';
  } else {
    report['2026.12.02-dialogues'] = dialogueChapter ? 'already-present' : 'target-not-found';
  }

  const sourceBlock = `
    <div class="tjm-lesson-block" data-tjm-lesson="2026.12.02-sources">
      ${sourceLabel('资料清单')}
      <div class="source"><b>4. 第四次课.pdf</b><span>方位名词、-(으)로 用法、命令句／共动句及否定、正式终结语尾总结、对话1—2</span></div>
    </div>`;
  const sourceChapter = KB_REFERENCE.find(c => c.id === 'sources');
  if (sourceChapter && !sourceChapter.html.includes('data-tjm-lesson="2026.12.02-sources"')) {
    sourceChapter.html += sourceBlock;
    report['2026.12.02-sources'] = 'appended:sources';
  } else {
    report['2026.12.02-sources'] = sourceChapter ? 'already-present' : 'target-not-found';
  }

  report.totalVocabulary = LESSON_1202_WORDS.length;
  report.totalSentences = LESSON_1202_SENTENCES.length;
  report.chapterCountAfterMerge = KB_CHAPTERS.length;

  if (currentView === 'knowledge') renderKnowledge();
  else if (currentView === 'reference') renderReference();
})();
