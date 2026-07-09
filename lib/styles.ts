import type { StyleDef, AssetType, DownloadFormat } from './types';

/** Icon styles — order matches the prototype grid (2 rows of 5). */
export const ICON_STYLES: StyleDef[] = [
  { id: 'outline', name: 'Outline', desc: '외곽선 중심의 아이콘' },
  { id: 'filled', name: 'Filled', desc: '면이 채워진 아이콘' },
  { id: 'monoline', name: 'Monoline', desc: '일정한 두께의 선으로 구성된 아이콘' },
  { id: 'flat', name: 'Flat', desc: '입체감 없이 단순한 플랫 아이콘' },
  { id: 'duotone', name: 'Duotone', desc: '두 가지 색상 중심의 아이콘' },
  { id: 'rounded', name: 'Rounded', desc: '둥근 모서리와 부드러운 형태의 아이콘' },
  { id: 'gradient', name: 'Gradient', desc: '그라데이션 색감이 들어간 아이콘' },
  { id: 'doodle', name: 'Doodle', desc: '손그림 느낌의 자유로운 아이콘' },
  { id: '3d', name: '3D', desc: '입체감 있는 3D 스타일 아이콘' },
  { id: 'sticker', name: 'Sticker', desc: '스티커처럼 테두리나 볼륨감이 있는 아이콘' },
];

/** Background styles — order matches the prototype grid. */
export const BACKGROUND_STYLES: StyleDef[] = [
  { id: 'flat', name: 'Flat', desc: '단순하고 깔끔한 평면 배경' },
  { id: 'minimal', name: 'Minimal', desc: '요소가 적고 여백이 많은 배경' },
  { id: 'line_art', name: 'Line Art', desc: '선 중심의 일러스트 배경' },
  { id: 'hand_drawn', name: 'Hand Drawn', desc: '손으로 그린 듯한 자연스러운 배경' },
  { id: 'doodle', name: 'Doodle', desc: '낙서 느낌의 캐주얼한 배경' },
  { id: 'watercolor', name: 'Watercolor', desc: '수채화 질감의 부드러운 배경' },
  { id: 'botanical', name: 'Botanical', desc: '식물·잎·자연 요소 중심 배경' },
  { id: 'floral', name: 'Floral', desc: '꽃 요소 중심 배경' },
  { id: 'vintage', name: 'Vintage', desc: '레트로하고 오래된 느낌의 배경' },
  { id: 'scandinavian', name: 'Scandinavian', desc: '북유럽풍의 단순하고 따뜻한 배경' },
  { id: 'paper_cut', name: 'Paper Cut', desc: '종이를 오려 붙인 듯한 배경' },
  { id: 'isometric', name: 'Isometric', desc: '아이소메트릭 입체 구조의 배경' },
  { id: 'clay', name: 'Clay', desc: '클레이/점토 질감의 부드러운 3D 배경' },
  { id: '3d', name: '3D', desc: '입체 오브젝트가 들어간 배경' },
  { id: 'cartoon', name: 'Cartoon', desc: '만화적이고 귀여운 배경' },
  { id: 'semi_realistic', name: 'Semi Realistic', desc: '반실사 느낌의 배경' },
  { id: 'abstract', name: 'Abstract', desc: '추상적인 형태와 색감 중심 배경' },
];

export function stylesFor(type: AssetType): StyleDef[] {
  return type === 'icon' ? ICON_STYLES : BACKGROUND_STYLES;
}

export function styleName(type: AssetType, styleId: string): string {
  return stylesFor(type).find((s) => s.id === styleId)?.name ?? styleId;
}

/** Download format options offered per asset type (spec: DOWNLOAD section). */
export const FORMAT_OPTIONS: Record<AssetType, { value: DownloadFormat; label: string }[]> = {
  icon: [
    { value: 'png', label: '.PNG' },
    { value: 'svg', label: '.SVG' },
    { value: 'png+svg', label: '.PNG + .SVG' },
  ],
  background: [
    { value: 'png', label: '.PNG' },
    { value: 'jpeg', label: '.JPEG' },
    { value: 'png+jpeg', label: '.PNG + .JPEG' },
  ],
};
