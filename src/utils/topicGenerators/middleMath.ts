import { QuestionItem, StepExample } from '../../types';
import { randInt, getDifficulty } from '../mathHelpers';

export function generateMiddleMath(
  levelId: string,
  topicId: string,
  totalQuestions: number
): { stepExample: StepExample; questions: QuestionItem[] } {
  let stepExample: StepExample;
  const questions: QuestionItem[] = [];

  switch (levelId) {
    case 'G': {
      if (topicId === 'g-signed-numbers') {
        stepExample = {
          title: 'Contoh Panduan Operasi Bilangan Bulat Positif & Negatif (Level G)',
          problemHtml: 'Hitunglah: &nbsp; (-8) - (-15) = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ] &nbsp;&nbsp;&nbsp; dan &nbsp;&nbsp;&nbsp; (-4) &times; (-6) &divide; (-2) = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]',
          steps: [
            'Pengurangan tanda negatif: (-8) - (-15) = -8 + 15 = <strong>7</strong>.',
            'Perkalian/pembagian: (-4) &times; (-6) = +24 &rarr; 24 &divide; (-2) = <strong>-12</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const isMulDiv = i % 2 === 0;
          if (isMulDiv) {
            const a = randInt(-8, -2);
            const b = randInt(-6, 6);
            const ans = a * b;
            questions.push({
              id: `g-${i}`,
              number: i,
              difficulty: getDifficulty(i, totalQuestions),
              questionHtml: `Hitung: &nbsp; (${a}) &times; (${b}) = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
              answerText: `${ans}`,
              solutionHtml: `(${a}) &times; (${b}) = <strong>${ans}</strong>`,
            });
          } else {
            const a = randInt(-18, 5);
            const b = randInt(-15, 15);
            const ans = a - b;
            questions.push({
              id: `g-${i}`,
              number: i,
              difficulty: getDifficulty(i, totalQuestions),
              questionHtml: `Hitung: &nbsp; (${a}) - (${b}) = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
              answerText: `${ans}`,
              solutionHtml: `(${a}) - (${b}) = <strong>${ans}</strong>`,
            });
          }
        }
      } else if (topicId === 'g-algebraic-expr') {
        stepExample = {
          title: 'Contoh Panduan Penyederhanaan Bentuk Aljabar (Level G)',
          problemHtml: 'Sederhanakan: &nbsp; 3(2x - 4) - 2(5 - 3x)',
          steps: [
            'Langkah 1: Jabarkan tanda kurung &rarr; 6x - 12 - 10 + 6x.',
            'Langkah 2: Kumpulkan suku sejenis &rarr; (6x + 6x) + (-12 - 10).',
            'Hasil = <strong>12x - 22</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a1 = randInt(2, 4);
          const a2 = randInt(2, 4);
          const b1 = randInt(-5, 5);
          const b2 = randInt(-5, 5);
          const totalCoeff = a1 * 2 + a2 * 3;
          const totalConst = a1 * b1 + a2 * b2;
          questions.push({
            id: `g-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Sederhanakan: &nbsp; ${a1}(2x ${b1 >= 0 ? '+ ' + b1 : '- ' + Math.abs(b1)}) + ${a2}(3x ${b2 >= 0 ? '+ ' + b2 : '- ' + Math.abs(b2)})`,
            answerText: `${totalCoeff}x ${totalConst >= 0 ? '+ ' + totalConst : '- ' + Math.abs(totalConst)}`,
            solutionHtml: `Jabarkan dan kumpulkan suku sejenis &rarr; <strong>${totalCoeff}x ${totalConst >= 0 ? '+ ' + totalConst : '- ' + Math.abs(totalConst)}</strong>`,
          });
        }
      } else {
        // g-linear-equations
        stepExample = {
          title: 'Contoh Panduan Persamaan Linear Satu Variabel (Level G)',
          problemHtml: 'Selesaikan persamaan: &nbsp; 4x - 7 = 2x + 9',
          steps: [
            'Langkah 1: Kumpulkan x ke ruas kiri &rarr; 4x - 2x = 9 + 7.',
            'Langkah 2: 2x = 16.',
            'Langkah 3: x = 16 / 2 &rarr; <strong>x = 8</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const x = randInt(-6, 9);
          const a = randInt(3, 7);
          const d = randInt(1, 2);
          const b = randInt(-10, 10);
          const c = (a - d) * x + b;
          questions.push({
            id: `g-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan nilai x: &nbsp; ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} = ${d}x + ${c}`,
            answerText: `x = ${x}`,
            solutionHtml: `${a - d}x = ${c - b} &rarr; <strong>x = ${x}</strong>`,
          });
        }
      }
      break;
    }

    case 'H': {
      if (topicId === 'h-linear-inequalities') {
        stepExample = {
          title: 'Contoh Panduan Pertidaksamaan Linear Satu Variabel (Level H)',
          problemHtml: 'Tentukan himpunan penyelesaian: &nbsp; 3x - 5 &le; 7x + 11',
          steps: [
            'Langkah 1: Pindahkan suku x &rarr; 3x - 7x &le; 11 + 5 &rarr; -4x &le; 16.',
            'Langkah 2: Bagi kedua ruas dengan -4 (tanda pertidaksamaan berbalik arah): x &ge; 16 / (-4).',
            'Hasil = <strong>x &ge; -4</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 5);
          const b = randInt(6, 9);
          const c = randInt(-10, 10);
          const d = randInt(10, 25);
          const isLe = i % 2 === 0;
          const bound = Math.round((d - c) / (a - b));
          questions.push({
            id: `h-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Selesaikan pertidaksamaan: &nbsp; ${a}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)} ${isLe ? '&le;' : '<'} ${b}x + ${d}`,
            answerText: `x ${isLe ? '&ge;' : '>'} ${bound}`,
            solutionHtml: `(${a - b})x ${isLe ? '&le;' : '<'} ${d - c} &rarr; <strong>x ${isLe ? '&ge;' : '>'} ${bound}</strong> (tanda berbalik arah)`,
          });
        }
      } else if (topicId === 'h-spldv-substitution') {
        stepExample = {
          title: 'Contoh Panduan SPLDV Metode Substitusi (Level H)',
          problemHtml: 'Selesaikan SPLDV:<br>&nbsp;&nbsp; y = 2x - 1<br>&nbsp;&nbsp; 3x + 4y = 18',
          steps: [
            'Langkah 1: Substitusikan persamaan (1) ke (2) &rarr; 3x + 4(2x - 1) = 18.',
            'Langkah 2: 3x + 8x - 4 = 18 &rarr; 11x = 22 &rarr; <strong>x = 2</strong>.',
            'Langkah 3: Cari y &rarr; y = 2(2) - 1 &rarr; <strong>y = 3</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const x = randInt(-3, 5);
          const m = randInt(2, 3);
          const c0 = randInt(-4, 4);
          const y = m * x + c0;
          const a = randInt(2, 4);
          const b = randInt(1, 3);
          const c = a * x + b * y;
          questions.push({
            id: `h-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Selesaikan dengan substitusi:<br>&nbsp;&nbsp; y = ${m}x ${c0 >= 0 ? '+ ' + c0 : '- ' + Math.abs(c0)}<br>&nbsp;&nbsp; ${a}x + ${b}y = ${c}`,
            answerText: `x = ${x}, y = ${y}`,
            solutionHtml: `Substitusi y ke persamaan kedua &rarr; <strong>x = ${x}, y = ${y}</strong>`,
          });
        }
      } else {
        // h-spldv-elimination
        stepExample = {
          title: 'Contoh Panduan SPLDV Metode Eliminasi (Level H)',
          problemHtml: 'Selesaikan SPLDV:<br>&nbsp;&nbsp; 2x + 3y = 12<br>&nbsp;&nbsp; 3x - 2y = 5',
          steps: [
            'Langkah 1: Samakan koefisien y (kalikan pers 1 dg 2, pers 2 dg 3) &rarr; 4x + 6y = 24 dan 9x - 6y = 15.',
            'Langkah 2: Jumlahkan &rarr; 13x = 39 &rarr; <strong>x = 3</strong>.',
            'Langkah 3: 2(3) + 3y = 12 &rarr; 3y = 6 &rarr; <strong>y = 2</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const x = randInt(-3, 5);
          const y = randInt(-2, 4);
          const a1 = randInt(2, 4);
          const b1 = randInt(1, 3);
          const c1 = a1 * x + b1 * y;
          const a2 = randInt(3, 5);
          const b2 = -randInt(1, 3);
          const c2 = a2 * x + b2 * y;
          questions.push({
            id: `h-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan (x, y) dengan eliminasi:<br>&nbsp;&nbsp; ${a1}x + ${b1}y = ${c1}<br>&nbsp;&nbsp; ${a2}x ${b2 >= 0 ? '+ ' + b2 + 'y' : '- ' + Math.abs(b2) + 'y'} = ${c2}`,
            answerText: `x = ${x}, y = ${y}`,
            solutionHtml: `Eliminasi variabel y &rarr; <strong>x = ${x}, y = ${y}</strong>`,
          });
        }
      }
      break;
    }

    case 'I': {
      if (topicId === 'i-quadratic-equations') {
        stepExample = {
          title: 'Contoh Panduan Penyelesaian Persamaan Kuadrat (Level I)',
          problemHtml: 'Tentukan akar-akar persamaan: &nbsp; x&sup2; - 7x + 10 = 0',
          steps: [
            'Langkah 1: Faktorkan persamaan &rarr; (x - 2)(x - 5) = 0.',
            'Langkah 2: x - 2 = 0 &rarr; x₁ = 2, atau x - 5 = 0 &rarr; x₂ = 5.',
            'Akar-akar: <strong>x = 2 atau x = 5</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const p = randInt(1, 6);
          const q = randInt(-5, 5);
          const b = -(p + q);
          const c = p * q;
          questions.push({
            id: `i-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan akar persamaan: &nbsp; x&sup2; ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)} = 0`,
            answerText: `x = ${p} atau x = ${q}`,
            solutionHtml: `(x - ${p})(x - ${q}) = 0 &rarr; <strong>x₁ = ${p}, x₂ = ${q}</strong>`,
          });
        }
      } else if (topicId === 'i-radicals') {
        stepExample = {
          title: 'Contoh Panduan Bentuk Akar & Merasionalkan Penyebut (Level I)',
          problemHtml: 'Sederhanakan bentuk akar: &nbsp; &radic;72 &nbsp;&nbsp; dan rasionalkan &nbsp; 4 / (&radic;5 - 1)',
          steps: [
            'Menyederhanakan: &radic;72 = &radic;(36 &times; 2) = <strong>6&radic;2</strong>.',
            'Merasionalkan: Kalikan sekawan &rarr; 4(&radic;5 + 1) / (5 - 1) = 4(&radic;5 + 1) / 4 = <strong>&radic;5 + 1</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 6);
          const prime = [2, 3, 5][i % 3];
          const val = a * a * prime;
          questions.push({
            id: `i-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Sederhanakan bentuk akar: &nbsp; &radic;${val} + ${randInt(2, 4)}&radic;${prime} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `Bentuk akar sederhana`,
            solutionHtml: `&radic;${val} = ${a}&radic;${prime}. Jumlahkan &rarr; <strong>${a + 2}&radic;${prime}</strong>`,
          });
        }
      } else {
        // i-factorization
        stepExample = {
          title: 'Contoh Panduan Faktorisasi Bentuk Kuadrat (Level I)',
          problemHtml: 'Faktorkan bentuk aljabar: &nbsp; x&sup2; - 5x + 6',
          steps: [
            'Langkah 1: Cari dua bilangan hasil kali 6 dan jumlah -5.',
            'Langkah 2: Bilangan tersebut adalah -2 dan -3.',
            'Hasil faktorisasi: <strong>(x - 2)(x - 3)</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const p = randInt(1, 6);
          const q = randInt(1, 6);
          const b = -(p + q);
          const c = p * q;
          questions.push({
            id: `i-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Faktorkan bentuk: &nbsp; x&sup2; ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x + ${c}`,
            answerText: `(x - ${p})(x - ${q})`,
            solutionHtml: `<strong>(x - ${p})(x - ${q})</strong>`,
          });
        }
      }
      break;
    }

    default:
      throw new Error(`Unknown middle level: ${levelId}`);
  }

  return { stepExample, questions };
}
