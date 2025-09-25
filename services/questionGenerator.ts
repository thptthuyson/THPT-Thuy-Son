import { Question, QuestionType, MultipleChoiceQuestion, TrueFalseQuestion, DragAndDropQuestion, ElementData } from '../types';
import { elements } from './chemistryData';
import { QUESTION_BANK_SIZE } from '../constants';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const getLevelTitle = (level: number) => {
    switch(level) {
        case 1: return 'Vòng 1: Tư Duy Nguyên Tử';
        case 2: return 'Vòng 2: Đúng hay Sai?';
        case 3: return 'Vòng 3: Giải Mã Electron';
        case 4: return 'Vòng 4: Khám Phá Nhóm';
        case 5: return 'Vòng 5: Sắp Xếp Chu Kỳ';
        default: return '';
    }
}

const generateLevel1Questions = (count: number): MultipleChoiceQuestion[] => {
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

const generateLevel2Questions = (count: number): TrueFalseQuestion[] => {
    const statements: { statement: string; correctAnswer: boolean }[] = [
        // Statements about isotopes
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

        // Statements about average atomic mass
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

const getElementType = (config: string): string => {
    // Remove noble gas core for easier parsing, e.g., "[He] 2s²2p²" -> " 2s²2p²"
    const configWithoutCore = config.replace(/\[.*?\]/g, '');
    
    // Check for f, d, p, s in order of energy level priority for classification
    if (configWithoutCore.includes('f')) return 'Nguyên tố f';
    if (configWithoutCore.includes('d')) return 'Nguyên tố d';
    if (configWithoutCore.includes('p')) return 'Nguyên tố p';
    if (configWithoutCore.includes('s')) return 'Nguyên tố s';
    
    return 'Không xác định';
};


const generateLevel3Questions = (count: number): MultipleChoiceQuestion[] => {
    const questions: MultipleChoiceQuestion[] = [];
    const shuffledElements = shuffleArray(elements);

    for(let i = 0; i < count; i++) {
        const el = shuffledElements[i % shuffledElements.length];
        const type = Math.floor(Math.random() * 2);
        let question: MultipleChoiceQuestion;

        if (type === 0) { // Given atomic number, find electron configuration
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
        } else { // Given electron configuration, find element type (s, p, d, f)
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

const getValenceElectrons = (config: string): number => {
    const superscriptMap: { [key: string]: string } = {
        '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
        '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9'
    };
    const normalizeSuperscripts = (str: string) => str.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (match) => superscriptMap[match]);
    
    const configWithoutCore = normalizeSuperscripts(config.replace(/\[.*?\]\s*/, ''));
    const orbitalMatches = [...configWithoutCore.matchAll(/(\d+)([spdf])(\d{1,2})/g)];
    
    if (orbitalMatches.length === 0) return 0;

    const outermostShell = Math.max(...orbitalMatches.map(m => parseInt(m[1], 10)));
    
    let valenceElectrons = 0;
    for (const match of orbitalMatches) {
        const shell = parseInt(match[1], 10);
        const electrons = parseInt(match[3], 10);
        if (shell === outermostShell) {
            valenceElectrons += electrons;
        }
    }
    return valenceElectrons;
};


const generateLevel4Questions = (count: number): MultipleChoiceQuestion[] => {
    const questions: MultipleChoiceQuestion[] = [];
    const elementsWithGroups = elements.filter(el => el.group !== null);
    const shuffledElements = shuffleArray(elementsWithGroups);
    const allGroups = [...new Set(elementsWithGroups.map(e => e.group!))];

    for(let i = 0; i < count; i++) {
        const el = shuffledElements[i % shuffledElements.length];
        const type = Math.floor(Math.random() * 2);
        let question: MultipleChoiceQuestion;

        if (type === 0) { // Question Type 1: Given config, find group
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
        } else { // Question Type 2: Given group, find valence electrons
            const valenceElectrons = getValenceElectrons(el.electronConfiguration);
            const correctAnswer = `${valenceElectrons}`;
            
            const distractors = new Set<string>();
            if (valenceElectrons > 1) distractors.add(`${valenceElectrons - 1}`);
            distractors.add(`${valenceElectrons + 1}`);
            distractors.add(`${valenceElectrons + 2}`);
            while (distractors.size < 3) {
                 const randomVal = Math.floor(Math.random() * 7) + 1;
                 if (randomVal !== valenceElectrons) {
                     distractors.add(`${randomVal}`);
                 }
            }
            
            const wrongOptions = shuffleArray(Array.from(distractors)).slice(0, 3);
            const options = shuffleArray([correctAnswer, ...wrongOptions]);
            
            question = {
                type: QuestionType.MultipleChoice,
                text: `Nguyên tố X thuộc nhóm ${el.group}. Hỏi nguyên tử của nguyên tố X có bao nhiêu electron lớp ngoài cùng?`,
                options,
                correctAnswer,
                level: 4
            };
        }
        questions.push(question);
    }
    return questions;
};

const generateLevel5Questions = (count: number): DragAndDropQuestion[] => {
    const questions: DragAndDropQuestion[] = [];
    const shuffledElements = shuffleArray(elements);
    const allPeriods = [...new Set(elements.map(e => e.period))];

    for(let i = 0; i < count; i++) {
        const el = shuffledElements[i % shuffledElements.length];
        const correctAnswer = `Chu kỳ ${el.period}`;
        
        // Get 3 other random periods as distractors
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


export const generateQuestionsForLevel = (level: number, count: number): Question[] => {
  let questionBank: Question[];

  switch (level) {
    case 1:
      questionBank = generateLevel1Questions(QUESTION_BANK_SIZE);
      break;
    case 2:
      questionBank = generateLevel2Questions(QUESTION_BANK_SIZE);
      break;
    case 3:
      questionBank = generateLevel3Questions(QUESTION_BANK_SIZE);
      break;
    case 4:
      questionBank = generateLevel4Questions(QUESTION_BANK_SIZE);
      break;
    case 5:
      questionBank = generateLevel5Questions(QUESTION_BANK_SIZE);
      break;
    default:
      questionBank = [];
  }
  
  return shuffleArray(questionBank).slice(0, count);
};

export { getLevelTitle };