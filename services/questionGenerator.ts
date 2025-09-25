import { Question, QuestionType, MultipleChoiceQuestion, TrueFalseQuestion, DragAndDropQuestion, AtomicDragAndDropQuestion, FillInTheBlankQuestion, ElementData } from '../types';
import { elements } from './chemistryData';
import { QUESTION_BANK_SIZE, QUESTIONS_PER_PART } from '../constants';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const getLevelTitle = (level: number) => {
    switch(level) {
        case 1: return 'Cửa 1: Tư Duy Nguyên Tử';
        case 2: return 'Cửa 2: Thử Thách Đồng Vị';
        case 3: return 'Cửa 3: Giải Mã Electron';
        case 4: return 'Cửa 4: Khám Phá Nhóm';
        case 5: return 'Cửa 5: Sắp Xếp Chu Kỳ';
        default: return '';
    }
}

// LEVEL 1
const generateLevel1Part1Questions = (count: number): MultipleChoiceQuestion[] => {
    const questions: MultipleChoiceQuestion[] = [];
    const shuffledElements = shuffleArray(elements);

    for(let i = 0; i < count; i++) {
        const el = shuffledElements[i % shuffledElements.length];
        const type = Math.floor(Math.random() * 4);
        let question: MultipleChoiceQuestion;

        const p = el.atomicNumber;
        const n = el.massNumber - p;

        if (type === 0) { // Given protons, find electrons in a neutral atom
            const correctAnswer = `${p}`;
            const options = shuffleArray([correctAnswer, `${p + 1}`, `${p - 1}`, `${p + 2}`]);
            question = { type: QuestionType.MultipleChoice, text: `Một nguyên tử ${el.name} (${el.symbol}) trung hòa về điện có ${p} proton. Hỏi nó có bao nhiêu electron?`, options, correctAnswer, level: 1 };
        } else if (type === 1) { // Given mass number and neutrons, find protons
            const correctAnswer = `${p}`;
            const potentialDistractors = [`${n}`, `${el.massNumber}`, `${n + 1}`, `${p + 2}`];
            const uniqueDistractors = [...new Set(potentialDistractors)].filter(d => d !== correctAnswer);
            const options = shuffleArray([correctAnswer, ...shuffleArray(uniqueDistractors).slice(0, 3)]);
            question = { type: QuestionType.MultipleChoice, text: `Một đồng vị của nguyên tố X có số khối là ${el.massNumber} và ${n} neutron. Hỏi X có bao nhiêu proton?`, options, correctAnswer, level: 1 };
        } else if (type === 2) { // Given total particles and difference, find protons
            const totalParticles = 2 * p + n;
            const diff = 2 * p - n;
             if (diff < 0) { // Fallback for rare cases, reuse type 3 logic
                const correctAnswer = `${el.massNumber}`;
                const potentialDistractors = [`${p}`, `${n}`, `${Math.abs(p - n)}`, `${el.massNumber + 2}`];
                const uniqueDistractors = [...new Set(potentialDistractors)].filter(d => d !== correctAnswer);
                const options = shuffleArray([correctAnswer, ...shuffleArray(uniqueDistractors).slice(0, 3)]);
                question = { type: QuestionType.MultipleChoice, text: `Hạt nhân của nguyên tử ${el.name} (${el.symbol}) có ${p} proton và ${n} neutron. Số khối của nó là bao nhiêu?`, options, correctAnswer, level: 1 };
            } else {
                const correctAnswer = `${p}`;
                const potentialDistractors = [`${n}`, `${Math.round(totalParticles / 3)}`, `${p + 1}`, `${p-1 > 0 ? p-1 : p+2}`];
                const uniqueDistractors = [...new Set(potentialDistractors)].filter(d => d !== correctAnswer);
                const options = shuffleArray([correctAnswer, ...shuffleArray(uniqueDistractors).slice(0, 3)]);
                question = { type: QuestionType.MultipleChoice, text: `Một nguyên tử X có tổng số hạt cơ bản là ${totalParticles}. Trong đó, số hạt mang điện nhiều hơn số hạt không mang điện là ${diff}. Hỏi X có bao nhiêu proton?`, options, correctAnswer, level: 1 };
            }
        } else { // Given protons and neutrons, find mass number
            const correctAnswer = `${el.massNumber}`;
            const potentialDistractors = [`${p}`, `${n}`, `${Math.abs(p - n)}`, `${el.massNumber + 1}`];
            const uniqueDistractors = [...new Set(potentialDistractors)].filter(d => d !== correctAnswer);
            const options = shuffleArray([correctAnswer, ...shuffleArray(uniqueDistractors).slice(0, 3)]);
            question = { type: QuestionType.MultipleChoice, text: `Hạt nhân của nguyên tử ${el.name} (${el.symbol}) có ${p} proton và ${n} neutron. Số khối của nó là bao nhiêu?`, options, correctAnswer, level: 1 };
        }
        questions.push(question);
    }
    return questions;
};

const generateLevel1Part2Questions = (count: number): AtomicDragAndDropQuestion[] => {
    const questions: AtomicDragAndDropQuestion[] = [];
    const shuffledElements = shuffleArray(elements.filter(el => el.atomicNumber <= 20 && el.atomicNumber > 1 && el.massNumber > el.atomicNumber));

    for (let i = 0; i < count; i++) {
        const el = shuffledElements[i % shuffledElements.length];
        const p = el.atomicNumber;
        const n = el.massNumber - p;
        
        questions.push({
            type: QuestionType.AtomicDragAndDrop,
            text: `Nguyên tử ${el.name}-${el.massNumber} đã có sẵn ${p} electron ở lớp vỏ. Hãy kéo đủ số proton và neutron vào hạt nhân.`,
            element: el,
            correctProtons: p,
            correctNeutrons: n,
            initialElectrons: p,
            level: 1,
        });
    }
    return questions;
};

// LEVEL 2
const generateLevel2Part1Questions = (count: number): TrueFalseQuestion[] => {
    const statements: { statement: string; correctAnswer: boolean }[] = [
        { statement: 'Đồng vị là các nguyên tử có cùng số proton nhưng khác số neutron.', correctAnswer: true },
        { statement: 'Các đồng vị của cùng một nguyên tố có tính chất hóa học gần như giống hệt nhau.', correctAnswer: true },
        { statement: 'Các đồng vị của cùng một nguyên tố có số electron khác nhau.', correctAnswer: false },
        { statement: 'Số khối của các đồng vị khác nhau của cùng một nguyên tố là giống nhau.', correctAnswer: false },
        { statement: 'Proti, Deuteri và Triti là ba đồng vị của nguyên tố Hydrogen.', correctAnswer: true },
        { statement: 'Tất cả các đồng vị của một nguyên tố đều bền và không có tính phóng xạ.', correctAnswer: false },
        { statement: 'Các đồng vị của cùng một nguyên tố chiếm cùng một vị trí trong bảng tuần hoàn.', correctAnswer: true },
        { statement: 'Kí hiệu nguyên tử của các đồng vị khác nhau sẽ có cùng chỉ số dưới (số hiệu nguyên tử).', correctAnswer: true },
        { statement: 'Số nơtron trong các đồng vị khác nhau của cùng 1 nguyên tố là như nhau.', correctAnswer: false },
        { statement: 'Hai nguyên tử được gọi là đồng vị nếu chúng có cùng số khối.', correctAnswer: false },
        { statement: 'Đồng vị phóng xạ là những đồng vị không bền, tự phân rã và phát ra các tia phóng xạ.', correctAnswer: true },
        { statement: 'Nguyên tử khối trung bình của một nguyên tố thường là một số thập phân.', correctAnswer: true },
        { statement: 'Nguyên tử khối trung bình được tính bằng cách lấy tổng khối lượng của các đồng vị chia cho số lượng đồng vị.', correctAnswer: false },
        { statement: 'Để tính nguyên tử khối trung bình, chúng ta cần biết số khối và phần trăm tồn tại của mỗi đồng vị trong tự nhiên.', correctAnswer: true },
        { statement: 'Nguyên tử khối trung bình của Chlorine (Cl) xấp xỉ 35.5 vì nó có hai đồng vị bền là ³⁵Cl và ³⁷Cl.', correctAnswer: true },
        { statement: 'Một nguyên tố chỉ có một đồng vị duy nhất trong tự nhiên thì nguyên tử khối trung bình của nó bằng số khối của đồng vị đó.', correctAnswer: true },
        { statement: 'Nguyên tử khối trung bình trên bảng tuần hoàn luôn là một số nguyên.', correctAnswer: false },
        { statement: 'Nguyên tử khối trung bình luôn nhỏ hơn số khối của đồng vị nặng nhất và lớn hơn số khối của đồng vị nhẹ nhất.', correctAnswer: true },
        { statement: 'Phần trăm tồn tại của các đồng vị trong tự nhiên là luôn bằng nhau.', correctAnswer: false },
        { statement: 'Nguyên tử khối của một nguyên tử xấp xỉ bằng số khối của nó.', correctAnswer: true },
    ];

    return shuffleArray(statements).slice(0, count).map(q => ({
        ...q,
        type: QuestionType.TrueFalse,
        level: 2
    }));
};

const generateLevel2Part2Questions = (count: number): FillInTheBlankQuestion[] => {
    const questions: FillInTheBlankQuestion[] = [];
    const shuffledElements = shuffleArray(elements);

    const questionTemplates = [
        (el: ElementData) => {
            const p = el.atomicNumber;
            const n = el.massNumber - p;
            return {
                textParts: [`Một đồng vị của ${el.name} có ${p} proton và số khối là ${el.massNumber}. Vậy nó có `, ` neutron.`] as [string, string],
                correctAnswer: `${n}`,
            }
        },
        (el: ElementData) => {
            const p = el.atomicNumber;
            const n = el.massNumber - p;
            return {
                textParts: [`Một nguyên tử trung hòa về điện có ${p} proton và ${n} neutron. Số khối của nó là `, `.`] as [string, string],
                correctAnswer: `${el.massNumber}`,
            }
        },
        (el: ElementData) => {
             const p = el.atomicNumber;
            return {
                textParts: [`Nguyên tố có số hiệu nguyên tử Z = ${p} là `, `.`] as [string, string],
                correctAnswer: el.name,
            }
        }
    ];

     for (let i = 0; i < count; i++) {
        const el = shuffledElements[i % shuffledElements.length];
        const template = questionTemplates[i % questionTemplates.length];
        const qData = template(el);
        
        questions.push({
            type: QuestionType.FillInTheBlank,
            textParts: qData.textParts,
            correctAnswer: qData.correctAnswer,
            level: 2,
        });
    }
    
    return shuffleArray(questions);
}

// LEVEL 3
const getElementType = (config: string): string => {
    const configWithoutCore = config.replace(/\[.*?\]/g, '');
    if (configWithoutCore.includes('f')) return 'Nguyên tố f';
    if (configWithoutCore.includes('d')) return 'Nguyên tố d';
    if (configWithoutCore.includes('p')) return 'Nguyên tố p';
    if (configWithoutCore.includes('s')) return 'Nguyên tố s';
    return 'Không xác định';
};

const generateLevel3Part1Questions = (count: number): MultipleChoiceQuestion[] => {
    const questions: MultipleChoiceQuestion[] = [];
    const shuffledElements = shuffleArray(elements);

    for(let i = 0; i < count; i++) {
        const el = shuffledElements[i % shuffledElements.length];
        const type = Math.floor(Math.random() * 2);
        let question: MultipleChoiceQuestion;

        if (type === 0) {
            const correctAnswer = el.electronConfiguration;
            const wrongOptions = shuffleArray(elements.filter(e => e.name !== el.name)).slice(0, 3).map(e => e.electronConfiguration);
            const options = shuffleArray([correctAnswer, ...wrongOptions]);
            question = {
                type: QuestionType.MultipleChoice,
                text: `Một nguyên tử có số hiệu nguyên tử Z = ${el.atomicNumber}. Đâu là cấu hình electron của nó?`,
                options,
                correctAnswer,
                level: 3,
                electronConfiguration: el.electronConfiguration,
            };
        } else {
            const correctAnswer = getElementType(el.electronConfiguration);
            const allTypes = ["Nguyên tố s", "Nguyên tố p", "Nguyên tố d", "Nguyên tố f"];
            const wrongOptions = shuffleArray(allTypes.filter(t => t !== correctAnswer)).slice(0, 3);
            const options = shuffleArray([correctAnswer, ...wrongOptions]);
             question = {
                type: QuestionType.MultipleChoice,
                text: `Một nguyên tố có cấu hình electron là ${el.electronConfiguration}. Đây là loại nguyên tố nào?`,
                options,
                correctAnswer,
                level: 3,
                electronConfiguration: el.electronConfiguration,
            };
        }
        questions.push(question);
    }
    return questions;
};

// Placeholder for a more diverse interaction type for Level 3 Part 2
const generateLevel3Part2Questions = (count: number): MultipleChoiceQuestion[] => {
    // Reusing Level 3 Part 1 logic as a placeholder for a new interaction type
    return generateLevel3Part1Questions(count).map(q => ({...q, text: q.text + " (P.2)"}));
};

// LEVEL 4
const getValenceElectrons = (element: ElementData): number | null => {
    if (element.atomicNumber === 2) return 2;
    if (!element.group) return null;

    const group = element.group.toUpperCase();
    
    if (group.endsWith('A')) {
        const roman = group.replace('A', '');
        if (roman === 'I') return 1;
        if (roman === 'II') return 2;
        if (roman === 'III') return 3;
        if (roman === 'IV') return 4;
        if (roman === 'V') return 5;
        if (roman === 'VI') return 6;
        if (roman === 'VII') return 7;
        if (roman === 'VIII') return 8;
    }

    if (group.endsWith('B')) {
         const roman = group.replace('B', '');
         if (roman === 'I') return 1;
         if (roman === 'II') return 2;
         if (roman === 'VIII') return 8;
    }

    return null;
};

const generateLevel4Part1Questions = (count: number): MultipleChoiceQuestion[] => {
    const questions: MultipleChoiceQuestion[] = [];
    const elementsWithGroups = shuffleArray(elements.filter(el => el.group !== null));
    const allGroups = [...new Set(elementsWithGroups.map(e => e.group!))];
    const elementsForValenceQuestion = elementsWithGroups.filter(el => getValenceElectrons(el) !== null);

    for(let i = 0; i < count; i++) {
        let question: MultipleChoiceQuestion;
        const type = Math.floor(Math.random() * 2);

        if (type === 1 && elementsForValenceQuestion.length > 0) {
            const el = elementsForValenceQuestion[i % elementsForValenceQuestion.length];
            const valenceElectrons = getValenceElectrons(el)!;
            const correctAnswer = `${valenceElectrons}`;
            const distractors = new Set<string>();
            if (valenceElectrons > 1) distractors.add(`${valenceElectrons - 1}`);
            if (valenceElectrons < 8) distractors.add(`${valenceElectrons + 1}`);
            while (distractors.size < 3) {
                 const randomVal = Math.floor(Math.random() * 8) + 1;
                 if (randomVal !== valenceElectrons && !distractors.has(String(randomVal))) {
                     distractors.add(`${randomVal}`);
                 }
            }
            const options = shuffleArray([correctAnswer, ...Array.from(distractors)]);
            question = {
                type: QuestionType.MultipleChoice,
                text: `Nguyên tố X thuộc nhóm ${el.group}. Hỏi nguyên tử của nguyên tố X có bao nhiêu electron lớp ngoài cùng?`,
                options,
                correctAnswer,
                level: 4
            };
        } else {
            const el = elementsWithGroups[i % elementsWithGroups.length];
            const correctAnswer = el.group!;
            const wrongOptions = shuffleArray(allGroups.filter(g => g !== el.group)).slice(0, 3);
            const options = shuffleArray([correctAnswer, ...wrongOptions]);
            question = {
                type: QuestionType.MultipleChoice,
                text: `Một nguyên tố có cấu hình electron là ${el.electronConfiguration}. Nó thuộc nhóm nào trong bảng tuần hoàn?`,
                options,
                correctAnswer,
                level: 4
            };
        }
        questions.push(question);
    }
    return questions;
};

// Placeholder for a more diverse interaction type for Level 4 Part 2
const generateLevel4Part2Questions = (count: number): MultipleChoiceQuestion[] => {
     return generateLevel4Part1Questions(count).map(q => ({...q, text: q.text + " (P.2)"}));
};

// LEVEL 5
const generateLevel5Part1Questions = (count: number): DragAndDropQuestion[] => {
    const questions: DragAndDropQuestion[] = [];
    const shuffledElements = shuffleArray(elements);
    const allPeriods = [...new Set(elements.map(e => e.period))];

    for(let i = 0; i < count; i++) {
        const el = shuffledElements[i % shuffledElements.length];
        const correctAnswer = `Chu kỳ ${el.period}`;
        const wrongPeriods = shuffleArray(allPeriods.filter(p => p !== el.period)).slice(0, 3);
        const dropTargets = shuffleArray([correctAnswer, ...wrongPeriods.map(p => `Chu kỳ ${p}`)]);

        questions.push({
            type: QuestionType.DragAndDrop,
            text: `Hãy kéo và thả nguyên tố sau vào đúng chu kỳ của nó trong bảng tuần hoàn.`,
            element: el,
            dropTargets: dropTargets,
            correctAnswer: correctAnswer,
            level: 5
        });
    }
    return questions;
};

// Placeholder for a more diverse interaction type for Level 5 Part 2
const generateLevel5Part2Questions = (count: number): DragAndDropQuestion[] => {
    return generateLevel5Part1Questions(count).map(q => ({...q, text: q.text + " (P.2)"}));
};

export const generateQuestionsForLevelPart = (level: number, part: number, count: number): Question[] => {
  let questions: Question[] = [];

  switch (level) {
    case 1:
      questions = part === 1 ? generateLevel1Part1Questions(QUESTION_BANK_SIZE) : generateLevel1Part2Questions(QUESTION_BANK_SIZE);
      break;
    case 2:
      questions = part === 1 ? generateLevel2Part1Questions(QUESTION_BANK_SIZE) : generateLevel2Part2Questions(QUESTION_BANK_SIZE);
      break;
    case 3:
      questions = part === 1 ? generateLevel3Part1Questions(QUESTION_BANK_SIZE) : generateLevel3Part2Questions(QUESTION_BANK_SIZE);
      break;
    case 4:
      questions = part === 1 ? generateLevel4Part1Questions(QUESTION_BANK_SIZE) : generateLevel4Part2Questions(QUESTION_BANK_SIZE);
      break;
    case 5:
      part === 1 ? (questions = generateLevel5Part1Questions(QUESTION_BANK_SIZE)) : (questions = generateLevel5Part2Questions(QUESTION_BANK_SIZE));
      break;
    default:
      return [];
  }
  
  return shuffleArray(questions).slice(0, count);
};

export { getLevelTitle };