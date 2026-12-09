import { projects } from './projects'

export interface Chapter {
  no: string
  path: string
  title: string
  desc: string
}

export const chapters: Chapter[] = [
  { no: '01', path: '/', title: '소개', desc: '어떤 사람인지' },
  {
    no: '02',
    path: '/projects',
    title: '프로젝트',
    desc: projects.map((p) => p.title).join(', '),
  },
  { no: '03', path: '/skills', title: '기술', desc: 'AI로 개발하는 방식과 만들 때 쓴 기술' },
  { no: '04', path: '/letter', title: '자기소개서', desc: '인턴으로 일하며 겪은 세 가지 일' },
  { no: '05', path: '/info', title: '기본 정보', desc: '학력, 병역, 자격증, 연락처' },
]

export const getChapter = (path: string) => chapters.find((c) => c.path === path)!
