import { QuestionItem, StepExample } from '../../types';
import { randInt, getDifficulty } from '../mathHelpers';

export function generateEarlyMath(
  levelId: string,
  topicId: string,
  totalQuestions: number
): { stepExample: StepExample; questions: QuestionItem[] } {
  let stepExample: StepExample;
  const questions: QuestionItem[] = [];

  switch (levelId) {
    case '6A': {
      if (topicId === '6a-count-1-5') {
        stepExample = {
          title: 'Contoh Panduan Membilang Benda 1-5 (Level 6A)',
          problemHtml: 'Hitung jumlah benda: 🍎 🍎 🍎 = &nbsp;[ &nbsp;&nbsp;&nbsp;&nbsp; ]',
          steps: [
            'Langkah 1: Tunjuk setiap benda sambil menghitung urut: "Satu, dua, tiga".',
            'Langkah 2: Jumlah total benda adalah 3.',
            'Langkah 3: Tuliskan angka 3 pada kotak: <strong>3</strong>.',
          ],
          note: 'Rentang hitung 1 sampai 5 untuk membiasakan membilang konkret.',
        };
        const icons = ['🍎', '⭐', '🎈', '🚗', '🐱'];
        for (let i = 1; i <= totalQuestions; i++) {
          const count = ((i - 1) % 5) + 1;
          const ic = icons[(i - 1) % icons.length];
          const emojiStr = Array(count).fill(ic).join(' ');
          questions.push({
            id: `6a-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Hitung jumlah benda:<br><div style="font-size: 22px; letter-spacing: 4px; margin: 6px 0;">${emojiStr}</div> Jumlah = &nbsp;[ &nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${count}`,
            solutionHtml: `Jumlah ${ic} = <strong>${count}</strong>`,
          });
        }
      } else if (topicId === '6a-sequence-10') {
        stepExample = {
          title: 'Contoh Panduan Urutan Angka 1-10 (Level 6A)',
          problemHtml: 'Isi angka berikutnya: 1, 2, 3, [ &nbsp;&nbsp; ], 5',
          steps: [
            'Langkah 1: Perhatikan urutan bilangan maju.',
            'Langkah 2: Setelah angka 3 adalah 3 + 1 = 4.',
            'Jawaban: <strong>4</strong>.',
          ],
        };
        for (let i = 1; i <= totalQuestions; i++) {
          const start = randInt(1, 6);
          const missingOffset = randInt(1, 3);
          const seq = [start, start + 1, start + 2, start + 3];
          const missingVal = seq[missingOffset];
          const displaySeq = seq
            .map((val, idx) => (idx === missingOffset ? `<strong>[ &nbsp;&nbsp; ]</strong>` : `${val}`))
            .join(', &nbsp; ');
          questions.push({
            id: `6a-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Lengkapi urutan bilangan 1-10:<br><span style="font-size: 16px; font-weight: bold;">${displaySeq}</span>`,
            answerText: `${missingVal}`,
            solutionHtml: `Angka yang hilang adalah <strong>${missingVal}</strong>`,
          });
        }
      } else {
        // 6a-count-6-10 or default
        stepExample = {
          title: 'Contoh Panduan Membilang Benda 6-10 (Level 6A)',
          problemHtml: 'Hitung jumlah benda: ⚽ ⚽ ⚽ ⚽ ⚽ ⚽ ⚽ = &nbsp;[ &nbsp;&nbsp;&nbsp;&nbsp; ]',
          steps: [
            'Langkah 1: Kelompokkan 5 benda pertama, lalu lanjutkan 6, 7.',
            'Langkah 2: Total benda adalah 7.',
            'Langkah 3: Tuliskan angka 7 pada kotak: <strong>7</strong>.',
          ],
        };
        const icons = ['⚽', '🌸', '🍭', '🍓', '✏️', '🐶', '🐠', '🍌', '🍦', '🍒'];
        for (let i = 1; i <= totalQuestions; i++) {
          const count = randInt(6, 10);
          const ic = icons[(i - 1) % icons.length];
          const emojiStr = Array(count).fill(ic).join(' ');
          questions.push({
            id: `6a-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `Hitung jumlah benda:<br><div style="font-size: 20px; letter-spacing: 3px; margin: 6px 0;">${emojiStr}</div> Jumlah = &nbsp;[ &nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${count}`,
            solutionHtml: `Jumlah ${ic} = <strong>${count}</strong>`,
          });
        }
      }
      break;
    }

    case '5A': {
      const isUpTo30 = topicId === '5a-number-1-30';
      stepExample = {
        title: `Contoh Panduan Urutan Bilangan ${isUpTo30 ? '1-30' : '31-50'} (Level 5A)`,
        problemHtml: `Lengkapi kotak kosong: &nbsp; ${isUpTo30 ? '12, 13, [ &nbsp;&nbsp; ], 15' : '34, 35, [ &nbsp;&nbsp; ], 37'}`,
        steps: [
          'Langkah 1: Perhatikan pola maju bertambah 1.',
          `Langkah 2: Setelah angka ${isUpTo30 ? '13 adalah 14' : '35 adalah 36'}.`,
          `Langkah 3: Tuliskan angka pada kotak: <strong>${isUpTo30 ? '14' : '36'}</strong>.`,
        ],
      };

      for (let i = 1; i <= totalQuestions; i++) {
        const start = isUpTo30 ? randInt(1, 26) : randInt(31, 46);
        const missingIdx = randInt(1, 3);
        const sequence = [start, start + 1, start + 2, start + 3, start + 4];
        const targetVal = sequence[missingIdx];
        const displaySeq = sequence
          .map((v, idx) => (idx === missingIdx ? `<strong>[ &nbsp;&nbsp; ]</strong>` : `${v}`))
          .join(', &nbsp; ');

        questions.push({
          id: `5a-${i}`,
          number: i,
          difficulty: getDifficulty(i, totalQuestions),
          questionHtml: `Isi angka yang hilang:<br><span style="font-size: 16px; font-weight: 500;">${displaySeq}</span>`,
          answerText: `${targetVal}`,
          solutionHtml: `Angka yang tepat pada kotak adalah <strong>${targetVal}</strong>`,
        });
      }
      break;
    }

    case '4A': {
      let addAmount = 1;
      if (topicId === '4a-add-2') addAmount = 2;
      else if (topicId === '4a-add-3') addAmount = 3;

      stepExample = {
        title: `Contoh Panduan Penjumlahan +${addAmount} (Level 4A)`,
        problemHtml: `Hitunglah: &nbsp; 7 + ${addAmount} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]`,
        steps: [
          'Langkah 1: Mulai dari angka pertama yaitu 7.',
          `Langkah 2: Maju sebanyak ${addAmount} langkah: ${Array.from({ length: addAmount }, (_, k) => 7 + k + 1).join(' &rarr; ')}.`,
          `Langkah 3: Tuliskan hasilnya: 7 + ${addAmount} = <strong>${7 + addAmount}</strong>.`,
        ],
      };

      for (let i = 1; i <= totalQuestions; i++) {
        const a = randInt(1, 20);
        const b = addAmount;
        const ans = a + b;
        questions.push({
          id: `4a-${i}`,
          number: i,
          difficulty: getDifficulty(i, totalQuestions),
          questionHtml: `<span style="font-size: 17px; font-weight: bold;">${a} + ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]</span>`,
          answerText: `${ans}`,
          solutionHtml: `${a} + ${b} = <strong>${ans}</strong>`,
        });
      }
      break;
    }

    case '3A': {
      let addVal = 4;
      if (topicId === '3a-add-5') addVal = 5;
      const isMixed = topicId === '3a-add-mixed';

      stepExample = {
        title: `Contoh Panduan Penjumlahan ${isMixed ? '+1 s.d. +5' : `+${addVal}`} (Level 3A)`,
        problemHtml: `Hitunglah: &nbsp; 8 + ${isMixed ? '5' : addVal} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]`,
        steps: [
          'Langkah 1: Ingat pasangan 10. Angka 8 butuh 2 untuk jadi 10.',
          `Langkah 2: (8 + 2) + ${isMixed ? '3' : addVal - 2} = 10 + ${isMixed ? '3' : addVal - 2} = <strong>${8 + (isMixed ? 5 : addVal)}</strong>.`,
        ],
      };

      for (let i = 1; i <= totalQuestions; i++) {
        const a = randInt(3, 15);
        const b = isMixed ? randInt(1, 5) : addVal;
        const ans = a + b;
        questions.push({
          id: `3a-${i}`,
          number: i,
          difficulty: getDifficulty(i, totalQuestions),
          questionHtml: `<span style="font-size: 17px; font-weight: bold;">${a} + ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]</span>`,
          answerText: `${ans}`,
          solutionHtml: `${a} + ${b} = <strong>${ans}</strong>`,
        });
      }
      break;
    }

    case '2A': {
      const isSub = topicId === '2a-sub-basic';
      const is910 = topicId === '2a-add-9-10';

      stepExample = {
        title: isSub
          ? 'Contoh Panduan Pengurangan Dasar -1 s.d. -3 (Level 2A)'
          : `Contoh Panduan Penjumlahan ${is910 ? '+9 & +10' : '+6, +7, +8'} (Level 2A)`,
        problemHtml: isSub
          ? 'Hitunglah: &nbsp; 14 - 3 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]'
          : `Hitunglah: &nbsp; 7 + ${is910 ? '9' : '8'} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]`,
        steps: isSub
          ? ['Langkah 1: Mulai dari 14 dan mundur 3 langkah: 13, 12, 11.', 'Hasil: 14 - 3 = <strong>11</strong>.']
          : [
              `Langkah 1: 7 + ${is910 ? '9 &rarr; 7 + 3 + 6 = 10 + 6 = 16' : '8 &rarr; 7 + 3 + 5 = 10 + 5 = 15'}.`,
              `Hasil: <strong>${is910 ? '16' : '15'}</strong>.`,
            ],
      };

      for (let i = 1; i <= totalQuestions; i++) {
        if (isSub) {
          const b = randInt(1, 3);
          const a = randInt(4, 20);
          const ans = a - b;
          questions.push({
            id: `2a-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} - ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ans}`,
            solutionHtml: `${a} - ${b} = <strong>${ans}</strong>`,
          });
        } else {
          const b = is910 ? randInt(9, 10) : randInt(6, 8);
          const a = randInt(2, 15);
          const ans = a + b;
          questions.push({
            id: `2a-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} + ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ans}`,
            solutionHtml: `${a} + ${b} = <strong>${ans}</strong>`,
          });
        }
      }
      break;
    }

    case 'A': {
      const isAdd2 = topicId === 'a-add-2digit';
      const isSub2 = topicId === 'a-sub-2digit';

      stepExample = {
        title: isAdd2
          ? 'Contoh Panduan Penjumlahan 2-Digit + 1-Digit (Level A)'
          : isSub2
          ? 'Contoh Panduan Pengurangan 2-Digit - 1-Digit (Level A)'
          : 'Contoh Panduan Pengurangan Lengkap s.d. 20 (Level A)',
        problemHtml: isAdd2
          ? 'Hitunglah: &nbsp; 38 + 7 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]'
          : isSub2
          ? 'Hitunglah: &nbsp; 42 - 6 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]'
          : 'Hitunglah: &nbsp; 15 - 8 = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp; ]',
        steps: isAdd2
          ? ['Langkah 1: 38 + 2 = 40 (sisa 5 dari 7).', 'Langkah 2: 40 + 5 = <strong>45</strong>.']
          : isSub2
          ? ['Langkah 1: 42 - 2 = 40 (sisa 4 dari 6).', 'Langkah 2: 40 - 4 = <strong>36</strong>.']
          : ['Langkah 1: Pecah 15 menjadi 10 dan 5.', 'Langkah 2: (10 - 8) + 5 = 2 + 5 = <strong>7</strong>.'],
      };

      for (let i = 1; i <= totalQuestions; i++) {
        if (isAdd2) {
          const a = randInt(18, 79);
          const b = randInt(4, 9);
          const ans = a + b;
          questions.push({
            id: `a-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} + ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ans}`,
            solutionHtml: `${a} + ${b} = <strong>${ans}</strong>`,
          });
        } else if (isSub2) {
          const a = randInt(21, 85);
          const b = randInt(4, 9);
          const ans = a - b;
          questions.push({
            id: `a-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} - ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ans}`,
            solutionHtml: `${a} - ${b} = <strong>${ans}</strong>`,
          });
        } else {
          // a-sub-advanced (11-20 minus 2-9)
          const b = randInt(4, 9);
          const ans = randInt(2, 9);
          const a = b + ans;
          questions.push({
            id: `a-${i}`,
            number: i,
            difficulty: getDifficulty(i, totalQuestions),
            questionHtml: `${a} - ${b} = &nbsp; [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]`,
            answerText: `${ans}`,
            solutionHtml: `${a} - ${b} = <strong>${ans}</strong>`,
          });
        }
      }
      break;
    }

    case 'B': {
      const isBorrow = topicId === 'b-vert-sub-borrow';
      const isMixed = topicId === 'b-vert-mixed';

      stepExample = {
        title: isBorrow
          ? 'Contoh Panduan Pengurangan Bersusun dengan Meminjam (Level B)'
          : isMixed
          ? 'Contoh Panduan Operasi Bersusun Campuran 3-Digit (Level B)'
          : 'Contoh Panduan Penjumlahan Bersusun dengan Menyimpan (Level B)',
        problemHtml: isBorrow
          ? `<div style="display:inline-block; font-family: monospace; font-size: 16px; line-height: 1.2; text-align: right; border-bottom: 2px solid #000; padding-bottom: 2px;">&nbsp;73<br>-&nbsp;38</div>`
          : `<div style="display:inline-block; font-family: monospace; font-size: 16px; line-height: 1.2; text-align: right; border-bottom: 2px solid #000; padding-bottom: 2px;">&nbsp;48<br>+&nbsp;27</div>`,
        steps: isBorrow
          ? [
              'Langkah 1: Satuan 3 - 8 tidak cukup, pinjam 1 puluhan &rarr; 13 - 8 = 5.',
              'Langkah 2: Puluhan 7 bersisa 6 &rarr; 6 - 3 = 3.',
              'Hasil = <strong>35</strong>.',
            ]
          : [
              'Langkah 1: Satuan 8 + 7 = 15 (tulis 5 di satuan, simpan 1 di puluhan).',
              'Langkah 2: Puluhan 1 + 4 + 2 = 7.',
              'Hasil = <strong>75</strong>.',
            ],
      };

      for (let i = 1; i <= totalQuestions; i++) {
        let isAdd = !isBorrow;
        if (isMixed) {
          isAdd = i % 2 !== 0;
        }

        let a = 0;
        let b = 0;
        if (isMixed) {
          a = randInt(214, 786);
          b = randInt(125, 348);
        } else if (isBorrow) {
          a = randInt(52, 94);
          b = randInt(18, 47);
        } else {
          a = randInt(28, 78);
          b = randInt(15, 49);
        }

        const ans = isAdd ? a + b : a - b;
        const op = isAdd ? '+' : '-';
        questions.push({
          id: `b-${i}`,
          number: i,
          difficulty: getDifficulty(i, totalQuestions),
          questionHtml: `
            <div style="display: inline-block; font-family: monospace; font-size: 16px; text-align: right; line-height: 1.3;">
              &nbsp;${a}<br>
              ${op}&nbsp;${b}<br>
              <div style="border-top: 1px solid #111; width: 100%; min-width: 60px; height: 26px;"></div>
            </div>
          `,
          answerText: `${ans}`,
          solutionHtml: `${a} ${op} ${b} = <strong>${ans}</strong>`,
        });
      }
      break;
    }

    default:
      throw new Error(`Unknown early level: ${levelId}`);
  }

  return { stepExample, questions };
}
