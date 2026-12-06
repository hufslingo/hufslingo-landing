'use client';

import Image from 'next/image';
import { useEffect, useRef, type ReactNode } from 'react';
import { Heading } from '@/components/ui/primitives/Heading';
import * as styles from './CampusCinema.css';

const scenes = [
  {
    id: 'entrance',
    label: '입학',
    title: '외대에서,\n새로운 언어를 만났다.',
    alt: '한국외대 서울캠퍼스 본관 앞에서 학생증을 든 신입생',
  },
  {
    id: 'career',
    label: '진로',
    title: '언어를 따라 넓어진 세상에는\n또 다른 꿈도 있었다.',
    motto: 'Come to HUFS, Meet the World.',
    alt: '코드 편집기 옆에서 실행되는 앱을 바라보는 학생',
  },
  {
    id: 'project',
    label: '프로젝트',
    title: '저마다의 꿈을 찾아,\n배우고 만들고 부딪혔다.',
    alt: '두 모니터 앞에 앉아 프로젝트 코드를 작성하는 학생',
  },
  {
    id: 'exam',
    label: '졸업 직전',
    title: '졸업을 앞둔 어느 날,\n전공 언어 시험 공지가 떴다.',
    alt: '학과 게시판에서 시험 일정을 발견한 학생',
  },
  {
    id: 'night',
    label: '그날 밤',
    title: '“이 문법, 배웠는데…\n뭐였더라?”',
    alt: '늦은 밤 문법책과 빈 노트를 펼쳐 놓고 턱을 괸 학생',
  },
];

// 구간의 시작과 끝에서 속도를 0으로 맞춰 다음 동작과 부드럽게 잇는다.
function easeBetween(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));

  return t * t * (3 - 2 * t);
}

/** 입학부터 졸업시험까지 다섯 장면을 스크롤 진행도에 맞춰 보여준다. */
export function CampusCinema({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;

    if (!root) return;
    const stage = root.querySelector<HTMLElement>('[data-stage]')!;

    const motion = window.matchMedia(
      '(prefers-reduced-motion: no-preference) and (min-height: 440px)'
    );

    const mobile = window.matchMedia('(max-width: 700px)');
    const opening = stage.querySelector<HTMLElement>('[data-opening]')!;
    const card = opening.firstElementChild as HTMLElement;
    const film = stage.querySelector<HTMLElement>('[data-film]')!;
    const panels = Array.from(stage.querySelectorAll<HTMLElement>('figure'));
    const markers = Array.from(stage.querySelectorAll<HTMLElement>('li'));
    let frame = 0;
    let previousIntro = -1;
    let previousScene = -1;
    let start = 0;
    let height = 1;
    let storyDistance = 1;
    let scale = 1;
    let centerOffset = 0;
    let cardWidth = 1;
    let cardHeight = 1;
    let cardInset = 0;
    let cardRadius = 0;

    function draw() {
      frame = 0;
      if (!motion.matches) return;
      const distance = window.scrollY - start;
      const intro = Math.min(1, Math.max(0, distance / height));

      if (intro !== previousIntro) {
        // 모바일은 전체 화면 마스크를 다시 그리지 않고 첫 장면을 불투명도로 겹친다.
        if (!mobile.matches) {
          // 사진의 비율을 유지하며 카드 중심을 화면 중앙으로 옮긴다.
          const eased = easeBetween(intro, 0, 1);
          const zoom = 1 + (scale - 1) * eased;

          card.style.transform = `translateY(${centerOffset * eased}px) scale(${zoom})`;

          card.style.setProperty(
            '--hero-ink',
            String(1 - easeBetween(intro, 0.08, 0.46))
          );

          // 삽화의 노출 경계를 확대된 카드에 맞춰 마키와 바깥 여백은 섞이지 않게 한다.
          const halfGap = (height - cardHeight * zoom) / 2;
          const offset = centerOffset * (1 - eased);
          const side = cardInset - (cardWidth * (zoom - 1)) / 2;
          const radius = cardRadius * (1 - eased);

          card.style.borderRadius = `${radius}px`;

          film.style.clipPath =
            intro === 1
              ? 'none'
              : `inset(${halfGap - offset}px ${side}px ${halfGap + offset}px round ${radius * zoom}px)`;

          film.style.setProperty(
            '--arrival-ink',
            String(easeBetween(intro, 0.65, 1))
          );
        }

        film.style.opacity = String(easeBetween(intro, 0.28, 0.9));
        opening.toggleAttribute('data-finished', intro === 1);
        previousIntro = intro;
      }

      // 확대가 끝난 뒤에만 기존 다섯 컷의 진행도를 소비한다.
      const progress =
        Math.max(0, Math.min(1, (distance - height) / storyDistance)) *
        (scenes.length - 0.35);

      if (progress === previousScene) return;
      const active = Math.min(scenes.length - 1, Math.floor(progress + 0.11));

      panels.forEach((panel, i) => {
        // 이미 지나갔거나 아직 보이지 않는 장면의 합성 속성은 다시 쓰지 않는다.
        const local = Math.max(0, Math.min(1, progress - i + 0.32));

        if (
          previousScene >= 0 &&
          Math.max(0, Math.min(1, previousScene - i + 0.32)) === local &&
          panel.hasAttribute('data-current') === (i === active)
        )
          return;
        const reveal = i === 0 ? 1 : Math.min(1, local / 0.32);

        panel.style.setProperty('--cut', `${100 - 100 * reveal}%`);
        panel.style.setProperty('--shift', `${(local - 0.5) * 2.5}%`);
        panel.style.setProperty('--zoom', String(1.05 + local * 0.045));
        panel.toggleAttribute('data-current', i === active);
        markers[i].toggleAttribute('data-reached', i <= active);
      });

      previousScene = progress;
    }

    function measure() {
      if (!root || !motion.matches) return;
      // 레이아웃 측정은 크기가 바뀔 때만 하고 스크롤 프레임은 캐시한 치수를 쓴다.
      start = root.getBoundingClientRect().top + window.scrollY;
      height = stage.offsetHeight;
      storyDistance = Math.max(1, root.offsetHeight - 2 * height);

      cardWidth = card.offsetWidth;
      cardHeight = card.offsetHeight;
      cardInset = (stage.clientWidth - cardWidth) / 2;

      cardRadius = parseFloat(
        getComputedStyle(stage).getPropertyValue('--opening-radius')
      );

      scale = Math.max(stage.clientWidth / cardWidth, height / cardHeight);

      centerOffset = height / 2 - card.offsetTop - card.offsetHeight / 2;
      previousIntro = -1;
      draw();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    const observer = new ResizeObserver(measure);

    function configure() {
      root?.toggleAttribute('data-motion', motion.matches);

      card.style.removeProperty('transform');
      card.style.removeProperty('border-radius');
      card.style.removeProperty('--hero-ink');
      film.style.removeProperty('clip-path');
      film.style.removeProperty('--arrival-ink');

      if (motion.matches) {
        measure();
        observer.observe(stage);
        observer.observe(card);
        window.addEventListener('scroll', schedule, { passive: true });
      } else {
        observer.disconnect();
        window.removeEventListener('scroll', schedule);
        film.style.removeProperty('opacity');
        opening.removeAttribute('data-finished');
      }
    }

    configure();
    motion.addEventListener('change', configure);
    mobile.addEventListener('change', configure);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', configure);
      mobile.removeEventListener('change', configure);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      data-campus-sequence=''
      ref={section}
      aria-label='시작 배경 · 저마다의 꿈'
      className={styles.chapter}>
      <span
        className={styles.anchor}
        id='campus-cinema'
        aria-hidden='true'
      />
      <div
        data-stage=''
        className={styles.stage}>
        <div
          className={styles.opening}
          data-opening=''>
          {children}
        </div>
        <div
          className={styles.film}
          data-film=''>
          {scenes.map(({ id, label, title, motto, alt }) => (
            <figure
              key={id}
              className={styles.panel}>
              <div className={styles.art}>
                <Image
                  src={`/campus/story/${id}.webp`}
                  alt={alt}
                  loading={id === 'entrance' ? 'eager' : 'lazy'}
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
      </div>
    </section>
  );
}
