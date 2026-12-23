import { useEffect, useRef, useState } from 'react';
import type { LocalizedText, PortfolioTrackData } from '../types/portfolio';
import { socialLinks } from '../data/portfolio';
import avatar from '../phil-avatar.png';

type Props = { track: PortfolioTrackData; t: (copy: LocalizedText) => string };

function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
}

function reply(question: string, { track, t }: Props) {
  const q = normalize(question);
  const projects = track.projectsSection.items;
  const project = projects.find(p => q.includes(normalize(p.name)) || q.includes(p.slug));
  if (project) return { body: t(project.summary), hash: 'projects/' + project.slug, label: project.name };
  if (/contact|connect|lien (he|lac)|ket noi|facebook|linkedin|zalo|email/.test(q))
    return { body: t(['Reach Phil directly via', 'Bạn có thể liên hệ trực tiếp với Phil qua']), social: true };
  if (/project|du an|work|san pham/.test(q))
    return { body: projects.map(p => p.name).join(' · '), hash: 'projects', label: t(['Explore projects', 'Xem các dự án']) };
  if (/background|experience|kinh nghiem|hanh trinh|hoc van/.test(q))
    return { body: track.experienceSection.items.map(i => t(i.organization) + ' — ' + t(i.title)).join('\n'), hash: 'experience', label: t(track.experienceSection.heading) };
  if (/skill|ky nang|expertise|marketing|cong nghe|\bai\b/.test(q))
    return { body: track.expertiseSection.items.map(i => t(i.title)).join('\n'), hash: 'expertise', label: t(['See skills', 'Xem kỹ năng']) };
  return { body: t(['I can help with projects, skills, experience or contact details. Try a project name like TISOBI.', 'Mình có thể giới thiệu dự án, kỹ năng, kinh nghiệm và cách liên hệ. Bạn thử nhập tên dự án như TISOBI nhé.']) };
}

export function Chat(props: Props) {
  const { t } = props;
  const panel = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [questions, setQuestions] = useState<string[]>([]);
  const title = t(['Portfolio assistant', 'Trợ lý portfolio']);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [questions]);
  function ask(value: string) {
    if (value.trim()) setQuestions(prev => [...prev.slice(-29), value.trim()]);
  }
  return <>
    <button className="chat-open" aria-label={title} aria-haspopup="dialog" onClick={() => panel.current?.showModal()}>
      <img src={avatar} alt="" width="58" height="58" />
    </button>
    <dialog ref={panel} className="chat" aria-label={title}>
      <div className="chat-box">
        <div className="chat-row"><img src={avatar} alt="" width="38" height="38" /><strong>{title}</strong>
          <button aria-label={t(['Close','Đóng'])} onClick={() => panel.current?.close()}>×</button>
        </div>
        <div className="chat-log" role="log" ref={log}>
          <div>{t(['Hi! This demo uses Phil’s portfolio. What would you like to know?', 'Chào bạn! Bản thử nghiệm này dùng thông tin trong portfolio của Phil. Bạn muốn tìm hiểu gì?'])}</div>
          {questions.map((q, i) => {
            const answer = reply(q, props);
            return <div key={i}>
              <div className="chat-question">{q}</div>
              {answer.body}
              {answer.social && socialLinks.map(s => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>)}
              {answer.hash && <a href={'#' + answer.hash} onClick={() => panel.current?.close()}>{answer.label} →</a>}
            </div>;
          })}
        </div>
        <div className="chat-options">
          {[t(['Projects','Dự án']), t(['Skills','Kỹ năng']), t(['Background','Hành trình']), t(['Contact','Liên hệ'])].map(s =>
            <button key={s} onClick={() => ask(s)}>{s}</button>)}
        </div>
        <form className="chat-row" onSubmit={event => {
          event.preventDefault();
          ask(String(new FormData(event.currentTarget).get('question')));
          event.currentTarget.reset();
        }}>
          <input name="question" required maxLength={300} aria-label={t(['Question','Câu hỏi'])} placeholder={t(['Ask about Phil…','Hỏi về Phil…'])} />
          <button>{t(['Send','Gửi'])}</button>
        </form>
      </div>
    </dialog>
  </>;
}
