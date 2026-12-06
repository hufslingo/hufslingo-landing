import { ProjectDirection } from './-components/ProjectDirection';
import { LandingSmoothScroll } from './-components/LandingSmoothScroll';
import { CampusCinema } from './-components/CampusCinema';
import { CampusHero } from './-components/CampusHero';
import { DepartmentMarquee } from './-components/DepartmentMarquee';

/** 캠퍼스 소개와 학생 이야기를 한 화면에서 이어 보여준다. */
export default function Home() {
  return (
    <>
      <LandingSmoothScroll />
      <CampusCinema>
        <CampusHero />
        <DepartmentMarquee />
      </CampusCinema>
      <ProjectDirection />
    </>
  );
}
