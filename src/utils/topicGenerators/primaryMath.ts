import { QuestionItem, StepExample } from '../../types';
import { randInt, gcd, simplifyFraction, fracHtml, mixedFracHtml, getDifficulty } from '../mathHelpers';

export function generatePrimaryMath(
  levelId: string,
  topicId: string,
  totalQuestions: number
): { stepExample: StepExample; questions: QuestionItem[] } {
  let stepExample: StepExample;
  const questions: QuestionItem[] = [];

  switch (levelId) {
    case 'C': {
      if (topicId === 'c-multiplication') {
        stepExample = {
          title: 'Contoh Panduan Perkalian Dasar Tabel 1-9 (Level C)',
          problemHtml: 'Hitunglah: &nbsp; 7 &times; 8 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]',
          steps: [
            'Langkah 1: Ingat tabel perkalian 7 dan 8.',
            'Langkah 2: 7 &times; 8 = <strong>56</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 9);
          const b = randInt(2, 9);
          const ans = a * b;
          questions.push({
            id: `c-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} &times; ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ans}`,
            solutionHtml: `${a} &times; ${b} = <strong>${ans}</strong>`,
          });
        }
      } else if (topicId === 'c-division-exact') {
        stepExample = {
          title: 'Contoh Panduan Pembagian Pas / Tanpa Sisa (Level C)',
          problemHtml: 'Hitunglah: &nbsp; 54 &divide; 6 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]',
          steps: [
            'Langkah 1: Cari angka berapa dikali 6 menghasilkan 54.',
            'Langkah 2: 6 &times; 9 = 54 &rarr; 54 &divide; 6 = <strong>9</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const b = randInt(2, 9);
          const ans = randInt(2, 9);
          const a = b * ans;
          questions.push({
            id: `c-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} &divide; ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ans}`,
            solutionHtml: `${a} &divide; ${b} = <strong>${ans}</strong>`,
          });
        }
      } else {
        // c-division-remainder
        stepExample = {
          title: 'Contoh Panduan Pembagian dengan Sisa (Level C)',
          problemHtml: 'Hitunglah: &nbsp; 38 &divide; 5 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ] sisa [ &nbsp;&nbsp; ]',
          steps: [
            'Langkah 1: Perkalian 5 yang mendekati 38 adalah 5 &times; 7 = 35.',
            'Langkah 2: Sisa = 38 - 35 = 3.',
            'Hasil: 38 &divide; 5 = <strong>7 sisa 3</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const b = randInt(3, 9);
          const quotient = randInt(2, 9);
          const rem = randInt(1, b - 1);
          const a = b * quotient + rem;
          questions.push({
            id: `c-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} &divide; ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ] &nbsp; sisa &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${quotient} sisa ${rem}`,
            solutionHtml: `${a} &divide; ${b} = <strong>${quotient} sisa ${rem}</strong> (${b} &times; ${quotient} + ${rem} = ${a})`,
          });
        }
      }
      break;
    }

    case 'D': {
      if (topicId === 'd-multi-digit-mul') {
        stepExample = {
          title: 'Contoh Panduan Perkalian Bersusun Multi-Digit (Level D)',
          problemHtml: 'Hitunglah: &nbsp; 148 &times; 26 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]',
          steps: [
            'Langkah 1: 148 &times; 6 = 888.',
            'Langkah 2: 148 &times; 20 = 2960.',
            'Langkah 3: 888 + 2960 = <strong>3848</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(45, 185);
          const b = randInt(12, 38);
          const ans = a * b;
          questions.push({
            id: `d-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} &times; ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ans}`,
            solutionHtml: `${a} &times; ${b} = <strong>${ans}</strong>`,
          });
        }
      } else if (topicId === 'd-fraction-intro') {
        stepExample = {
          title: 'Contoh Panduan Pecahan Senilai & Penyederhanaan (Level D)',
          problemHtml: `Sederhanakan pecahan: &nbsp; ${fracHtml(18, 24)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
          steps: [
            'Langkah 1: Cari FPB dari pembilang (18) dan penyebut (24), yaitu 6.',
            `Langkah 2: Bagi keduanya dengan 6 &rarr; 18 &divide; 6 = 3, dan 24 &divide; 6 = 4.`,
            `Hasil = <strong>${fracHtml(3, 4)}</strong>.`,
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const factor = randInt(2, 6);
          const [sn, sd] = [randInt(1, 4), randInt(5, 9)];
          const n = sn * factor;
          const d = sd * factor;
          questions.push({
            id: `d-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Sederhanakan: &nbsp; ${fracHtml(n, d)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${sn}/${sd}`,
            solutionHtml: `${fracHtml(n, d)} = <strong>${fracHtml(sn, sd)}</strong>`,
          });
        }
      } else {
        // d-long-division
        stepExample = {
          title: 'Contoh Panduan Pembagian Porogapit Pembagi 2-Digit (Level D)',
          problemHtml: 'Hitunglah: &nbsp; 546 &divide; 13 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]',
          steps: [
            'Langkah 1: 54 &divide; 13 = 4 (sisa 2).',
            'Langkah 2: Turunkan angka 6 &rarr; 26 &divide; 13 = 2.',
            'Hasil = <strong>42</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const divisor = randInt(11, 28);
          const quotient = randInt(14, 45);
          const dividend = divisor * quotient;
          questions.push({
            id: `d-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${dividend} &divide; ${divisor} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${quotient}`,
            solutionHtml: `${dividend} &divide; ${divisor} = <strong>${quotient}</strong>`,
          });
        }
      }
      break;
    }

    case 'E': {
      if (topicId === 'e-fraction-sub') {
        stepExample = {
          title: 'Contoh Panduan Pengurangan Pecahan & Campuran (Level E)',
          problemHtml: `Hitunglah: &nbsp; 3${fracHtml(1, 4)} - 1${fracHtml(2, 3)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
          steps: [
            `Langkah 1: Ubah ke pecahan biasa &rarr; ${fracHtml(13, 4)} - ${fracHtml(5, 3)}.`,
            `Langkah 2: Samakan penyebut KPK(4, 3) = 12 &rarr; ${fracHtml(39, 12)} - ${fracHtml(20, 12)} = ${fracHtml(19, 12)}.`,
            `Hasil = <strong>${fracHtml(19, 12)}</strong> (atau 1${fracHtml(7, 12)}).`,
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const w1 = randInt(2, 4);
          const w2 = randInt(1, w1 - 1);
          const d1 = randInt(2, 4);
          const d2 = randInt(3, 5);
          const n1 = 1;
          const n2 = d2 - 1;
          const val1 = w1 + n1 / d1;
          const val2 = w2 + n2 / d2;
          const diff = val1 - val2;
          const commonD = (d1 * d2) / gcd(d1, d2);
          const numTotal = Math.round(diff * commonD);
          const [ansN, ansD] = simplifyFraction(numTotal, commonD);
          questions.push({
            id: `e-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${mixedFracHtml(w1, n1, d1)} - ${mixedFracHtml(w2, n2, d2)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ansN}/${ansD}`,
            solutionHtml: `Samakan penyebut &rarr; <strong>${fracHtml(ansN, ansD)}</strong>`,
          });
        }
      } else if (topicId === 'e-mixed-operations') {
        stepExample = {
          title: 'Contoh Panduan Operasi Campuran Penjumlahan & Pengurangan Pecahan (Level E)',
          problemHtml: `Hitunglah: &nbsp; ${fracHtml(3, 4)} + ${fracHtml(2, 3)} - ${fracHtml(1, 2)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
          steps: [
            `Langkah 1: KPK(4, 3, 2) = 12.`,
            `Langkah 2: ${fracHtml(9, 12)} + ${fracHtml(8, 12)} - ${fracHtml(6, 12)} = ${fracHtml('9 + 8 - 6', 12)} = <strong>${fracHtml(11, 12)}</strong>.`,
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const d1 = 4, d2 = 3, d3 = 2;
          const n1 = randInt(1, 3);
          const n2 = randInt(1, 2);
          const n3 = 1;
          const commonD = 12;
          const totalN = n1 * 3 + n2 * 4 - n3 * 6;
          const [ansN, ansD] = simplifyFraction(totalN, commonD);
          questions.push({
            id: `e-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${fracHtml(n1, d1)} + ${fracHtml(n2, d2)} - ${fracHtml(n3, d3)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ansN}/${ansD}`,
            solutionHtml: `KPK = 12 &rarr; <strong>${fracHtml(ansN, ansD)}</strong>`,
          });
        }
      } else {
        // e-fraction-add
        stepExample = {
          title: 'Contoh Panduan Penjumlahan Pecahan Beda Penyebut (Level E)',
          problemHtml: `Hitunglah: &nbsp; ${fracHtml(2, 3)} + ${fracHtml(1, 4)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
          steps: [
            `Langkah 1: KPK(3, 4) = 12.`,
            `Langkah 2: ${fracHtml(8, 12)} + ${fracHtml(3, 12)} = <strong>${fracHtml(11, 12)}</strong>.`,
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const d1 = randInt(2, 5);
          let d2 = randInt(3, 6);
          if (d1 === d2) d2 = d1 + 2;
          const n1 = randInt(1, d1 - 1);
          const n2 = randInt(1, d2 - 1);
          const commonD = (d1 * d2) / gcd(d1, d2);
          const totalN = n1 * (commonD / d1) + n2 * (commonD / d2);
          const [ansN, ansD] = simplifyFraction(totalN, commonD);
          questions.push({
            id: `e-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${fracHtml(n1, d1)} + ${fracHtml(n2, d2)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ansN}/${ansD}`,
            solutionHtml: `KPK = ${commonD} &rarr; <strong>${fracHtml(ansN, ansD)}</strong>`,
          });
        }
      }
      break;
    }

    case 'F': {
      if (topicId === 'f-decimals') {
        stepExample = {
          title: 'Contoh Panduan Operasi Bilangan Desimal (Level F)',
          problemHtml: 'Hitunglah: &nbsp; 3.45 + 1.8 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ] &nbsp;&nbsp;&nbsp; dan &nbsp;&nbsp;&nbsp; 4.2 &times; 1.5 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]',
          steps: [
            'Penjumlahan: Sejajarkan tanda koma &rarr; 3.45 + 1.80 = <strong>5.25</strong>.',
            'Perkalian: 42 &times; 15 = 630 &rarr; dua angka di belakang koma = <strong>6.30</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const isMul = i % 2 === 0;
          if (isMul) {
            const a = (randInt(12, 45) * 0.1).toFixed(1);
            const b = (randInt(12, 35) * 0.1).toFixed(1);
            const ans = (parseFloat(a) * parseFloat(b)).toFixed(2);
            questions.push({
              id: `f-${i}`,
              number: i,
              difficulty: getDifficulty(i, totalQuestions),
              questionHtml: `${a} &times; ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
              answerText: `${ans}`,
              solutionHtml: `${a} &times; ${b} = <strong>${ans}</strong>`,
            });
          } else {
            const a = (randInt(25, 75) * 0.1).toFixed(1);
            const b = (randInt(15, 45) * 0.1).toFixed(1);
            const ans = (parseFloat(a) + parseFloat(b)).toFixed(1);
            questions.push({
              id: `f-${i}`,
              number: i,
              difficulty: getDifficulty(i, totalQuestions),
              questionHtml: `${a} + ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
              answerText: `${ans}`,
              solutionHtml: `${a} + ${b} = <strong>${ans}</strong>`,
            });
          }
        }
      } else if (topicId === 'f-order-of-ops') {
        stepExample = {
          title: 'Contoh Panduan Urutan Operasi Campuran PEMDAS (Level F)',
          problemHtml: `Hitunglah: &nbsp; ${fracHtml(3, 4)} + ${fracHtml(1, 2)} &times; ${fracHtml(2, 3)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
          steps: [
            `Langkah 1: Dahulukan perkalian &rarr; ${fracHtml(1, 2)} &times; ${fracHtml(2, 3)} = ${fracHtml(1, 3)}.`,
            `Langkah 2: Jumlahkan &rarr; ${fracHtml(3, 4)} + ${fracHtml(1, 3)} = ${fracHtml(9, 12)} + ${fracHtml(4, 12)} = <strong>${fracHtml(13, 12)}</strong>.`,
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const n1 = 3, d1 = 4;
          const n2 = 1, d2 = 2;
          const n3 = 2, d3 = 3;
          questions.push({
            id: `f-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Hitung urutan operasi: &nbsp; ${fracHtml(n1, d1)} + ${fracHtml(n2, d2)} &times; ${fracHtml(n3, d3)} - ${fracHtml(1, 6)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `11/12`,
            solutionHtml: `Dahulukan perkalian, lalu selesaikan penjumlahan dan pengurangan &rarr; <strong>${fracHtml(11, 12)}</strong>`,
          });
        }
      } else {
        // f-fraction-mul-div
        stepExample = {
          title: 'Contoh Panduan Perkalian & Pembagian Pecahan (Level F)',
          problemHtml: `Hitunglah: &nbsp; ${fracHtml(3, 4)} &times; ${fracHtml(8, 9)} &nbsp;&nbsp;&nbsp; dan &nbsp;&nbsp;&nbsp; ${fracHtml(5, 6)} &divide; ${fracHtml(2, 3)}`,
          steps: [
            `Perkalian: Coret faktor bersama &rarr; ${fracHtml('1 &times; 2', '1 &times; 3')} = <strong>${fracHtml(2, 3)}</strong>.`,
            `Pembagian: Kalikan dengan kebalikan &rarr; ${fracHtml(5, 6)} &times; ${fracHtml(3, 2)} = <strong>${fracHtml(5, 4)}</strong>.`,
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const isMul = i % 2 !== 0;
          const n1 = randInt(2, 5);
          const d1 = randInt(6, 9);
          const n2 = randInt(3, 7);
          const d2 = randInt(4, 8);
          if (isMul) {
            const [ansN, ansD] = simplifyFraction(n1 * n2, d1 * d2);
            questions.push({
              id: `f-${i}`,
              number: i,
              difficulty: getDifficulty(i, totalQuestions),
              questionHtml: `${fracHtml(n1, d1)} &times; ${fracHtml(n2, d2)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
              answerText: `${ansN}/${ansD}`,
              solutionHtml: `${fracHtml(n1, d1)} &times; ${fracHtml(n2, d2)} = <strong>${fracHtml(ansN, ansD)}</strong>`,
            });
          } else {
            const [ansN, ansD] = simplifyFraction(n1 * d2, d1 * n2);
            questions.push({
              id: `f-${i}`,
              number: i,
              difficulty: getDifficulty(i, totalQuestions),
              questionHtml: `${fracHtml(n1, d1)} &divide; ${fracHtml(n2, d2)} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
              answerText: `${ansN}/${ansD}`,
              solutionHtml: `${fracHtml(n1, d1)} &times; ${fracHtml(d2, n2)} = <strong>${fracHtml(ansN, ansD)}</strong>`,
            });
          }
        }
      }
      break;
    }

    default:
      throw new Error(`Unknown primary level: ${levelId}`);
  }

  return { stepExample, questions };
}
