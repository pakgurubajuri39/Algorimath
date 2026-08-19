import { GeneratedDocument, StudentInfo } from '../types';

export function generateStandaloneHtml(doc: GeneratedDocument, studentInfo?: Partial<StudentInfo>): string {
  const name = studentInfo?.name || '';
  const date = studentInfo?.date || '';
  const startTime = studentInfo?.startTime || '';
  const endTime = studentInfo?.endTime || '';
  const score = studentInfo?.score || '';

  const isPretest = doc.type === 'pretest';
  const isHomework = doc.type === 'homework';
  const hwConfig = doc.homeworkConfig;

  // Homework Monitoring Table for PR Mode (5-Day Log)
  const homeworkLogHtml = isHomework
    ? `
    <div style="margin-bottom: 20px; border: 1.5px solid #0056b3; border-radius: 6px; overflow: hidden; background: #fff;">
      <div style="background: #0056b3; color: #fff; padding: 7px 12px; font-size: 12px; font-weight: 700; display: flex; justify-content: space-between; align-items: center;">
        <span>TABEL LEMBAR MONITORING PR MANDIRI (HARI NON-KELAS)</span>
        <span style="font-size: 10px; font-weight: normal; background: rgba(255,255,255,0.2); padding: 2px 6px; border-radius: 3px;">
          Porsi: ${hwConfig?.dailySheets || '5–10'} Lembar/Hari &bull; Target: ${hwConfig?.targetMinutes || '15–30'} Menit Sehari
        </span>
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 11px; text-align: center;">
        <thead>
          <tr style="background: #f8fafc; color: #1e293b; font-weight: 600; border-bottom: 1px solid #cbd5e1;">
            <th style="padding: 6px 8px; border: 1px solid #e2e8f0; width: 80px;">Hari Ke-</th>
            <th style="padding: 6px 8px; border: 1px solid #e2e8f0; width: 90px;">Tanggal</th>
            <th style="padding: 6px 8px; border: 1px solid #e2e8f0; width: 100px;">Porsi Lembar</th>
            <th style="padding: 6px 8px; border: 1px solid #e2e8f0; width: 120px;">Waktu Mulai - Selesai</th>
            <th style="padding: 6px 8px; border: 1px solid #e2e8f0; width: 110px;">Durasi (Target 15-30m)</th>
            <th style="padding: 6px 8px; border: 1px solid #e2e8f0; width: 70px;">Skor</th>
            <th style="padding: 6px 8px; border: 1px solid #e2e8f0;">Paraf Orang Tua / Wali</th>
          </tr>
        </thead>
        <tbody>
          ${[1, 2, 3, 4, 5]
            .map(
              (day) => `
            <tr style="background: ${day === (hwConfig?.dayNumber || 1) ? '#eff6ff' : '#fff'};">
              <td style="padding: 6px; border: 1px solid #e2e8f0; font-weight: bold; color: ${day === (hwConfig?.dayNumber || 1) ? '#0056b3' : '#333'};">
                Hari ke-${day} ${day === (hwConfig?.dayNumber || 1) ? '★' : ''}
              </td>
              <td style="padding: 6px; border: 1px solid #e2e8f0;">${day === (hwConfig?.dayNumber || 1) && date ? date : '___ / ___'}</td>
              <td style="padding: 6px; border: 1px solid #e2e8f0;">${hwConfig?.dailySheets || 5} Lembar</td>
              <td style="padding: 6px; border: 1px solid #e2e8f0;">${day === (hwConfig?.dayNumber || 1) && startTime ? `${startTime} - ${endTime || '___'}` : '__:__ - __:__'}</td>
              <td style="padding: 6px; border: 1px solid #e2e8f0;">___ Menit</td>
              <td style="padding: 6px; border: 1px solid #e2e8f0;">${day === (hwConfig?.dayNumber || 1) && score ? score : '___'}</td>
              <td style="padding: 6px; border: 1px solid #e2e8f0; color: #888;">________________</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      <div style="background: #f8fafc; padding: 6px 12px; font-size: 10px; color: #64748b; border-top: 1px solid #e2e8f0; font-style: italic;">
        Catatan Bimbingan Rumah: Kerjakan lembar kerja secara mandiri dan fokus tanpa distraksi. Target waktu adalah 15–30 menit/hari.
      </div>
    </div>
  `
    : '';

  // Questions HTML block
  const questionsHtml = doc.questions
    .map(
      (q) => `
      <div class="question-item" id="q-box-${q.number}">
        <div class="q-header">
          <span class="q-num">(${q.number})</span>
          ${q.category ? `<span class="q-cat">${q.category}</span>` : ''}
          <span class="q-diff diff-${q.difficulty}">${q.difficulty.toUpperCase()}</span>
        </div>
        <div class="q-body">
          ${q.questionHtml}
        </div>
      </div>
    `
    )
    .join('\n');

  // Step Example HTML block (for worksheet)
  const exampleHtml = doc.stepExample
    ? `
    <div class="example-box">
      <div class="example-title">${doc.stepExample.title}</div>
      <div class="example-problem"><strong>Soal Contoh:</strong> ${doc.stepExample.problemHtml}</div>
      <div class="example-steps">
        <ol>
          ${doc.stepExample.steps.map((s) => `<li>${s}</li>`).join('')}
        </ol>
      </div>
      ${doc.stepExample.note ? `<div class="example-note"><em>Catatan Penting: ${doc.stepExample.note}</em></div>` : ''}
    </div>
  `
    : '';

  // Diagnostic Rubric HTML block (for pretest)
  const rubricHtml = doc.diagnosticRubric
    ? `
    <div class="rubric-box">
      <div class="rubric-title">PANDUAN PENENTUAN LEVEL SISWA (DIAGNOSTIC RUBRIC)</div>
      <table class="rubric-table">
        <thead>
          <tr>
            <th>Rentang Skor Benar</th>
            <th>Rekomendasi Level Awal</th>
            <th>Keterangan & Catatan Pembelajaran</th>
          </tr>
        </thead>
        <tbody>
          ${doc.diagnosticRubric
            .map(
              (r) => `
            <tr>
              <td class="rubric-score"><strong>${r.scoreRange}</strong></td>
              <td class="rubric-level"><strong>${r.recommendedLevel}</strong></td>
              <td>
                <div>${r.description}</div>
                <div class="rubric-mastery"><em>${r.masterySummary}</em></div>
              </td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `
    : '';

  // Answer Key HTML block
  const answerKeyRows = doc.questions
    .map(
      (q) => `
      <tr>
        <td class="ak-num"><strong>(${q.number})</strong></td>
        <td class="ak-ans"><strong>${q.answerText}</strong></td>
        <td class="ak-sol">${q.solutionHtml}</td>
      </tr>
    `
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${doc.title} - Algorimath</title>
    <style>
        * { box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Arial, Helvetica, sans-serif; 
            margin: 20px; 
            color: #111; 
            line-height: 1.5; 
            background-color: #fff;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }
        .no-print { 
            text-align: center; 
            margin-bottom: 20px; 
            background: #f1f5f9; 
            padding: 12px; 
            border-radius: 8px; 
            border: 1px solid #cbd5e1;
        }
        .btn-print { 
            background-color: #0056b3; 
            color: #fff; 
            border: none; 
            padding: 10px 24px; 
            font-size: 14px; 
            font-weight: 600;
            border-radius: 6px; 
            cursor: pointer; 
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            transition: background-color 0.2s;
        }
        .btn-print:hover { 
            background-color: #004085; 
        }
        .sheet-container {
            max-width: 900px;
            margin: 0 auto;
            background: #fff;
        }
        .header-table { 
            width: 100%; 
            border-collapse: collapse; 
            margin-bottom: 16px; 
            border-bottom: 2px solid #000; 
            padding-bottom: 10px; 
        }
        .header-table td { 
            padding: 4px 6px; 
            vertical-align: middle; 
            font-size: 13px;
        }
        .title-brand {
            font-size: 20px; 
            font-weight: 800; 
            letter-spacing: 1.5px; 
            color: #000;
            text-transform: uppercase;
        }
        .level-badge {
            display: inline-block;
            background: #000;
            color: #fff;
            padding: 2px 8px;
            border-radius: 4px;
            font-weight: bold;
            font-size: 13px;
            margin-left: 6px;
        }
        .hw-badge {
            display: inline-block;
            background: #0056b3;
            color: #fff;
            padding: 2px 8px;
            border-radius: 4px;
            font-weight: 700;
            font-size: 11px;
            margin-left: 6px;
            letter-spacing: 0.5px;
        }
        .topic-subtitle {
            font-size: 12px;
            color: #444;
            margin-top: 2px;
        }
        .field-label {
            font-weight: 600;
            color: #333;
        }
        .field-line {
            display: inline-block;
            min-width: 110px;
            border-bottom: 1px solid #222;
            padding-bottom: 1px;
            text-align: center;
        }
        .score-box {
            border: 2px solid #000;
            padding: 4px 8px;
            text-align: center;
            border-radius: 4px;
            min-width: 90px;
        }
        .score-box-title {
            font-size: 10px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .score-box-val {
            font-size: 16px;
            font-weight: bold;
        }
        .hw-guideline-box {
            background: #eff6ff;
            border: 1px solid #bfdbfe;
            border-radius: 4px;
            padding: 8px 12px;
            margin-bottom: 15px;
            font-size: 11.5px;
            color: #1e40af;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        /* Example Box */
        .example-box { 
            border: 1px solid #333; 
            background-color: #f8f9fa; 
            padding: 12px 16px; 
            margin-bottom: 20px; 
            border-radius: 4px; 
        }
        .example-title { 
            font-weight: bold; 
            font-size: 13px;
            text-decoration: underline; 
            margin-bottom: 6px; 
            color: #004085;
            text-transform: uppercase;
        }
        .example-problem {
            font-size: 14px;
            margin-bottom: 6px;
        }
        .example-steps {
            font-size: 13px;
            color: #222;
        }
        .example-steps ol {
            margin: 4px 0 6px 18px;
            padding: 0;
        }
        .example-steps li {
            margin-bottom: 3px;
        }
        .example-note {
            font-size: 11px;
            color: #555;
            border-top: 1px dashed #ccc;
            padding-top: 4px;
            margin-top: 4px;
        }

        /* Questions Grid */
        .questions-grid { 
            display: grid; 
            grid-template-columns: 1fr 1fr; 
            gap: 16px 32px; 
            margin-bottom: 25px; 
        }
        .question-item { 
            border-bottom: 1px dotted #bbb; 
            padding-bottom: 12px; 
            min-height: 72px; 
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .q-header {
            display: flex;
            align-items: center;
            gap: 6px;
            margin-bottom: 4px;
        }
        .q-num { 
            font-weight: 800; 
            font-size: 14px;
            color: #000;
        }
        .q-cat {
            font-size: 10px;
            background: #e2e8f0;
            padding: 1px 5px;
            border-radius: 3px;
            font-weight: 600;
            color: #334155;
        }
        .q-diff {
            font-size: 9px;
            padding: 1px 4px;
            border-radius: 3px;
            margin-left: auto;
            font-weight: bold;
        }
        .diff-mudah { color: #166534; background: #dcfce7; }
        .diff-sedang { color: #854d0e; background: #fef9c3; }
        .diff-menantang { color: #9a3412; background: #ffedd5; }
        .diff-sulit { color: #991b1b; background: #fee2e2; }

        .q-body {
            font-size: 15px;
            color: #111;
            padding-left: 8px;
            line-height: 1.4;
        }

        /* Fraction styling */
        .frac {
            display: inline-flex;
            flex-direction: column;
            vertical-align: middle;
            text-align: center;
            font-size: 0.9em;
            margin: 0 2px;
        }
        .frac .top {
            border-bottom: 1px solid #111;
            padding: 0 3px 1px 3px;
            line-height: 1;
        }
        .frac .bottom {
            padding: 1px 3px 0 3px;
            line-height: 1;
        }
        .mixed-frac {
            display: inline-flex;
            align-items: center;
            vertical-align: middle;
        }
        .mixed-frac .whole {
            font-size: 1.1em;
            font-weight: bold;
            margin-right: 2px;
        }

        /* Rubric Table */
        .rubric-box {
            border: 2px solid #0056b3;
            border-radius: 6px;
            padding: 14px;
            margin-bottom: 24px;
            background: #f8fafc;
        }
        .rubric-title {
            font-weight: bold;
            font-size: 14px;
            color: #0056b3;
            margin-bottom: 10px;
            text-align: center;
            letter-spacing: 0.5px;
        }
        .rubric-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 12px;
        }
        .rubric-table th, .rubric-table td {
            border: 1px solid #cbd5e1;
            padding: 6px 8px;
            vertical-align: top;
        }
        .rubric-table th {
            background: #0056b3;
            color: #fff;
            text-align: left;
        }
        .rubric-score { width: 22%; color: #004085; }
        .rubric-level { width: 25%; color: #0f172a; }
        .rubric-mastery { font-size: 11px; color: #475569; margin-top: 2px; }

        /* Answer Key */
        .answer-key-section {
            margin-top: 20px;
        }
        .ak-title {
            font-size: 16px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-bottom: 2px solid #000;
            padding-bottom: 6px;
            margin-bottom: 14px;
            color: #111;
        }
        .ak-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
        }
        .ak-table th, .ak-table td {
            border: 1px solid #e2e8f0;
            padding: 6px 10px;
            vertical-align: top;
        }
        .ak-table th {
            background: #f1f5f9;
            color: #1e293b;
            font-weight: 700;
            text-align: left;
        }
        .ak-num { width: 45px; text-align: center; background: #fafafa; }
        .ak-ans { width: 140px; color: #0056b3; }
        .ak-sol { color: #333; }

        /* Footer */
        .footer { 
            text-align: center; 
            margin-top: 30px; 
            font-size: 12px; 
            color: #555; 
            border-top: 1px solid #ddd; 
            padding-top: 8px; 
            letter-spacing: 0.5px;
        }

        /* Print Page Break */
        .page-break { 
            page-break-before: always; 
            break-before: page;
        }

        @media print {
            .no-print { display: none !important; }
            body { margin: 0; padding: 10mm; }
            .sheet-container { max-width: 100%; }
            .question-item { min-height: 80px; }
            .page-break { page-break-before: always !important; }
        }
    </style>
</head>
<body>
    <div class="no-print">
        <button class="btn-print" onclick="window.print()">Cetak / Simpan PDF</button>
    </div>

    <div class="sheet-container">
        <!-- HEADER IDENTITAS -->
        <table class="header-table">
            <tr>
                <td style="width: 55%;">
                    <div class="title-brand">
                        ALGORIMATH ${isPretest ? 'PLACEMENT TEST' : isHomework ? 'PR MANDIRI' : 'WORKSHEET'}
                        <span class="level-badge">${doc.level}</span>
                        ${isHomework ? `<span class="hw-badge">${hwConfig?.dayLabel || 'PR Non-Kelas'}</span>` : ''}
                    </div>
                    <div class="topic-subtitle">
                        <strong>Materi:</strong> ${doc.topic} &bull; <em>${doc.gradeLabel}</em>
                    </div>
                    ${
                      isHomework
                        ? `
                    <div style="font-size: 11px; color: #0056b3; margin-top: 3px; font-weight: 600;">
                        <strong>Porsi PR:</strong> ${hwConfig?.dailySheets || '5–10'} Lembar/Hari &bull; <strong>Target Waktu:</strong> ${hwConfig?.targetMinutes || '15–30'} Menit Sehari (${doc.questions.length} Soal)
                    </div>`
                        : doc.targetSheets
                        ? `
                    <div style="font-size: 11px; color: #0056b3; margin-top: 3px; font-weight: 500;">
                        <strong>Ketentuan Lembar:</strong> ${doc.targetSheets} &bull; <strong>Total:</strong> ${doc.questions.length} Soal
                    </div>`
                        : ''
                    }
                </td>
                <td style="width: 30%;">
                    <div><span class="field-label">Nama:</span> <span class="field-line">${name || '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'}</span></div>
                    <div style="margin-top: 3px;"><span class="field-label">Tgl:</span> <span class="field-line">${date || '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'}</span></div>
                    <div style="margin-top: 3px; font-size: 11px; color: #444;">
                        Mulai: <span class="field-line" style="min-width: 45px;">${startTime || '__:__'}</span> &nbsp;
                        Selesai: <span class="field-line" style="min-width: 45px;">${endTime || '__:__'}</span>
                    </div>
                    ${
                      isHomework
                        ? `<div style="margin-top: 3px; font-size: 11px; color: #333;"><span class="field-label">Paraf Ortu:</span> <span class="field-line" style="min-width: 75px;">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span></div>`
                        : ''
                    }
                </td>
                <td style="width: 15%; text-align: right;">
                    <div class="score-box" ${isHomework ? 'style="border-color: #0056b3;"' : ''}>
                        <div class="score-box-title" ${isHomework ? 'style="color: #0056b3;"' : ''}>${isHomework ? 'Skor PR' : 'Skor'}</div>
                        <div class="score-box-val">${score ? score + '/100' : '___ / 100'}</div>
                        ${isHomework ? `<div style="font-size: 9px; color: #0056b3; margin-top: 2px;">Target 15-30m</div>` : ''}
                    </div>
                </td>
            </tr>
        </table>

        <!-- GUIDELINE BOX UNTUK PR -->
        ${
          isHomework
            ? `
        <div class="hw-guideline-box">
            <div>
                <strong>Panduan PR Mandiri:</strong> Kerjakan <strong>${hwConfig?.dailySheets || 5} lembar latihan</strong> secara berurutan dan mandiri pada hari non-kelas.
            </div>
            <div style="font-weight: bold; background: #dbeafe; padding: 2px 8px; border-radius: 3px;">
                ⏱ Target: ${hwConfig?.targetMinutes || '15–30'} Menit
            </div>
        </div>`
            : ''
        }

        <!-- CONTOH SOAL BERTAHAP (UNTUK WORKSHEET & PR) -->
        ${exampleHtml}

        <!-- LEMBAR SOAL LATIHAN -->
        <div class="questions-grid">
            ${questionsHtml}
        </div>

        <div class="footer">
            @Copyright by. Pak GuruAI
        </div>

        <!-- HALAMAN KUNCI JAWABAN & LOG MONITORING -->
        <div class="page-break answer-key-section">
            <table class="header-table">
                <tr>
                    <td style="width: 70%;">
                        <div class="title-brand">KUNCI JAWABAN & PEMBAHASAN</div>
                        <div class="topic-subtitle">Algorimath ${isHomework ? 'PR Mandiri ' : ''}${doc.level} &bull; ${doc.topic}</div>
                    </td>
                    <td style="width: 30%; text-align: right; font-size: 11px; color: #555;">
                        ${isHomework ? 'Panduan Pembimbing / Orang Tua' : 'Dokumen Panduan Pendidik'}
                    </td>
                </tr>
            </table>

            ${homeworkLogHtml}
            ${rubricHtml}

            <table class="ak-table">
                <thead>
                    <tr>
                        <th class="ak-num">No</th>
                        <th class="ak-ans">Kunci Jawaban</th>
                        <th class="ak-sol">Langkah Penyelesaian / Catatan Pengerjaan</th>
                    </tr>
                </thead>
                <tbody>
                    ${answerKeyRows}
                </tbody>
            </table>

            <div class="footer">
                @Copyright by. Pak GuruAI
            </div>
        </div>
    </div>
</body>
</html>`;
}
