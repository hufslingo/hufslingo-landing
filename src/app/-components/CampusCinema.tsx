'use client';

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties } from 'react';
import { Heading } from '@/components/ui/primitives/Heading';
import * as styles from './CampusCinema.css';

const scenes = [
  {
    id: 'entrance',
    label: '입학',
    title: '외대에서,\n새로운 언어를 만났다.',
    alt: '한국외대 서울캠퍼스 본관 앞에서 학생증을 든 신입생',
    focus: '41%',
  },
  {
    id: 'career',
    label: '진로',
    title: '언어를 따라 넓어진 세상에는\n또 다른 꿈도 있었다.',
    motto: 'Come to HUFS, Meet the World.',
    alt: '코드 편집기 옆에서 실행되는 앱을 바라보는 학생',
    focus: '68%',
  },
  {
    id: 'project',
    label: '프로젝트',
    title: '저마다의 꿈을 찾아,\n배우고 만들고 부딪혔다.',
    alt: '두 모니터 앞에 앉아 프로젝트 코드를 작성하는 학생',
    focus: '46%',
  },
  {
    id: 'exam',
    label: '졸업 직전',
    title: '졸업을 앞둔 어느 날,\n전공 언어 시험 공지가 떴다.',
    alt: '학과 게시판에서 시험 일정을 발견한 학생',
    focus: '63%',
  },
  {
    id: 'night',
    label: '그날 밤',
    title: '“이 문법, 배웠는데…\n뭐였더라?”',
    alt: '늦은 밤 문법책과 빈 노트를 펼쳐 놓고 턱을 괸 학생',
    focus: '52%',
  },
];

/** 입학부터 졸업시험까지 다섯 장면을 스크롤 진행도에 맞춰 보여준다. */
export function CampusCinema() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;

    if (!root) return;
    const stage = root.querySelector<HTMLElement>('[data-stage]')!;

    const motion = window.matchMedia(
      '(prefers-reduced-motion: no-preference) and (min-height: 440px)'
    );

    let frame = 0;
    let previous = -1;
    const panels = Array.from(stage.querySelectorAll<HTMLElement>('figure'));
    const markers = Array.from(stage.querySelectorAll<HTMLElement>('li'));

    function draw() {
      frame = 0;
      if (!root || !motion.matches) return;
      // 모바일 주소창에 따라 변하는 뷰포트 높이 대신 실제 고정 위치를 기준으로 계산한다.
      const stickyTop = parseFloat(getComputedStyle(stage).top);

      const fraction = Math.max(
        0,
        Math.min(
          1,
          (stickyTop - root.getBoundingClientRect().top) /
            (root.offsetHeight - stage.offsetHeight)
        )
      );

      const progress = fraction * (scenes.length - 0.35);

      if (progress === previous) return;
      previous = progress;
      const active = Math.min(scenes.length - 1, Math.floor(progress + 0.11));

      panels.forEach((panel, i) => {
        const reveal =
          i === 0 ? 1 : Math.max(0, Math.min(1, (progress - i + 0.32) / 0.32));

        const local = Math.max(0, Math.min(1, progress - i + 0.25));

        panel.style.setProperty('--cut', `${100 - 100 * reveal}%`);
        panel.style.setProperty('--shift', `${(local - 0.5) * 2.5}%`);
        panel.style.setProperty('--zoom', String(1.05 + local * 0.045));
        panel.toggleAttribute('data-current', i === active);
        markers[i].toggleAttribute('data-reached', i <= active);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function configure() {
      root?.toggleAttribute('data-motion', motion.matches);
      previous = -1;
      if (motion.matches) {
        draw();
        window.addEventListener('scroll', schedule, { passive: true });
      } else window.removeEventListener('scroll', schedule);
    }

    configure();
    motion.addEventListener('change', configure);
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);

    observer.observe(document.body);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', configure);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id='campus-cinema'
      ref={section}
      aria-label='시작 배경 · 저마다의 꿈'
      className={styles.chapter}>
      <div
        data-stage=''
        className={styles.stage}>
        {scenes.map(({ id, label, title, motto, alt, focus }) => (
          <figure
            key={id}
            className={styles.panel}
            style={{ '--focus': focus } as CSSProperties}>
            <div className={styles.art}>
              <Image
                src={`/campus/story/${id}.webp`}
                alt={alt}
                width={621}
                height={412}
              />
            </div>
            <figcaption className={styles.caption}>
              <span className={styles.label}>{label}</span>
              {motto && (
                <span
                  className={styles.motto}
                  lang='en'>
                  {motto}
                </span>
              )}
              <Heading
                level={2}
                className={styles.title}>
                {title}
              </Heading>
            </figcaption>
          </figure>
        ))}
        <ol
          className={styles.markers}
          aria-hidden='true'>
          {scenes.map(({ id, label }) => (
            <li key={id}>{label}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
