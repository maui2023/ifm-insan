(function (root) {
  'use strict';

  /**
   * Approved Standard Trilingual Texts for:
   * - IFM-SD-08 FINAL V3.4 (Employer & Organisational Assessment)
   * - IFM-SD-09 V1.4 (DSI Processing Guide)
   * - IFM-SD-10 V1.3 (Decision Support Instrument / DSI)
   */
  root.IFM_DSI_I18N = {
    ms: {
      sd09: {
        title: 'PENILAIAN MAJIKAN & ORGANISASI',
        guideHeading: 'PANDUAN PENILAIAN',
        guidePara1: 'Sila jawab berdasarkan tindakan, cara kerja, respons atau rekod pelaksanaan tugasan individu yang dikenal pasti melalui kaedah penilaian yang dipilih.',
        guidePara2: 'Penilaian hendaklah berdasarkan dapatan sebenar, bukan tanggapan umum terhadap prestasi individu.',
        guideSelectOne: 'Pilih satu jawapan bagi setiap indikator.',
        optYesDesc: 'YA — Dapatan penilaian menyokong kenyataan tersebut.',
        optNoDesc: 'TIDAK — Terdapat dapatan penilaian yang tidak menyokong kenyataan tersebut.',
        optBdDesc: 'BELUM DAPAT DINILAI — Maklumat yang tersedia belum mencukupi untuk membuat penilaian.',
        optYes: 'YA',
        optNo: 'TIDAK',
        optBd: 'BELUM DAPAT DINILAI',
        secA: 'A. MAKLUMAT PENILAIAN',
        participantName: 'Nama Peserta',
        participantId: 'ID Peserta',
        orgName: 'Nama Organisasi (Pilihan)',
        evaluatorName: 'Nama Penilai (Wajib)',
        evaluatorRole: 'Jawatan / Peranan Penilai (Wajib)',
        assessmentDate: 'Tarikh Penilaian (Wajib)',
        secB: 'B. PEMILIHAN KAEDAH PENILAIAN',
        secBHint: 'Sila pilih minimum satu dan maksimum empat kaedah penilaian.',
        methods: {
          M01: 'Temu Duga',
          M02: 'Semakan Rekod & Pengalaman',
          M03: 'Simulasi Tugasan',
          M04: 'Pemerhatian Lapangan'
        },
        indicators: [
          'Individu mudah memahami tugasan dan maklumat tambahan melalui bahan bacaan.',
          'Individu mudah menyesuaikan diri dan menjalin hubungan dengan rakan sekerja.',
          'Individu dapat memberikan cadangan dan pendekatan alternatif apabila perancangan asal tidak dapat dilaksanakan.',
          'Individu mampu mengekalkan tumpuan terhadap sesuatu tugasan sehingga selesai.',
          'Individu mampu menarik minat dan menggalakkan orang lain untuk menyertai sesuatu aktiviti atau usaha bersama.',
          'Individu boleh membantu atau menyelaras tugasan dan tanggungjawab ahli pasukan.',
          'Individu dapat mengenal pasti perubahan atau kemungkinan masalah sebelum perkara tersebut menjadi jelas kepada orang lain.',
          'Individu memastikan setiap keperluan dan pelaksanaan sesuatu tugasan disusun dengan baik.',
          'Individu menunjukkan keprihatinan dan kesediaan membantu rakan yang menghadapi kesukaran.',
          'Individu mengemukakan idea atau pendekatan baharu dalam melaksanakan sesuatu tugasan.'
        ],
        allRequired: 'Semua indikator wajib dijawab.',
        confirmMethodLabel: 'Saya mengesahkan bahawa jawapan diberikan berdasarkan penilaian yang telah dijalankan.',
        secCTitle: 'C. PENGESAHAN PENAMATAN PENILAIAN',
        secCDesc1: 'Anda telah melengkapkan sekurang-kurangnya satu kaedah penilaian yang dipilih.',
        secCDesc2: 'Anda boleh meneruskan kaedah yang belum lengkap atau menamatkan penilaian berdasarkan kaedah yang telah dilengkapkan.',
        secCAgree: 'Saya bersetuju menamatkan penilaian berdasarkan kaedah yang telah dilengkapkan. Selepas pengesahan, dapatan dikunci dan kaedah yang tidak diteruskan tidak boleh disambung bagi rekod ini.',
        confirmAndLock: 'SAHKAN & KUNCI',
        statusLabels: {
          INCOMPLETE: 'Penilaian belum lengkap.',
          AWAITING_CONFIRMATION: 'Menunggu pengesahan.',
          LOCKED: 'Penilaian telah dimuktamadkan dan dikunci.',
          NOT_CONTINUED: 'Kaedah tidak diteruskan.',
          ERROR: 'Ralat pemprosesan.'
        }
      },
      dsi: {
        frameworkHeader: 'INSAN FUNCTIONAL MAPPING',
        frameworkSub: 'Applied & Empirical Human Function Framework',
        docTitle: 'DECISION SUPPORT INSTRUMENT',
        participantNameLabel: 'Nama peserta',
        orgNameLabel: 'Nama organisasi',
        participantIdLabel: 'ID peserta',
        reportDateLabel: 'Tarikh laporan',
        methodsLabel: 'Kaedah penilaian',
        pathwayB: 'Laluan penilaian B: Penilaian selepas melihat dapatan LAF.',
        pathwayC: 'Laluan penilaian C: Penilaian tanpa melihat dapatan LAF terlebih dahulu.',
        categories: {
          DOMINANT: {
            heading: 'FUNGSI DOMINAN',
            def: 'Fungsi yang menunjukkan sokongan paling kukuh berdasarkan sumber perbandingan yang digunakan.'
          },
          SUPPORTING: {
            heading: 'FUNGSI SOKONGAN',
            def: 'Fungsi tambahan yang dikenal pasti berdasarkan dapatan daripada sumber perbandingan yang digunakan.'
          }
        },
        notDetected: 'Tidak dikesan',
        usageHeading: 'PANDUAN PENGGUNAAN',
        usagePara1: 'Dapatan DSI merupakan rumusan perbandingan antara Laporan Awal Fungsi dan penilaian organisasi untuk menyokong pemahaman fungsi, bimbingan dan pembangunan individu.',
        usagePara2: 'DSI tidak menggantikan sistem penilaian organisasi dan tidak boleh dijadikan asas tunggal dalam membuat keputusan terhadap individu.',
        dsiPlusHeading: 'PERMOHONAN DSI PLUS',
        dsiPlusBody: 'Majikan atau organisasi yang memerlukan dapatan tambahan berkaitan Bakat boleh mengemukakan permohonan DSI PLUS secara berasingan, tertakluk kepada ketetapan IFM.',
        bdNoticeHeading: 'MAKLUMAN PENILAIAN',
        bdNoticeBody: 'Sebahagian indikator belum dapat dinilai. Dapatan laporan ini dirumuskan berdasarkan maklumat penilaian yang tersedia.',
        notDetectedTitle: 'DAPATAN DSI TIDAK DAPAT DIKESAN',
        notDetectedBody: 'Dapatan penilaian organisasi belum memenuhi kriteria pengeluaran DSI. Paparan status sahaja; DSI rasmi tidak dikeluarkan. LAF asal dikekalkan.',
        statusClosed: 'Akses DSI ditutup.',
        statusIncomplete: 'Penilaian belum lengkap.',
        statusAwaiting: 'Menunggu pengesahan.',
        statusPending: 'Menunggu pemprosesan.',
        statusError: 'Ralat pemprosesan.',
        mottoTop: 'DIPERHATI • DIUJI • DIULANG',
        mottoBottom: 'Kita Tidak Menilai, Kita Memahami.',
        footerMeta: 'IFM-SD-10 • V1.3 • Instrumen ujian rintis'
      }
    },
    en: {
      sd09: {
        title: 'EMPLOYER & ORGANISATIONAL ASSESSMENT',
        guideHeading: 'ASSESSMENT GUIDELINES',
        guidePara1: 'Please answer based on the individual\'s actions, working methods, responses or task execution records identified through the selected assessment method.',
        guidePara2: 'The assessment should be based on actual findings, rather than general impressions of the individual\'s performance.',
        guideSelectOne: 'Select one answer for each indicator.',
        optYesDesc: 'YES — The assessment findings support the statement.',
        optNoDesc: 'NO — There are assessment findings that do not support the statement.',
        optBdDesc: 'NOT YET ASSESSABLE — The available information is insufficient to make an assessment.',
        optYes: 'YES',
        optNo: 'NO',
        optBd: 'NOT YET ASSESSABLE',
        secA: 'A. ASSESSMENT INFORMATION',
        participantName: 'Participant Name',
        participantId: 'Participant ID',
        orgName: 'Organisation Name (Optional)',
        evaluatorName: 'Assessor Name (Required)',
        evaluatorRole: 'Assessor Position / Role (Required)',
        assessmentDate: 'Assessment Date (Required)',
        secB: 'B. ASSESSMENT METHOD SELECTION',
        secBHint: 'Please select a minimum of one and a maximum of four assessment methods.',
        methods: {
          M01: 'Interview',
          M02: 'Review of Records & Experience',
          M03: 'Task Simulation',
          M04: 'Field Observation'
        },
        indicators: [
          'The individual readily understands tasks and additional information through reading materials.',
          'The individual readily adapts and builds relationships with colleagues.',
          'The individual can offer suggestions and alternative approaches when the original plan cannot be implemented.',
          'The individual is able to maintain focus on a task until it is completed.',
          'The individual is able to attract interest and encourage others to participate in a shared activity or effort.',
          'The individual can assist with or coordinate the tasks and responsibilities of team members.',
          'The individual can identify changes or potential problems before they become apparent to others.',
          'The individual ensures that all task requirements and implementation are well organised.',
          'The individual shows concern and willingness to help colleagues facing difficulties.',
          'The individual proposes new ideas or approaches in carrying out a task.'
        ],
        allRequired: 'All indicators must be answered.',
        confirmMethodLabel: 'I confirm that the answers provided are based on the assessment conducted.',
        secCTitle: 'C. ASSESSMENT COMPLETION CONFIRMATION',
        secCDesc1: 'You have completed at least one selected assessment method.',
        secCDesc2: 'You may continue the remaining methods or conclude the assessment using the completed methods.',
        secCAgree: 'I agree to conclude the assessment using the completed methods. Upon confirmation, the findings will be locked and methods not continued cannot be resumed for this record.',
        confirmAndLock: 'CONFIRM & LOCK',
        statusLabels: {
          INCOMPLETE: 'Assessment incomplete.',
          AWAITING_CONFIRMATION: 'Awaiting confirmation.',
          LOCKED: 'Assessment finalised and locked.',
          NOT_CONTINUED: 'Method not continued.',
          ERROR: 'Processing error.'
        }
      },
      dsi: {
        frameworkHeader: 'INSAN FUNCTIONAL MAPPING',
        frameworkSub: 'Applied & Empirical Human Function Framework',
        docTitle: 'DECISION SUPPORT INSTRUMENT',
        participantNameLabel: 'Participant name',
        orgNameLabel: 'Organisation name',
        participantIdLabel: 'Participant ID',
        reportDateLabel: 'Report date',
        methodsLabel: 'Assessment methods',
        pathwayB: 'Assessment pathway B: Assessment conducted after viewing the LAF findings.',
        pathwayC: 'Assessment pathway C: Assessment conducted without viewing the LAF findings beforehand.',
        categories: {
          DOMINANT: {
            heading: 'DOMINANT FUNCTION',
            def: 'A function showing the strongest support based on the comparison sources used.'
          },
          SUPPORTING: {
            heading: 'SUPPORTING FUNCTION',
            def: 'An additional function identified based on findings from the comparison sources used.'
          }
        },
        notDetected: 'Not detected',
        usageHeading: 'USAGE GUIDELINES',
        usagePara1: 'The DSI findings are a summary of the comparison between the Preliminary Functional Report (LAF) and the organisational assessment to support understanding of individual functions, guidance and development.',
        usagePara2: 'The DSI does not replace organisational assessment systems and must not be used as the sole basis for decisions concerning an individual.',
        dsiPlusHeading: 'DSI PLUS REQUEST',
        dsiPlusBody: 'Employers or organisations requiring additional findings on Talent may submit a separate request for DSI PLUS, subject to IFM requirements.',
        bdNoticeHeading: 'ASSESSMENT NOTICE',
        bdNoticeBody: 'Some indicators could not yet be assessed. The findings in this report are summarised based on the available assessment information.',
        notDetectedTitle: 'DSI FINDINGS COULD NOT BE DETECTED',
        notDetectedBody: 'Organisational assessment findings have not met the criteria for issuing a DSI. This is a status display only; no official DSI is issued. The original LAF is retained.',
        statusClosed: 'DSI access closed.',
        statusIncomplete: 'Assessment incomplete.',
        statusAwaiting: 'Awaiting confirmation.',
        statusPending: 'Processing pending.',
        statusError: 'Processing error.',
        mottoTop: 'OBSERVE • TEST • REPEAT',
        mottoBottom: 'We Do Not Judge, We Seek to Understand.',
        footerMeta: 'IFM-SD-10 • V1.3 • Instrumen ujian rintis'
      }
    },
    'zh-Hans': {
      sd09: {
        title: '雇主与组织评估',
        guideHeading: '评估指南',
        guidePara1: '请根据所选评估方式了解到的个人实际行动、工作方式、回应或任务执行记录作答。',
        guidePara2: '评估应以实际评估结果为依据，而不是基于对个人整体表现的一般印象。',
        guideSelectOne: '每项评估指标请选择一个答案。',
        optYesDesc: '是 — 评估结果支持该陈述。',
        optNoDesc: '否 — 有评估结果不支持该陈述。',
        optBdDesc: '暂无法评估 — 现有信息不足以作出评估。',
        optYes: '是',
        optNo: '否',
        optBd: '暂无法评估',
        secA: 'A. 评估基本信息',
        participantName: '参与者姓名',
        participantId: '参与者编号',
        orgName: '组织名称（选填）',
        evaluatorName: '评估人员姓名（必填）',
        evaluatorRole: '评估人员职务 / 角色（必填）',
        assessmentDate: '评估日期（必填）',
        secB: 'B. 评估方式选择',
        secBHint: '请选择至少一种、最多四种评估方式。',
        methods: {
          M01: '访谈',
          M02: '记录与经验审查',
          M03: '任务模拟',
          M04: '现场观察'
        },
        indicators: [
          '该人员能够通过阅读材料轻松理解任务及补充信息。',
          '该人员能够较容易地适应环境并与同事建立关系。',
          '当原定计划无法实施时，该人员能够提出建议和替代方案。',
          '该人员能够持续专注于一项任务，直至完成。',
          '该人员能够引起他人的兴趣，并鼓励他人参与共同活动或行动。',
          '该人员能够协助或协调团队成员的任务与职责。',
          '该人员能够在变化或潜在问题对他人变得明显之前识别它们。',
          '该人员确保任务的各项需求及执行安排井然有序。',
          '该人员关心遇到困难的同事，并愿意提供帮助。',
          '该人员在执行任务时提出新的想法或方法。'
        ],
        allRequired: '所有评估指标均须作答。',
        confirmMethodLabel: '我确认所提供的答案均基于已进行的评估。',
        secCTitle: 'C. 评估结束确认',
        secCDesc1: '您已完成至少一种所选评估方式。',
        secCDesc2: '您可以继续尚未完成的评估方式，也可以根据已完成的方式结束本次评估。',
        secCAgree: '我同意根据已完成的评估方式结束评估。确认后，结果将被锁定，未继续的评估方式无法在本记录中恢复。',
        confirmAndLock: '确认并锁定',
        statusLabels: {
          INCOMPLETE: '评估尚未完成。',
          AWAITING_CONFIRMATION: '等待确认。',
          LOCKED: '评估已确认并锁定。',
          NOT_CONTINUED: '该评估方式未继续进行。',
          ERROR: '处理错误。'
        }
      },
      dsi: {
        frameworkHeader: 'INSAN FUNCTIONAL MAPPING',
        frameworkSub: 'Applied & Empirical Human Function Framework',
        docTitle: 'DECISION SUPPORT INSTRUMENT（DSI）',
        participantNameLabel: '参与者姓名',
        orgNameLabel: '组织名称',
        participantIdLabel: '参与者编号',
        reportDateLabel: '报告日期',
        methodsLabel: '评估方式',
        pathwayB: '评估路径 B：在查看 LAF 结果后进行评估。',
        pathwayC: '评估路径 C：在未事先查看 LAF 结果的情况下进行评估。',
        categories: {
          DOMINANT: {
            heading: '主导功能',
            def: '根据所采用的比较来源，获得最强支持的功能。'
          },
          SUPPORTING: {
            heading: '支持功能',
            def: '根据所采用的比较来源的结果所识别出的其他功能。'
          }
        },
        notDetected: '未检测到',
        usageHeading: '使用指南',
        usagePara1: 'DSI 结果是初步功能报告（LAF）与组织评估的比较总结，旨在支持对个体功能的理解、指导和发展。',
        usagePara2: 'DSI 不取代组织现有的评估体系，也不得作为对个人作出决定的唯一依据。',
        dsiPlusHeading: 'DSI PLUS 申请',
        dsiPlusBody: '如需获取有关天赋的补充结果，雇主或组织可另行申请 DSI PLUS，须符合 IFM 的规定。',
        bdNoticeHeading: '评估说明',
        bdNoticeBody: '部分指标暂无法评估。本报告的结果根据现有评估信息汇总得出。',
        notDetectedTitle: '未能检测到 DSI 结果',
        notDetectedBody: '组织评估结果尚未达到发出 DSI 的标准。此处仅显示状态，不发出正式 DSI。保留原有 LAF。',
        statusClosed: 'DSI 访问权限已关闭。',
        statusIncomplete: '评估尚未完成。',
        statusAwaiting: '等待确认。',
        statusPending: '等待处理。',
        statusError: '处理错误。',
        mottoTop: '可观察 • 可测试 • 可重复',
        mottoBottom: '我们不作评判，只求理解。',
        footerMeta: 'IFM-SD-10 • V1.3 • Instrumen ujian rintis'
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
