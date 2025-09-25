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
  { id: 'hills', url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2175&auto=format&fit=crop', name: 'Đồi xanh' },
  { id: 'ricefield', url: 'https://images.unsplash.com/photo-1530812832-689576483514?q=80&w=2070&auto=format&fit=crop', name: 'Đồng lúa' },
  { id: 'lake', url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop', name: 'Mặt hồ' },
  { id: 'forest', url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format&fit=crop', name: 'Rừng cây' },
  { id: 'mountain', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop', name: 'Dãy núi' },
  { id: 'beach', url: 'https://images.unsplash.com/photo-1507525428034-b723a996f6ea?q=80&w=2070&auto=format&fit=crop', name: 'Bờ biển' },
];