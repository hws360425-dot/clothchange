
import type { MoodOption } from './types';

export const stylePresets = [
    { name: '클래식/캐주얼', value: 'Classic/Casual' },
    { name: '빈티지', value: 'Vintage' },
    { name: '학생복', value: 'Preppy/School Uniform' },
    { name: '미니멀리스트', value: 'Minimalist' },
    { name: '올드머니/럭셔리', value: 'Old Money/Quiet Luxury' },
    { name: '운동복', value: 'Athleisure/Sporty' },
    { name: '비지니스 캐주얼', value: 'Business Casual' },
];

export const moodOptions: MoodOption[] = [
    { en: 'natural snap', ko: '자연스러운 스냅' },
    { en: 'shot on a smartphone', ko: '스마트폰 촬영' },
    { en: 'first-person view', ko: '1인칭 시점' },
    { en: 'mirror selfie', ko: '거울 셀카' },
    { en: 'film grain', ko: '필름 그레인' },
    { en: 'analog film', ko: '아날로그 필름' },
    { en: 'light leak', ko: '빛샘 효과' },
    { en: 'golden hour', ko: '골든 아워' },
    { en: 'sun-drenched room', ko: '햇살 가득한 방' },
    { en: 'low saturation colors', ko: '저채도 색감' },
    { en: 'shot with a 35mm lens', ko: '35mm 렌즈 촬영' },
    { en: 'shallow depth of field', ko: '얕은 심도' }
];
