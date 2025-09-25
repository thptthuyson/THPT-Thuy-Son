export const QUESTIONS_PER_PART: number = 5;
export const QUESTION_BANK_SIZE: number = 20;
export const TIME_PER_QUESTION: number = 20; // in seconds
export const TIME_PER_INTERACTIVE_QUESTION: number = 40; // in seconds
export const TOTAL_LEVELS: number = 5;
export const PASS_THRESHOLD: number = 4; // Cần đúng 4/5 câu để qua mỗi phần

export const schoolLogo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

export interface BackgroundImage {
  id: string;
  url: string;
  name: string;
}

export const backgroundImages: BackgroundImage[] = [
  { id: 'chemistry', url: 'https://picsum.photos/seed/chemistry/1920/1080', name: 'Phòng thí nghiệm' },
  { id: 'galaxy', url: 'https://picsum.photos/seed/galaxy/1920/1080', name: 'Thiên hà' },
  { id: 'microscope', url: 'https://picsum.photos/seed/microscope/1920/1080', name: 'Kính hiển vi' },
  { id: 'dna', url: 'https://picsum.photos/seed/dna/1920/1080', name: 'Chuỗi DNA' },
  { id: 'atom', url: 'https://picsum.photos/seed/atom/1920/1080', name: 'Nguyên tử' },
  { id: 'science', url: 'https://picsum.photos/seed/science/1920/1080', name: 'Khoa học' },
];