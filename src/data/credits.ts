import heroBlockbusterImg from '../assets/images/hero_cinematic_blockbuster_1794209491695.jpg';
import aspectRatioFrameImg from '../assets/images/aspect_ratio_movie_frame_1794209493491.jpg';
import screenxPanoramicImg from '../assets/images/screenx_panoramic_scene_1794209493353.jpg';
import privateBoxLoungeImg from '../assets/images/private_box_vip_lounge_1794209493890.jpg';

export interface CreditRoleItem {
  title: string;
  description: string;
}

export interface CreditSourceItem {
  category: string;
  name: string;
  detail: string;
  license?: string;
}

export interface AiGeneratedImageItem {
  id: string;
  title: string;
  image: string;
  usageLocations: string[];
  label: string;
  description: string;
}

export const USER_CONTRIBUTIONS: CreditRoleItem[] = [
  {
    title: '프로젝트 기획 및 콘셉트 정의',
    description: '특별관(IMAX · 4DX · SCREENX · PRIVATE BOX) 몰입형 쇼룸 주제 선정, 정보 구조(IA) 및 핵심 섹션 구성 기획',
  },
  {
    title: 'UX/UI 설계 및 비주얼 디렉팅',
    description: '프리미엄 차콜 다크 테마 컬러 톤 조정, 벤토 그리드·명당 시야각·화면비 비교·빠른 예매 사용자 흐름 디렉팅',
  },
  {
    title: '프롬프트 디렉팅 및 반복 검수',
    description: '3D 상영관 뷰어 구조 개선, 인터랙션 디테일 피드백, 크로스 환경 렌더링 오류 점검 및 최종 품질 검수',
  },
  {
    title: '배포 환경 구성 및 운영 관리',
    description: 'GitHub Pages 자동 배포 워크플로우 및 공유 링크 호환성 검증, 최종 산출물 패키징 및 배포 관리',
  },
];

export const AI_CONTRIBUTIONS: CreditRoleItem[] = [
  {
    title: '프론트엔드 코드 및 인터랙션 구현 보조',
    description: '화면비 드래그 비교, Web Audio 합성 사운드·파형 캔버스, 좌석 3D 시야각 시뮬레이터 및 예매 모달 코드 작성 지원',
  },
  {
    title: '3D 상영관 아키텍처 프로토타이핑',
    description: 'Three.js 기반 곡면 IMAX 스크린, 5단 계단식 G열 골든존 좌석, 4DX 모션 및 SCREENX 270° 3D 뷰어 구현 보조',
  },
  {
    title: '시네마틱 비주얼 에셋 생성',
    description: '쇼룸 메인 배경, 화면비 비교 스틸컷, 270° 파노라마 장면, VIP 프라이빗 박스 라운지 이미지 4종 생성',
  },
  {
    title: '디버깅 및 배포 안정화 지원',
    description: '빌드 경로 호환성(상대 경로 · 서브 경로), WebGL/이미지/오디오 예외 처리 및 콘솔 오류 점검 지원',
  },
];

export const RESOURCE_SOURCES: CreditSourceItem[] = [
  {
    category: '타이포그래피 (폰트)',
    name: 'Pretendard v1.3.9',
    detail: 'orioncactus/pretendard · jsDelivr CDN 웹폰트 로드',
    license: 'SIL OFL 1.1',
  },
  {
    category: 'UI 프레임워크 & 스타일',
    name: 'React 19 · Tailwind CSS v4 · Vite',
    detail: '컴포넌트 기반 SPA 아키텍처 및 반응형 다크 테마 스타일링',
    license: 'MIT License',
  },
  {
    category: '3D 그래픽 & 아이콘',
    name: 'Three.js · Lucide React',
    detail: 'WebGL 3D 상영관 아키텍처 렌더링 및 인터페이스 벡터 아이콘',
    license: 'MIT / ISC License',
  },
  {
    category: '포맷 규격 및 도메인 참고',
    name: '멀티플렉스 특별관 기술 규격 참고',
    detail: 'IMAX 1.90:1 확장 화면비, 4DX 모션, SCREENX 270°, Dolby Atmos 64ch 개념을 참고해 재구성한 가상 쇼룸 프로토타입',
    license: '참고 표기',
  },
];

export const AI_GENERATED_IMAGES: AiGeneratedImageItem[] = [
  {
    id: 'hero-blockbuster',
    title: '시네마틱 블록버스터 메인 스틸컷',
    image: heroBlockbusterImg,
    usageLocations: ['히어로 메인 배경', '3D 상영관 IMAX 스크린 텍스처', '좌석 시야각 시뮬레이터', '브랜드 스위처 (CINE V)'],
    label: 'AI 생성 이미지',
    description: '생성형 AI 이미지 도구로 제작된 가상 영화 스틸컷 비주얼',
  },
  {
    id: 'aspect-ratio-frame',
    title: '외계 행성 탐사 와이드 프레임',
    image: aspectRatioFrameImg,
    usageLocations: ['화면비 비교 시뮬레이터 (1.90:1 vs 2.39:1)', '브랜드 스위처 (V-CINEMA)'],
    label: 'AI 생성 이미지',
    description: '화면비 확장 차이를 시각적으로 비교하기 위해 생성된 AI 시네마 스틸컷',
  },
  {
    id: 'screenx-panorama',
    title: '사이버 시티 270° 파노라마 씬',
    image: screenxPanoramicImg,
    usageLocations: ['벤토 그리드 SCREENX 270° 카드', '3D 상영관 좌·우측 벽면 스크린', '브랜드 스위처 (CINEVERSE)'],
    label: 'AI 생성 이미지',
    description: '3면 파노라마 투사 효과를 표현하기 위해 생성된 AI 와이드 장면',
  },
  {
    id: 'private-box-vip',
    title: '프라이빗 박스 VIP 스위트 라운지',
    image: privateBoxLoungeImg,
    usageLocations: ['요금 매트릭스 VIP 상세 모달', '브랜드 스위처 (CINE NOVA)'],
    label: 'AI 생성 이미지',
    description: '프리미엄 전용 상영관 인테리어 무드를 표현한 AI 생성 공간 이미지',
  },
];
