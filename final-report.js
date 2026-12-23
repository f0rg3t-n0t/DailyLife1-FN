function loadFinalReport() {
  document.body.innerHTML = '';

  document.getElementById('final-report-style')?.remove();

  const style = document.createElement('style');
  style.id = 'final-report-style';
  style.textContent = `
    .report-details {
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.45s ease;
    }

    .report-progress-track {
      height: 4px;
      overflow: hidden;
      margin: 8px 0 22px;
      background: #dedede;
      border-radius: 3px;
    }

    .report-progress-fill {
      width: 0;
      height: 100%;
      background: #DA0202;
      border-radius: 3px;
      transition: width 3.2s linear;
    }

    .report-data-divider {
      height: 0;
      margin: 8px 0 18px;
      border: 0;
      border-top: 1px solid #dedede;
    }

    .report-finding {
      position: relative;
      min-height: 1.8em;
      margin-bottom: 9px;
      font-size: 0.95em;
      text-align: left;
      font-style: italic;
      white-space: pre-wrap;
    }

    .report-ghost {
      position: absolute;
      inset: 0;
      z-index: 0;
      color: rgba(218, 2, 2, 0.4);
      white-space: pre-wrap;
      pointer-events: none;
    }

    .report-typed {
      position: relative;
      z-index: 1;
      white-space: pre-wrap;
    }

    .final-cursor {
      position: relative;
      z-index: 2;
      margin-left: 2px;
      color: #DA0202;
      font-weight: bold;
      animation: blink-final 0.8s step-end infinite;
    }

    @keyframes blink-final {
      from, to { opacity: 1; }
      50% { opacity: 0; }
    }

    @media (max-width: 740px) {
      #final-report {
        width: calc(100% - 32px);
        margin: 32px auto !important;
        padding: 1.5em !important;
      }
    }
  `;
  document.head.appendChild(style);

  const div = document.createElement('div');
  div.id = 'final-report';
  div.className = 'fade-in';
  div.style = `
    box-sizing: border-box;
    width: calc(100% - 32px);
    max-width: 700px;
    margin: 100px auto;
    background: white;
    border: 3px solid #DA0202;
    border-radius: 10px;
    color: black;
    padding: 2em;
    font-family: 'Noto Sans KR', sans-serif;
    line-height: 1.8;
    text-align: left;
    position: relative;
  `;

  const content = document.createElement('div');

  const status = document.createElement('p');
  status.textContent =
    `초세계급 ${currentUser.class} 님이 조사를 완료하였습니다…`;
  status.style = `
    margin: 0 0 4px;
    color: #DA0202;
    font-style: italic;
  `;
  content.appendChild(status);

  const saving = document.createElement('p');
  saving.textContent = '조사 결과 저장 중…';
  saving.style = `
    margin: 0;
    color: #DA0202;
    font-style: italic;
  `;
  content.appendChild(saving);

  const progressTrack = document.createElement('div');
  progressTrack.className = 'report-progress-track';
  progressTrack.setAttribute('aria-label', '조사 결과 저장 중');

  const progressFill = document.createElement('div');
  progressFill.className = 'report-progress-fill';
  progressTrack.appendChild(progressFill);
  content.appendChild(progressTrack);

  const details = document.createElement('div');
  details.className = 'report-details';

  function addDataLine(text, extraStyle = '') {
    const line = document.createElement('p');
    line.textContent = text;
    line.style = `
      margin: 0 0 7px;
      color: black;
      ${extraStyle}
    `;
    details.appendChild(line);
  }

  addDataLine(
    `User ID : ${currentUser.id}`,
    `font-family: monospace;`
  );

  addDataLine(
    `STR ${currentUser.STR}   INT ${currentUser.INT}   OBS ${currentUser.OBS}   POW ${currentUser.POW}   LUC ${currentUser.LUC}`,
    `font-family: monospace;`
  );

  addDataLine(
    `Coin : ${currentUser.coin}`,
    `font-family: monospace; margin-bottom: 0;`
  );

  const dataDivider = document.createElement('hr');
  dataDivider.className = 'report-data-divider';
  details.appendChild(dataDivider);

  const findings = [];

  if (currentUser.key === 1) {
    findings.push('손끝에 미세하게 꽃향기가 남아 있다 …');
  }

  if (currentUser.chingu === true) {
    findings.push('모두와 친구가 될 수 있을 것 같은 기분이 들었다 …');
  }

  if (currentUser.gumgo === true) {
    findings.push('금고에서 친구 신청서를 얻었다 …');
  }

  if (currentUser.notasad === true) {
    findings.push('공증인을 풀죽게 만들었다 …');
  }

  if (currentUser.notary5 === true) {
    findings.push('공증인이 낸 퀴즈를 맞혔다 …');
  }

  if (currentUser.hotmuffin === true) {
    findings.push('‘따끈따끈한 머핀’ 을 획득했다. 선물할 시 상대의 호감도에 +1 …');
  }

  if (currentUser.americano === true) {
    findings.push('‘5샷 아메리카노’ 을 획득했다. 선물할 시 상대의 호감도에 +2 또는 -2 (랜덤) …');
  }

  if (currentUser.post) {
    findings.push(`${currentUser.post} 앞으로의 길을 이끌어 줄 것 같다 …`);
  }

  if (currentUser.futureletter) {
    findings.push(`미래의 나에게 보낸 편지: “${currentUser.futureletter}” …`);
  }

  if (currentUser.gongmo && currentUser.gongmo.length > 0) {
    findings.push(`"${currentUser.gongmo}"(으)로 랜덤 메뉴 공모전에 참여했다 …`);
  }

  const findingElements = findings.map(() => {
    const line = document.createElement('div');
    line.className = 'report-finding';
    details.appendChild(line);
    return line;
  });

  const footer = document.createElement('p');
  footer.textContent =
    '본 페이지를 스크린샷하여 총괄계 DM으로 제출하면 조사 완료 처리됩니다.';
  footer.style = `
    margin: 22px 0 0;
    color: #888;
    font-size: 0.85em;
    text-align: right;
  `;
  details.appendChild(footer);

  content.appendChild(details);
  div.appendChild(content);
  document.body.appendChild(div);

  function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function typeFinding(line, text) {
    line.replaceChildren();

    const ghost = document.createElement('span');
    ghost.className = 'report-ghost';

    const typed = document.createElement('span');
    typed.className = 'report-typed';

    const cursor = document.createElement('span');
    cursor.className = 'final-cursor';
    cursor.textContent = '▋';

    line.append(ghost, typed, cursor);

    const ghostText =
      "404 Not Found: The page you're looking for doesn't exist...";
    const ghostChars = Array.from(ghostText);

    const ghostAnimation = (async () => {
      const ghostNodes = [];

      for (const char of ghostChars) {
        const node = document.createElement('span');
        node.textContent = char;
        ghost.appendChild(node);
        ghostNodes.push(node);

        ghostNodes.forEach((ghostNode, index) => {
          const age = ghostNodes.length - index;
          ghostNode.style.opacity =
            Math.max(0, (6 - age) / 6).toFixed(2);
        });

        await wait(45);
      }

      ghost.style.transition = 'opacity 0.25s ease';
      ghost.style.opacity = '0';
      await wait(260);
      ghost.remove();
    })();

    await wait(220);

    for (const char of Array.from(text)) {
      typed.textContent += char;
      await wait(55);
    }

    cursor.remove();
    await ghostAnimation;
  }

  async function showReport() {
    await new Promise(resolve => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });

    progressFill.style.width = '100%';
    await wait(3250);

    details.style.visibility = 'visible';
    details.style.opacity = '1';
    await wait(450);

    for (let i = 0; i < findingElements.length; i++) {
      await typeFinding(findingElements[i], findings[i]);
      await wait(250);
    }
  }

  showReport();
}
