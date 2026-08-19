import { QuestionItem, StepExample } from '../../types';
import { randInt, getDifficulty } from '../mathHelpers';

export function generateAdvancedMath(
  levelId: string,
  topicId: string,
  totalQuestions: number
): { stepExample: StepExample; questions: QuestionItem[] } {
  let stepExample: StepExample;
  const questions: QuestionItem[] = [];

  switch (levelId) {
    case 'J': {
      if (topicId === 'j-algebraic-fractions') {
        stepExample = {
          title: 'Contoh Panduan Operasi Pecahan Aljabar Rasional (Level J)',
          problemHtml: 'Sederhanakan: &nbsp; (x&sup2; - 4) / (x&sup2; + 3x + 2)',
          steps: [
            'Langkah 1: Faktorkan pembilang &rarr; (x - 2)(x + 2).',
            'Langkah 2: Faktorkan penyebut &rarr; (x + 1)(x + 2).',
            'Langkah 3: Coret faktor sekutu (x + 2) &rarr; <strong>(x - 2) / (x + 1)</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 5);
          const b = randInt(1, 3);
          questions.push({
            id: `j-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Sederhanakan pecahan aljabar:<br>&nbsp;&nbsp; (x&sup2; - ${a * a}) / (x&sup2; + ${a + b}x + ${a * b})`,
            answerText: `(x - ${a}) / (x + ${b})`,
            solutionHtml: `Faktorkan pembilang & penyebut &rarr; <strong>(x - ${a}) / (x + ${b})</strong>`,
          });
        }
      } else if (topicId === 'j-fractional-equations') {
        stepExample = {
          title: 'Contoh Panduan Persamaan Pecahan & Irasional (Level J)',
          problemHtml: 'Selesaikan persamaan: &nbsp; 3 / (x - 1) = 2 / (x + 2)',
          steps: [
            'Langkah 1: Kalikan silang &rarr; 3(x + 2) = 2(x - 1).',
            'Langkah 2: 3x + 6 = 2x - 2 &rarr; <strong>x = -8</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 5);
          const b = randInt(1, 4);
          const p = randInt(1, 3);
          const q = randInt(2, 5);
          // a/(x - p) = b/(x + q) -> a(x + q) = b(x - p) -> (a - b)x = -aq - bp
          const sol = Math.round((-a * q - b * p) / (a - b === 0 ? 1 : a - b));
          questions.push({
            id: `j-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Selesaikan persamaan pecahan: &nbsp; ${a} / (x - ${p}) = ${b} / (x + ${q})`,
            answerText: `x = ${sol}`,
            solutionHtml: `Kalikan silang &rarr; <strong>x = ${sol}</strong>`,
          });
        }
      } else {
        // j-adv-factorization
        stepExample = {
          title: 'Contoh Panduan Faktorisasi Derajat Tiga & Pengelompokan (Level J)',
          problemHtml: 'Faktorkan: &nbsp; x&sup3; - 3x&sup2; - 4x + 12',
          steps: [
            'Langkah 1: Kelompokkan suku: (x&sup3; - 3x&sup2;) - (4x - 12).',
            'Langkah 2: Faktorkan masing-masing: x&sup2;(x - 3) - 4(x - 3) = (x&sup2; - 4)(x - 3).',
            'Hasil = <strong>(x - 2)(x + 2)(x - 3)</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 4);
          const b = randInt(1, 3);
          questions.push({
            id: `j-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Faktorkan polinomial derajat tiga: &nbsp; x&sup3; - ${b}x&sup2; - ${a * a}x + ${b * a * a}`,
            answerText: `(x - ${a})(x + ${a})(x - ${b})`,
            solutionHtml: `Pengelompokan suku &rarr; <strong>(x - ${a})(x + ${a})(x - ${b})</strong>`,
          });
        }
      }
      break;
    }

    case 'K': {
      if (topicId === 'k-max-min') {
        stepExample = {
          title: 'Contoh Panduan Nilai Maksimum/Minimum pada Interval (Level K)',
          problemHtml: 'Tentukan nilai maksimum f(x) = -x&sup2; + 4x + 5 pada interval [0, 4]',
          steps: [
            'Langkah 1: Titik puncak x_p = -b/(2a) = -4/(-2) = 2.',
            'Langkah 2: f(2) = -(2)&sup2; + 4(2) + 5 = 9.',
            'Langkah 3: Cek batas f(0) = 5, f(4) = 5 &rarr; Nilai maksimum = <strong>9</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const h = randInt(1, 4);
          const k = randInt(3, 8);
          questions.push({
            id: `k-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan nilai maksimum/minimum dari: &nbsp; f(x) = x&sup2; - ${2 * h}x + ${h * h + k} pada interval [0, ${2 * h}]`,
            answerText: `Nilai minimum = ${k}`,
            solutionHtml: `Titik puncak x = ${h} &rarr; <strong>Nilai ekstrim = ${k}</strong>`,
          });
        }
      } else if (topicId === 'k-poly-inequalities') {
        stepExample = {
          title: 'Contoh Panduan Pertidaksamaan Kuadrat & Garis Bilangan (Level K)',
          problemHtml: 'Tentukan HP: &nbsp; x&sup2; - 4x - 5 &gt; 0',
          steps: [
            'Langkah 1: Faktorkan &rarr; (x - 5)(x + 1) &gt; 0.',
            'Langkah 2: Pembuat nol x = -1 dan x = 5.',
            'Langkah 3: Uji daerah pada garis bilangan &rarr; <strong>x &lt; -1 atau x &gt; 5</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const p = randInt(-4, -1);
          const q = randInt(2, 6);
          const isGt = i % 2 === 0;
          const b = -(p + q);
          const c = p * q;
          questions.push({
            id: `k-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Selesaikan pertidaksamaan kuadrat: &nbsp; x&sup2; ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)} ${isGt ? '&gt;' : '&le;'} 0`,
            answerText: isGt ? `x < ${p} atau x > ${q}` : `${p} <= x <= ${q}`,
            solutionHtml: `Pembuat nol: ${p} dan ${q} &rarr; <strong>${isGt ? `x < ${p} atau x > ${q}` : `${p} &le; x &le; ${q}`}</strong>`,
          });
        }
      } else {
        // k-quadratic-functions
        stepExample = {
          title: 'Contoh Panduan Fungsi Kuadrat & Titik Puncak (Level K)',
          problemHtml: 'Tentukan titik puncak parabola: &nbsp; f(x) = x&sup2; - 6x + 5',
          steps: [
            'Langkah 1: x_p = -b / (2a) = -(-6) / 2 = 3.',
            'Langkah 2: y_p = (3)&sup2; - 6(3) + 5 = 9 - 18 + 5 = -4.',
            'Titik puncak = <strong>(3, -4)</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const h = randInt(1, 5);
          const k = randInt(-6, 6);
          const c = h * h + k;
          questions.push({
            id: `k-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan titik puncak grafik fungsi: &nbsp; f(x) = x&sup2; - ${2 * h}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}`,
            answerText: `(${h}, ${k})`,
            solutionHtml: `x_p = ${h}, y_p = ${k} &rarr; Titik puncak = <strong>(${h}, ${k})</strong>`,
          });
        }
      }
      break;
    }

    case 'L': {
      if (topicId === 'l-exponentials') {
        stepExample = {
          title: 'Contoh Panduan Persamaan Eksponensial (Level L)',
          problemHtml: 'Selesaikan persamaan: &nbsp; 3^(2x + 1) = 27',
          steps: [
            'Langkah 1: Samakan basis &rarr; 3^(2x + 1) = 3^3.',
            'Langkah 2: Samakan eksponen &rarr; 2x + 1 = 3 &rarr; <strong>x = 1</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const base = [2, 3, 5][i % 3];
          const expVal = randInt(2, 4);
          const rhs = Math.pow(base, expVal);
          const shift = randInt(1, 3);
          const sol = (expVal + shift) / 2;
          questions.push({
            id: `l-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Selesaikan persamaan eksponen: &nbsp; ${base}<sup>(2x - ${shift})</sup> = ${rhs}`,
            answerText: `x = ${sol}`,
            solutionHtml: `Samakan basis ${base} &rarr; 2x - ${shift} = ${expVal} &rarr; <strong>x = ${sol}</strong>`,
          });
        }
      } else if (topicId === 'l-trigonometry') {
        stepExample = {
          title: 'Contoh Panduan Trigonometri Dasar & Identitas (Level L)',
          problemHtml: 'Tentukan himpunan penyelesaian sin(x) = 1/2 untuk 0 &le; x &le; 360&deg;',
          steps: [
            'Langkah 1: Sudut kuadran I &rarr; x = 30&deg;.',
            'Langkah 2: Sudut kuadran II &rarr; x = 180&deg; - 30&deg; = 150&deg;.',
            'HP = <strong>{30&deg;, 150&deg;}</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          questions.push({
            id: `l-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan nilai x pada 0 &le; x &le; 360&deg; untuk: &nbsp; cos(x) = 1/2`,
            answerText: `x = 60° atau x = 300°`,
            solutionHtml: `Kuadran I & IV &rarr; <strong>x = 60&deg;, 300&deg;</strong>`,
          });
        }
      } else if (topicId === 'l-sequences') {
        stepExample = {
          title: 'Contoh Panduan Barisan & Deret Aritmatika / Geometri (Level L)',
          problemHtml: 'Diketahui barisan aritmatika: 3, 7, 11, ... Tentukan suku ke-15 (U₁₅) dan jumlah 10 suku pertama (S₁₀)',
          steps: [
            'Langkah 1: a = 3, beda b = 4.',
            'Langkah 2: U₁₅ = a + (15 - 1)b = 3 + 14(4) = <strong>59</strong>.',
            'Langkah 3: S₁₀ = (10/2)[2(3) + 9(4)] = 5(42) = <strong>210</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 6);
          const b = randInt(3, 5);
          const n = randInt(12, 20);
          const un = a + (n - 1) * b;
          questions.push({
            id: `l-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Barisan aritmatika ${a}, ${a + b}, ${a + 2 * b}, ... Tentukan suku ke-${n} (U<sub>${n}</sub>)`,
            answerText: `U_${n} = ${un}`,
            solutionHtml: `U<sub>${n}</sub> = ${a} + (${n} - 1)(${b}) = <strong>${un}</strong>`,
          });
        }
      } else {
        // l-logarithms
        stepExample = {
          title: 'Contoh Panduan Sifat & Persamaan Logaritma (Level L)',
          problemHtml: 'Selesaikan persamaan: &nbsp; &sup2;log(x) + &sup2;log(x - 3) = 2',
          steps: [
            'Langkah 1: Sifat perkalian logaritma &rarr; &sup2;log[x(x - 3)] = 2.',
            'Langkah 2: Ubah ke eksponen &rarr; x(x - 3) = 2&sup2; = 4 &rarr; x&sup2; - 3x - 4 = 0.',
            'Langkah 3: (x - 4)(x + 1) = 0. Syarat numerus x > 3 &rarr; <strong>x = 4</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const p = randInt(2, 4);
          const shift = randInt(1, 5);
          const ans = Math.pow(2, p) + shift;
          questions.push({
            id: `l-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Selesaikan: &nbsp; &sup2;log(x - ${shift}) = ${p}`,
            answerText: `x = ${ans}`,
            solutionHtml: `x - ${shift} = 2<sup>${p}</sup> &rarr; <strong>x = ${ans}</strong>`,
          });
        }
      }
      break;
    }

    case 'M': {
      if (topicId === 'm-trig-identities') {
        stepExample = {
          title: 'Contoh Panduan Rumus Jumlah & Selisih Sudut Trigonometri (Level M)',
          problemHtml: 'Hitung nilai eksak dari: &nbsp; sin(75&deg;) = sin(45&deg; + 30&deg;)',
          steps: [
            'Langkah 1: Gunakan rumus sin(A + B) = sin A cos B + cos A sin B.',
            'Langkah 2: sin 45&deg; cos 30&deg; + cos 45&deg; sin 30&deg; = (1/2 &radic;2)(1/2 &radic;3) + (1/2 &radic;2)(1/2).',
            'Hasil = <strong>1/4 &radic;6 + 1/4 &radic;2</strong> = <strong>1/4 (&radic;6 + &radic;2)</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          questions.push({
            id: `m-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Gunakan rumus sudut ganda: Tentukan nilai dari 2 sin(15&deg;) cos(15&deg;)`,
            answerText: `1/2`,
            solutionHtml: `2 sin A cos A = sin(2A) &rarr; sin(30&deg;) = <strong>1/2</strong>`,
          });
        }
      } else if (topicId === 'm-vectors') {
        stepExample = {
          title: 'Contoh Panduan Operasi Vektor & Perkalian Titik Dot Product (Level M)',
          problemHtml: 'Diketahui vektor u = (3, 4) dan v = (2, -1). Hitung perkalian titik u &middot; v dan panjang |u|',
          steps: [
            'Dot product: u &middot; v = (3)(2) + (4)(-1) = 6 - 4 = <strong>2</strong>.',
            'Panjang vektor: |u| = &radic;(3&sup2; + 4&sup2;) = &radic;25 = <strong>5</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const u1 = randInt(2, 5);
          const u2 = randInt(1, 4);
          const v1 = randInt(1, 4);
          const v2 = randInt(-3, 3);
          const dot = u1 * v1 + u2 * v2;
          questions.push({
            id: `m-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Diketahui u = (${u1}, ${u2}) dan v = (${v1}, ${v2}). Tentukan u &middot; v`,
            answerText: `${dot}`,
            solutionHtml: `u &middot; v = (${u1})(${v1}) + (${u2})(${v2}) = <strong>${dot}</strong>`,
          });
        }
      } else {
        // m-circle-equations
        stepExample = {
          title: 'Contoh Panduan Persamaan Lingkaran & Garis Singgung (Level M)',
          problemHtml: 'Tentukan pusat dan jari-jari lingkaran: &nbsp; x&sup2; + y&sup2; - 6x + 8y = 0',
          steps: [
            'Langkah 1: Pusat P(-A/2, -B/2) = P(-(-6)/2, -8/2) = <strong>P(3, -4)</strong>.',
            'Langkah 2: Jari-jari r = &radic;(3&sup2; + (-4)&sup2; - 0) = &radic;25 = <strong>5</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 5);
          const b = randInt(2, 5);
          const r = randInt(3, 6);
          questions.push({
            id: `m-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan titik pusat dan jari-jari lingkaran: (x - ${a})&sup2; + (y + ${b})&sup2; = ${r * r}`,
            answerText: `Pusat (${a}, -${b}), r = ${r}`,
            solutionHtml: `Pusat = <strong>(${a}, -${b})</strong>, Jari-jari r = <strong>${r}</strong>`,
          });
        }
      }
      break;
    }

    case 'N': {
      if (topicId === 'n-curve-analysis') {
        stepExample = {
          title: 'Contoh Panduan Garis Singgung & Nilai Stasioner (Level N)',
          problemHtml: 'Tentukan gradien garis singgung kurva y = x&sup2; - 4x + 3 di titik (3, 0)',
          steps: [
            'Langkah 1: Cari turunan y\' = 2x - 4.',
            'Langkah 2: Substitusi x = 3 &rarr; m = 2(3) - 4 = <strong>2</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(1, 3);
          const xVal = randInt(1, 4);
          const grad = 2 * a * xVal - 4;
          questions.push({
            id: `n-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan gradien garis singgung kurva y = ${a === 1 ? '' : a}x&sup2; - 4x + 5 di absis x = ${xVal}`,
            answerText: `m = ${grad}`,
            solutionHtml: `m = f'(${xVal}) = 2(${a})(${xVal}) - 4 = <strong>${grad}</strong>`,
          });
        }
      } else if (topicId === 'n-definite-integral') {
        stepExample = {
          title: 'Contoh Panduan Integral Tentu & Luas Daerah (Level N)',
          problemHtml: 'Hitung nilai integral tentu: &nbsp; &int; [0 s.d. 2] (3x&sup2; + 2x) dx',
          steps: [
            'Langkah 1: Antiturunan F(x) = x&sup3; + x&sup2;.',
            'Langkah 2: Evaluasi [F(2) - F(0)] = (2&sup3; + 2&sup2;) - 0 = 8 + 4 = <strong>12</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(1, 3);
          const b = randInt(1, 3);
          const upper = 2;
          const ans = Math.round(a * (Math.pow(upper, 3) / 3) + b * upper);
          questions.push({
            id: `n-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Hitung integral tentu: &nbsp; &int;<sub>0</sub><sup>${upper}</sup> (${3 * a}x&sup2; + ${b}) dx`,
            answerText: `${ans}`,
            solutionHtml: `[${a}x&sup3; + ${b}x] dari 0 ke ${upper} = <strong>${ans}</strong>`,
          });
        }
      } else {
        // n-derivatives
        stepExample = {
          title: 'Contoh Panduan Turunan Fungsi Aljabar & Aturan Rantai (Level N)',
          problemHtml: 'Tentukan turunan pertama f\'(x) dari f(x) = (2x&sup2; - 3)&sup3;',
          steps: [
            'Langkah 1: Misal u = 2x&sup2; - 3 &rarr; du/dx = 4x.',
            'Langkah 2: Aturan rantai df/dx = 3(2x&sup2; - 3)&sup2; &times; (4x) = <strong>12x(2x&sup2; - 3)&sup2;</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 4);
          const p = randInt(2, 4);
          questions.push({
            id: `n-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan f'(x) jika f(x) = ${a}x<sup>${p}</sup> - ${randInt(3, 7)}x&sup2; + ${randInt(2, 9)}x - 5`,
            answerText: `f'(x) = ${a * p}x^${p - 1} - ...`,
            solutionHtml: `f'(x) = <strong>${a * p}x<sup>${p - 1}</sup> - ...</strong>`,
          });
        }
      }
      break;
    }

    case 'O': {
      if (topicId === 'o-partial-fractions') {
        stepExample = {
          title: 'Contoh Panduan Integrasi dengan Pecahan Parsial (Level O)',
          problemHtml: 'Hitung: &nbsp; &int; 1 / (x&sup2; - 4) dx',
          steps: [
            'Langkah 1: 1/(x-2)(x+2) = 1/4 [1/(x-2) - 1/(x+2)].',
            'Langkah 2: Hasil = <strong>1/4 ln |(x-2)/(x+2)| + C</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 4);
          questions.push({
            id: `o-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan hasil integrasi pecahan parsial: &nbsp; &int; 1 / (x&sup2; - ${a * a}) dx`,
            answerText: `(1/${2 * a}) ln |(x - ${a})/(x + ${a})| + C`,
            solutionHtml: `Hasil = <strong>(1/${2 * a}) ln |(x - ${a})/(x + ${a})| + C</strong>`,
          });
        }
      } else if (topicId === 'o-diff-equations') {
        stepExample = {
          title: 'Contoh Panduan Persamaan Diferensial Terpisah (Level O)',
          problemHtml: 'Selesaikan persamaan diferensial: dy/dx = 2xy',
          steps: [
            'Langkah 1: Pisahkan variabel &rarr; (1/y) dy = 2x dx.',
            'Langkah 2: Integralkan kedua ruas &rarr; ln|y| = x&sup2; + C &rarr; <strong>y = A e^(x&sup2;)</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const k = randInt(2, 4);
          questions.push({
            id: `o-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan solusi umum dari: &nbsp; dy/dx = ${k}x y`,
            answerText: `y = C e^(${k / 2} x^2)`,
            solutionHtml: `Integrasi terpisah &rarr; <strong>y = C e<sup>(${k / 2}x&sup2;)</sup></strong>`,
          });
        }
      } else if (topicId === 'o-volume-revolution') {
        stepExample = {
          title: 'Contoh Panduan Volume Benda Putar (Level O)',
          problemHtml: 'Hitung volume benda putar dari kurva y = x&sup2; diputar mengelilingi sumbu-X dari x = 0 s.d. 2',
          steps: [
            'Langkah 1: V = &pi; &int; [0 s.d. 2] y&sup2; dx = &pi; &int; x⁴ dx.',
            'Langkah 2: V = &pi; [x⁵ / 5] dari 0 ke 2 = <strong>32/5 &pi;</strong> satuan volume.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          questions.push({
            id: `o-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan volume benda putar jika y = &radic;x diputar mengelilingi sumbu-X dari x = 0 ke x = 4`,
            answerText: `8 pi`,
            solutionHtml: `V = &pi; &int; x dx = &pi; [x&sup2;/2] = <strong>8&pi; satuan volume</strong>`,
          });
        }
      } else {
        // o-integration-by-parts
        stepExample = {
          title: 'Contoh Panduan Integral Parsial (Level O)',
          problemHtml: 'Hitung: &nbsp; &int; x e^(2x) dx',
          steps: [
            'Langkah 1: Misal u = x &rarr; du = dx; dv = e^(2x) dx &rarr; v = 1/2 e^(2x).',
            'Langkah 2: &int; u dv = uv - &int; v du = 1/2 x e^(2x) - 1/4 e^(2x) + C.',
            'Hasil = <strong>1/2 x e^(2x) - 1/4 e^(2x) + C</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const k = randInt(2, 4);
          questions.push({
            id: `o-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan integral parsial: &nbsp; &int; x &middot; e<sup>${k}x</sup> dx`,
            answerText: `(1/${k}) x e^(${k}x) - (1/${k * k}) e^(${k}x) + C`,
            solutionHtml: `Gunakan &int; u dv = uv - &int; v du &rarr; <strong>(1/${k})x e<sup>${k}x</sup> - (1/${k * k})e<sup>${k}x</sup> + C</strong>`,
          });
        }
      }
      break;
    }

    case 'X': {
      if (topicId === 'x-complex-numbers') {
        stepExample = {
          title: 'Contoh Panduan Bilangan Kompleks & Bentuk Polar (Level X)',
          problemHtml: 'Hitung: (2 + 3i)(1 - 2i) dan tentukan modulus |z| untuk z = 3 + 4i',
          steps: [
            'Perkalian: 2(1) - 4i + 3i - 6i&sup2; = 2 - i + 6 = <strong>8 - i</strong>.',
            'Modulus: |z| = &radic;(3&sup2; + 4&sup2;) = <strong>5</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 5);
          const b = randInt(1, 4);
          const c = randInt(1, 3);
          const d = randInt(2, 4);
          const real = a * c - b * d;
          const imag = a * d + b * c;
          questions.push({
            id: `x-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Hitung perkalian bilangan kompleks: &nbsp; (${a} + ${b}i)(${c} + ${d}i)`,
            answerText: `${real} + ${imag}i`,
            solutionHtml: `(${a} &times; ${c} - ${b} &times; ${d}) + (${a} &times; ${d} + ${b} &times; ${c})i = <strong>${real} + ${imag}i</strong>`,
          });
        }
      } else if (topicId === 'x-probability-stats') {
        stepExample = {
          title: 'Contoh Panduan Kombinatorika & Peluang Bersyarat (Level X)',
          problemHtml: 'Tentukan kombinasi C(7, 3) dan permutasi P(5, 2)',
          steps: [
            'Kombinasi C(7, 3) = 7! / (3! 4!) = (7 &times; 6 &times; 5) / (3 &times; 2 &times; 1) = <strong>35</strong>.',
            'Permutasi P(5, 2) = 5 &times; 4 = <strong>20</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const n = randInt(6, 8);
          const r = randInt(2, 3);
          let cVal = 1;
          for (let k = 0; k < r; k++) cVal = (cVal * (n - k)) / (k + 1);
          questions.push({
            id: `x-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Hitung nilai kombinasi: &nbsp; C(${n}, ${r}) = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${cVal}`,
            solutionHtml: `C(${n}, ${r}) = ${n}! / (${r}! &times; ${n - r}!) = <strong>${cVal}</strong>`,
          });
        }
      } else {
        // x-matrices
        stepExample = {
          title: 'Contoh Panduan Matriks: Determinan, Invers & Persamaan (Level X)',
          problemHtml: 'Tentukan determinan matriks A = [[3, 2], [1, 4]]',
          steps: [
            'Langkah 1: det(A) = ad - bc.',
            'Langkah 2: (3)(4) - (2)(1) = 12 - 2 = <strong>10</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const a = randInt(2, 6);
          const d = randInt(2, 5);
          const b = randInt(1, 4);
          const c = randInt(1, 3);
          const det = a * d - b * c;
          questions.push({
            id: `x-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Tentukan determinan matriks A = [[${a}, ${b}], [${c}, ${d}]]`,
            answerText: `${det}`,
            solutionHtml: `det(A) = (${a})(${d}) - (${b})(${c}) = <strong>${det}</strong>`,
          });
        }
      }
      break;
    }

    default:
      throw new Error(`Unknown advanced level: ${levelId}`);
  }

  return { stepExample, questions };
}
