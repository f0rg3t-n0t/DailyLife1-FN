function loadFinalReport() {
  document.body.innerHTML = '';
  document.body.style.cssText = `
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    background: #f5f5f5;
    color: #333;
    font-family: 'Noto Sans KR', sans-serif;
  `;

  document.getElementById('final-report-style')?.remove();

  const style = document.createElement('style');
  style.id = 'final-report-style';
  style.textContent = `
    #final-report {
      box-sizing: border-box;
      width: 90%;
      max-width: 420px;
      overflow: hidden;
      background: #fafafa;
      border: 1px solid #b5b5b5;
      border-radius: 12px;
      box-shadow:
        0 4px 8px rgba(0, 0, 0, .06),
        0 16px 35px rgba(0, 0, 0, .15);
      animation: loginFloat 1.5s cubic-bezier(.16, 1, .3, 1) both;
    }

    .report-header {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      padding: 8px 14px;
      background: #eaeaea;
    }

    .report-close {
      position: relative;
      display: block;
      width: 24px;
      height: 24px;
      background: #DA0202;
      border-radius: 5px;
    }

    .report-close::before,
    .report-close::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      width: 14px;
      height: 2.8px;
      background: white;
      border-radius: 1px;
      transform: translate(-50%, -50%) rotate(45deg);
    }

    .report-close::after {
      transform: translate(-50%, -50%) rotate(-45deg);
    }

    .report-divider {
      height: 1px;
      background: #ccc;
    }

    .report-content {
      padding: 26px 23px 28px;
      color: #333;
      font-size: 13px;
      line-height: 1.8;
      text-align: left;
    }

    .report-status {
      min-height: 24px;
      margin: 0 0 3px;
      color: #DA0202;
      font-style: italic;
    }

    .report-saving {
      min-height: 24px;
      margin: 0 0 0;
      color: #808080;
      font-family: monospace;
      font-style: italic;
    }

    .report-progress-track {
      height: 4px;
      overflow: hidden;
      margin: 8px 0 20px;
      background: #dedede;
      border-radius: 3px;
    }

    .report-progress-fill {
      width: 0;
      height: 100%;
      background: #DA0202;
      border-radius: 3px;
      transition: width 3.2s ease-in-out;
    }

    .report-details {
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.45s ease;
    }

    .report-section-label {
      margin: 0 0 7px;
      color: #DA0202;
      font-size: 11px;
      font-weight: bold;
      letter-spacing: .7px;
    }

    .report-data-line {
      margin: 0 0 7px;
      color: #333;
      font-family: monospace;
      font-size: 12px;
      overflow-wrap: anywhere;
    }

    .report-stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px 12px;
      margin: 8px 0 12px;
      font-family: monospace;
      font-size: 12px;
    }

    .report-stats span {
      white-space: nowrap;
    }

    .report-coin {
      margin: 0;
      padding-bottom: 10px;
      border-bottom: 1px solid #dedede;
      font-family: monospace;
      font-size: 12px;
    }

    .report-findings {
      display: grid;
      gap: 7px;
      margin: 16px 0 0;
      text-align: left;
    }

    .report-finding {
      position: relative;
      min-height: 1.8em;
      margin: 0;
      font-size: 0.95em;
      font-style: italic;
      text-align: left;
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

    .report-footer {
  margin: 22px 0 0;
  color: #888;
  font-size: 11px;
  text-align: right;
  opacity: 0;
  transition: opacity 0.45s ease;
}

    @keyframes loginFloat {
      from {
        opacity: 0;
        transform: translateY(18px);
        filter: blur(3px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
        filter: blur(0);
      }
    }

    @keyframes blink-final {
      from, to { opacity: 1; }
      50% { opacity: 0; }
    }

    @media (max-width: 420px) {
      .report-content {
        padding: 23px 18px 25px;
      }
    }
  `;
  document.head.appendChild(style);

  const div = document.createElement('div');
  div.id = 'final-report';

  const header = document.createElement('div');
  header.className = 'report-header';

  const closeMark = document.createElement('span');
  closeMark.className = 'report-close';
  closeMark.setAttribute('aria-hidden', 'true');
  header.appendChild(closeMark);

  const topDivider = document.createElement('div');
  topDivider.className = 'report-divider';

  const content = document.createElement('div');
  content.className = 'report-content';

  const status = document.createElement('p');
  status.className = 'report-status';
  status.textContent =
    `초세계급 ${currentUser.class} 님이 조사를 완료하였습니다…`;
  content.appendChild(status);

  const saving = document.createElement('p');
  saving.className = 'report-saving';
  saving.textContent = '조사 결과 저장 중…';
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

  const sectionLabel = document.createElement('p');
  sectionLabel.className = 'report-section-label';
  sectionLabel.textContent = '[ USER DATA ]';
  details.appendChild(sectionLabel);

  const userId = document.createElement('p');
  userId.className = 'report-data-line';
  userId.textContent = `User ID : ${currentUser.id}`;
  details.appendChild(userId);

  const stats = document.createElement('div');
  stats.className = 'report-stats';

  [
    `STR ${currentUser.STR}`,
    `INT ${currentUser.INT}`,
    `OBS ${currentUser.OBS}`,
    `POW ${currentUser.POW}`,
    `LUC ${currentUser.LUC}`
  ].forEach(value => {
    const item = document.createElement('span');
    item.textContent = value;
    stats.appendChild(item);
  });

  details.appendChild(stats);

  const coin = document.createElement('p');
  coin.className = 'report-coin';
  coin.textContent = `Coin : ${currentUser.coin}`;
  details.appendChild(coin);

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

  if (currentUser.notaquiz === true) {
    findings.push('공증인이 낸 퀴즈를 맞혔다 …');
  }

  if (currentUser.hotmuffin === true) {
    findings.push('‘따끈따끈한 머핀’ 을 획득했다. 선물할 시 상대의 호감도에 +1 …');
  }

  if (currentUser.americano === true) {
    findings.push('‘5샷 아메리카노’ 를 획득했다. 선물할 시 상대의 호감도에 +2 또는 -2 (랜덤) …');
  }

  if (currentUser.post) {
    findings.push(`${currentUser.post} 앞으로의 길을 이끌어 줄 것 같다 …`);
  }

  if (currentUser.futureletter) {
    findings.push(`미래의 나에게 보낸 편지: “${currentUser.futureletter}” …`);
  }

  if (currentUser.gongmo && currentUser.gongmo.length > 0) {
    findings.push(`"${currentUser.gongmo}"로 랜덤 메뉴 공모전에 참여했다 …`);
  }

  const findingsContainer = document.createElement('div');
  findingsContainer.className = 'report-findings';

  const findingElements = findings.map(() => {
    const line = document.createElement('div');
    line.className = 'report-finding';
    findingsContainer.appendChild(line);
    return line;
  });

  details.appendChild(findingsContainer);

  content.appendChild(details);
  div.append(header, topDivider, content);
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
const footer = document.createElement('p');
footer.className = 'report-footer';
footer.textContent =
  '본 페이지를 스크린샷하여 총괄계 DM으로 제출하면 조사 완료 처리됩니다.';
details.appendChild(footer);

requestAnimationFrame(() => {
  footer.style.opacity = '1';
});

  }

  showReport();
}
