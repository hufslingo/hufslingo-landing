import { CampusReportIllustration } from './CampusReportIllustration';
import { DirectionExample } from './DirectionExample';

/** 캠퍼스 영상의 번역 자막과 기사 파일의 해석 과정을 같은 자료함에 담는다. */
export function LearningMediaScene() {
  return (
    <DirectionExample>
      <div data-player>
        <CampusReportIllustration />
        <div data-video-title>▶ YouTube / 캠퍼스 리포트</div>
        <div data-subtitles>
          <span lang='en'>This is the main building.</span>
          <b data-translation>이곳은 본관입니다.</b>
        </div>
        <div data-progress />
      </div>
      <div data-file>
        <b>PDF</b>
        <div>
          Campus News.pdf<small>영자신문 · 캠퍼스 소식</small>
        </div>
      </div>
      <div data-import>Campus News.pdf → AI 해석</div>
      <div data-media-result>
        <small>기사 해석</small>
        <div lang='en'>The library stays open late.</div>도서관은 늦게까지 문을
        엽니다.
      </div>
    </DirectionExample>
  );
}
