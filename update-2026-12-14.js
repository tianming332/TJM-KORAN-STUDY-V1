// 将四份补充课件并入既有知识点、阅读和练习章节。
(() => {
  const grammar = KB_CHAPTERS.find(chapter => chapter.id === 'grammar');
  const grammarPage = new DOMParser().parseFromString(grammar.html, 'text/html');

  function block(id, source, title, body) {
    return `<div class="tjm-lesson-block" data-tjm-lesson="supplement-${id}">
      <div class="tjm-source-label">${source}</div><h4>${title}</h4>${body}</div>`;
  }

  function addToGrammar(section, id, source, title, body) {
    const heading = [...grammarPage.querySelectorAll('.card > h3')]
      .find(element => element.textContent.startsWith(section + ' '));
    heading.closest('.card').insertAdjacentHTML('beforeend', block(id, source, title, body));
  }

  function examples(source) {
    // 读取未去重的课件数据，以便不同原文中的同一句仍能在各自的阅读卡显示。
    return RAW_SENTENCES.filter(sentence => sentence.src === source).map(sentence =>
      `<div class="tjm-lesson-sent">${sentence.sp ? `<b>${esc(sentence.sp)}</b>` : ''}
        ${glossHTML({ ...sentence, id: 's:' + sentence.ko, chunks: sentence.ko.split(/\s+/) }, false)}
        <div class="sent-zh">${esc(sentence.zh)}</div></div>`
    ).join('');
  }

  function table(headers, rows) {
    return `<div class="table-wrap"><table><thead><tr>${headers.map(value =>
      `<th>${esc(value)}</th>`).join('')}</tr></thead><tbody>${rows.map(row =>
      `<tr>${row.map(value => `<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  const sinoDigits = ['영／공', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const nativeNumbers = '하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열'.split(' ');
  const nativeTens = '스물 서른 마흔 쉰 예순 일흔 여든 아흔'.split(' ');
  const numbers = [
    ['0–9', sinoDigits.join(' · '), '—'],
    ['1–10', '일 · 이 · 삼 · 사 · 오 · 육 · 칠 · 팔 · 구 · 십', nativeNumbers.join(' · ')],
    ['11–19', nativeNumbers.slice(0, 9).map((_, i) => '십' + sinoDigits[i + 1]).join(' · '),
      nativeNumbers.slice(0, 9).map(word => '열' + word).join(' · ')],
    ['20、30…90', sinoDigits.slice(2).map(word => word + '십').join(' · '), nativeTens.join(' · ')],
    ['100、200…900', ['백', ...sinoDigits.slice(2).map(word => word + '백')].join(' · '), '—'],
  ];
  addToGrammar('3.6', 'numbers', '12.08 与 12.16 第4–5页 · 第五次课第2–7页', '家人称谓、数词与量词', `
    <p>형／누나 是男性对哥哥／姐姐的称呼，오빠／언니 是女性用法。남동생／여동생 分别指弟弟／妹妹。祖父母用 할아버지／할머니，外祖父母用 외할아버지／외할머니。</p>
    ${table(['数字', '汉字数词', '固有数词'], numbers)}
    <p>月份、日期、电话号码、分钟、秒、价格、楼层和小数通常用汉字数词。月份从 일월 到 십이월，六月和十月读 유월、시월。时长用 개월，例如 육 개월。百位数读 백，101 读 백일，110 读 백십，315 读 삼백십오，305 读 삼백오。</p>
    <p>固有数词常与量词搭配，例如 명（人）、분（位）、개（个）、권（本）、장（张）、병（瓶）、잔（杯）、그릇（碗）、살（岁）、마리（只）、상자／박스（箱）、시（点）。하나、둘、셋、넷、스물 在量词前变为 한、두、세、네、스무。</p>
    ${examples('第5课 数词与助词')}`);
  addToGrammar('3.6', '1216-counters', '2026.12.16 课件第3页', '日期、时间、年龄与量词例句', `
    <p>整点、人数和一般计数常用固有数词，如 세 시、두 명、두 번；分钟、秒、日期和年份常用汉字数词，如 삼십 분、십 초、삼 년。年龄可用 서른세 살 或 삼십삼 세，询问长辈年龄可用 연세。</p>
    <p class="muted small">课件中的 년세 修订为 연세，第2页的 카페어서 修订为 카페에서。</p>
    ${examples('12.16 数词与量词')}`);
  addToGrammar('3.2', 'particles', '第五次课第8–9页 · 基础韩语第6次课', '所属、添意与并列助词', `
    ${table(['形式', '用法', '示例'], [
      ['의', '所属；나의／저의／너의 可缩为 내／제／네', '제 친구'],
      ['도／만', '也／只；在主语或宾语位置常替代 이／가、을／를', '여동생도／한 명만'],
      ['처럼／보다', '像……一样／比……', '꽃처럼 예뻐요／꽃보다 예뻐요'],
      ['부터／까지', '起点／终点；地点起点常用 에서', '일곱 시부터 네 시까지／학교까지'],
      ['마다', '每……', '학생마다'],
      ['와／과 · 하고 · (이)랑', '并列或共同动作。无收音接 와／랑，有收音接 과／이랑；하고 通用。后两组较常用于口语。', '친구와 같이／가족하고／동생이랑'],
    ])}`);
  addToGrammar('3.5', 'endings', '基础韩语第6–10次课汇编，第2–3、10–21、26–32、35–48页', '词形变化、口语语尾、敬语与请求', `
    ${table(['项目', '接续与用法', '例子'], [
      ['ㄹ 脱落', 'ㄹ 词干接 ㄴ、ㅂ、ㅅ 开头等形式时常脱落', '살다 → 삽니다／사세요；만들다 → 만듭니다'],
      ['ㅡ 脱落', '接 아／어 时，末音节 ㅡ 脱落。前一音节为 ㅏ／ㅗ 时接 아，其余或单音节接 어', '바쁘다 → 바빠요；예쁘다 → 예뻐요；쓰다 → 써요'],
      ['ㄷ／ㅂ 不规则', '部分 ㄷ 在元音开头的词尾前变 ㄹ；部分 ㅂ 变 우，돕다 等出现 와。닫다、입다 等规则变化', '듣다 → 들어요；쉽다 → 쉬워요；돕다 → 도와요'],
      ['-아／어／여요', '词干末元音 ㅏ／ㅗ 多接 아요，其余多接 어요，하다 → 해요', '가요、와요、먹어요、해요'],
      ['-았／었／였-', '过去标记可接 어요 或 습니다；名词有收音用 이었어요，无收音可缩为 였어요', '갔어요／갔습니다；학생이었어요／의사였어요'],
      ['-(으)시-', '尊敬句子主语，可与 께서 搭配', '바쁘십니다；선생님이십니다'],
      ['敬语动词', '있다 → 계시다（在）；자다 → 주무시다；먹다 → 드시다／잡수시다；말하다 → 말씀하시다', '안녕히 주무세요'],
      ['-(으)세요／-지 마세요', '口语敬语陈述、询问或请求；否定命令用 -지 마세요', '앉으세요／사진을 찍지 마세요'],
      ['같이 -아／어／여요、-(으)시지요', '一起做某事的建议；否定用 -지 말아요', '같이 가요／같이 가시지요／가지 말아요'],
      ['-군요／-네요', '表示新发现、感叹或确认。动词现在时常用 -는군요，形容词用 -군요；-네요 可接动词或形容词词干', '하는군요／예쁘군요／하네요／예쁘네요'],
      ['-겠-', '第一人称陈述表意愿，第二人称疑问询问意愿，也可表示推测', '먹겠습니다／뭐 하겠어요?／비가 오겠습니다'],
      ['-아／어／여 주다', '为他人做某事；주세요／주십시오 请求，주시겠어요? 委婉询问，드리다 向受尊敬者提供帮助', '읽어 주세요／읽어 주시겠어요?／읽어 드릴까요?'],
    ])}${examples('第6–10课 语法例句')}`);
  addToGrammar('3.5', 'connectors', '研究生韩语第十一次课第2–11、13–19页', '连接副词、连接语尾与惯用型', `
    <p>连接副词通常承接前一句；连接语尾把前后分句连成一句。根据要表达的关系选用形式。</p>
    ${table(['关系', '连接副词', '接续形式与要点'], [
      ['并列／先后', '그리고', '-고 可并列，也可叙述动作先后'],
      ['因果／先后', '그래서', '-아／어／여서；名词用 (이)라서，否定用 아니라서'],
      ['理由或判断依据', '그러니까', '-(으)니까；名词用 (이)니까，可为建议、命令提供理由'],
      ['背景或轻转折', '그런데', '动词、있다／없다 用 -는데；形容词用 -(으)ㄴ데；名词用 -인데'],
      ['转折', '하지만', '-지만；名词接 -(이)지만'],
      ['让步', '그래도', '-아／어／여도；名词用 -(이)라도'],
      ['假设', '그러면', '-(으)면；名词用 -(이)면，否定用 아니면'],
      ['选择', '—', '名词接 -(이)나，动词或形容词接 -거나'],
      ['必要条件', '그래야', '-아／어／여야，只有……才……'],
      ['目的', '—', '-(으)러 后常接 가다／오다 等移动动词；-(으)려고 表意图，后项不限于移动'],
      ['愿望', '—', '-고 싶다；描述第三者的愿望常用 -고 싶어하다'],
      ['进行', '—', '-고 있다；主语敬语用 -고 계시다'],
      ['能力／许可／可能性', '—', '-(으)ㄹ 수 있다／없다'],
      ['义务／必要', '—', '-아／어／여야 하다／되다，两种形式都可表达“必须、得”'],
    ])}
    <p class="muted small">课件核对：南京转折例句补回 크지만；“雨伞”改为 우산；-(으)면 的午饭例句按假设翻译。</p>
    ${examples('第11课 语法例句')}`);
  grammar.html = grammarPage.body.innerHTML;

  const readings = [
    ['12.08 / 第5课 短文', '自我介绍', '12.08 第2页 · 第五次课第10页'],
    ['第6课 文章1', '和朋友一起出门', '基础韩语汇编第8页 · 12.16 第2页'],
    ['第7课 文章1', '和朋友一起出门：口语现在时', '基础韩语汇编第22页'],
    ['第7课 文章2', '和朋友一起出门：正式与口语过去时', '基础韩语汇编第23页'],
    ['第7课 文章3', '昨天做了什么', '基础韩语汇编第24页'],
    ['第11课 文章1', '周末去公园', '研究生韩语第十一次课第12页'],
    ['第11课 文章2', '准备考试与旅行', '研究生韩语第十一次课第20页'],
  ];
  const dialogues = KB_CHAPTERS.find(chapter => chapter.id === 'dialogues');
  dialogues.html += readings.map(([group, title, source], i) =>
    `<div class="card" data-tjm-lesson="supplement-reading-${i + 1}">
      <div class="lesson-head"><h3>4.${i + 11} ${title}</h3><span class="lesson-date">${source}</span></div>
      ${examples(group)}
      ${i === 3 ? '<p class="muted small">末句正式体见第6课文章1：오늘은 친구와 함께 즐겁게 놀았습니다.</p>' : ''}
    </div>`).join('');

  const practice = KB_CHAPTERS.find(chapter => chapter.id === 'practice');
  practice.html += block('practice', '基础韩语汇编第3、21、33–34页', '词形变化与 -(으)세요 练习', `
    <p>练习变形：달다、살다、알다、열다、놀다、만들다。用正式体、口语体各写现在和过去形式：가다、오다、같다、쉬다、마시다、먹다、서다、앉다、기다리다、하다、공부하다、청소하다。</p>
    <p>改成 -(으)세요。例：선생님이 한국말을 가르칩니다. → 선생님께서 한국말을 가르치세요.</p>
    <ol class="clean"><li>어머니가 불고기를 만듭니다.</li><li>어디에 갑니까?</li><li>내일 무엇을 합니까?</li><li>어서 오십시오.</li><li>안녕히 주무십시오.</li></ol>
    <p>补全对话。例：누가 집에 계세요? → 어머니께서 계세요.</p>
    <ol class="clean"><li>아버지께서 무엇을 하세요?</li><li>선생님은 학교에 언제 오세요?</li><li>배가 고파요.</li><li>다리가 아파요.</li></ol>`);

  const references = KB_REFERENCE.find(chapter => chapter.id === 'sources');
  references.html += block('sources', '补充课件', '资料来源', `
    <div class="source"><b>2026.12.16종합한국어.pdf</b><span>和朋友一起出门、词汇与量词例句、汉字数词与固有数词</span></div>
    <div class="source"><b>2026.12.08종합한국어(1).pdf</b><span>自我介绍、27 个单词、汉字与固有数词</span></div>
    <div class="source"><b>第五次课(1).pdf</b><span>家人称谓、数词、量词、所有格与添意助词</span></div>
    <div class="source"><b>基础韩语（6-10次课）(1).pdf</b><span>并列助词、词形变化、口语及过去时、敬语和请求。第42页标为第九次课，文件中无独立的第十次课标题。</span></div>
    <div class="source"><b>研究生韩语-第十一次课(1).pdf</b><span>课件封面日期 2025年12月24日；连接形式、惯用型、两篇会话</span></div>`);

  if (currentView === 'knowledge') renderKnowledge();
  else if (currentView === 'reference') renderReference();
})();

