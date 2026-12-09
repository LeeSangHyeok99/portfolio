// 03 기술 챕터 문구. 근거: 관심 분야와 성장 목표.txt, 예상과 다른 상황 경험 글,
// 문제를 발견하고 질문한 경험 글, key_website/portfolio-notes.md, projects.ts

export const skillsIntro = [
  'Four Pillars에서 처음 Claude Code를 써 봤습니다. 그 뒤로 다른 사람들이 만든 스킬과 에이전트를 가져와 써 보고, 직접 만들어 업무에도 썼습니다.',
  '세 프로젝트 모두 Claude Code나 Codex로 만들었습니다. 이 챕터에는 AI에게 일을 어떻게 맡기고 결과를 어떻게 확인했는지, 그리고 만들 때 쓴 기술을 정리했습니다.',
]

export const aiWays: { title: string; body: string }[] = [
  {
    title: '규칙을 문서로 정리해서 맡기기',
    body: '발간 규칙이 많아 사람이 외워서 맞추다 보니 실수가 계속 나왔습니다. 채널별 규칙과 리서처 9명의 필명을 문서로 정리하고, AI 에이전트가 이 문서를 읽고 글을 변환하게 했습니다. 이게 포맷 변환기의 시작이었습니다.',
  },
  {
    title: '반복되는 일은 스킬로 만들기',
    body: '차트 에이전트에는 범례, 축 라벨, 대소문자, 출처 표기 같은 디자인 규칙과 인포그래픽 기본 틀을 스킬로 만들어 넣었습니다. 매번 프롬프트로 설명하지 않아도 같은 규칙으로 차트가 나옵니다.',
  },
  {
    title: '데이터는 정해진 길로 가져오기',
    body: '차트 에이전트가 데이터 서비스에 바로 연결돼 있을 때는 같은 요청에도 결과가 매번 달랐고 토큰도 많이 들었습니다. 사수의 조언으로 소스마다 API 엔드포인트를 정해 두자, 같은 요청이면 같은 형태의 데이터가 나왔고 토큰 사용량은 약 30% 줄었습니다.',
  },
  {
    title: '결과는 따로 확인하기',
    body: 'AI가 끝냈다고 해도 확인하는 단계를 따로 둡니다. 차트 에이전트는 인포그래픽을 채운 뒤 글자가 겹치거나 잘린 곳이 없는지 점검하게 했고, 포맷 변환기에는 단위 테스트 124개를 두었습니다. 리소스 허브는 문제를 고칠 때마다 자동 테스트로 고치기 전에는 실패하고 고친 뒤에는 통과하는지 확인했습니다. AI가 낸 매출 수치가 제가 계산한 값과 완전히 달랐던 적도 있어서, 수치는 직접 다시 계산해 맞춰 봅니다.',
  },
  {
    title: 'AI와 역할 나누기',
    body: '리소스 허브는 Codex와 만들었습니다. 무엇을 만들지, 화면이 어떻게 움직여야 하는지, 언제 배포할지는 제가 정했고, 코드와 테스트 작성은 Codex가 맡았습니다. 직접 써 보며 찾은 문제는 다음 요구사항으로 다시 넘겼고, 배포는 자동으로 하지 않고 확인을 마친 뒤에 했습니다.',
  },
]

// where: 프로젝트 slug, 또는 'site'(이 포트폴리오 사이트)
export const stackGroups: { label: string; items: { name: string; where: string[] }[] }[] = [
  {
    label: 'AI 도구',
    items: [
      { name: 'Claude Code', where: ['chart-agent', 'format-converter', 'site'] },
      { name: 'Codex', where: ['resource-hub'] },
    ],
  },
  {
    label: '언어',
    items: [
      { name: 'Python', where: ['chart-agent', 'format-converter'] },
      { name: 'TypeScript', where: ['resource-hub', 'site'] },
    ],
  },
  {
    label: '화면',
    items: [
      { name: 'React, Vite', where: ['resource-hub', 'site'] },
      { name: 'PySide6', where: ['format-converter'] },
    ],
  },
  {
    label: '서버와 데이터',
    items: [
      { name: 'Fastify, Prisma, Supabase', where: ['resource-hub'] },
      { name: 'WebAuthn (패스키)', where: ['resource-hub'] },
      { name: 'Notion API', where: ['format-converter'] },
    ],
  },
  {
    label: '차트와 디자인',
    items: [{ name: 'matplotlib, SVG, Figma', where: ['chart-agent'] }],
  },
  {
    label: '배포',
    items: [
      { name: 'Render', where: ['resource-hub'] },
      { name: 'Vercel', where: ['site'] },
      { name: 'PyInstaller (macOS 앱)', where: ['format-converter'] },
    ],
  },
]
