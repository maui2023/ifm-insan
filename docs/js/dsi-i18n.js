(function (root) {
  'use strict';

  /**
   * Approved Standard Trilingual Texts for:
   * - IFM-SD-09 V3.1 FINAL (Employer & Organisational Assessment)
   * - IFM-SD-10 V1.2 (Comparison Analysis)
   * - IFM-SD-11 V1.1 FINAL (Decision Support Instrument / DSI)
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
        secBHint: 'Sila pilih minimum satu dan maksimum dua kaedah penilaian.',
        methods: {
          M01: 'Temu Duga',
          M02: 'Semakan Rekod & Pengalaman',
          M03: 'Simulasi Tugasan',
          M04: 'Pemerhatian Lapangan'
        },
        indicators: [
          'Individu menyusun langkah pelaksanaan sebelum memulakan sesuatu tugasan.',
          'Individu meneliti maklumat atau keadaan terlebih dahulu sebelum mengambil tindakan.',
          'Individu mendapatkan pandangan pihak lain sebelum menentukan tindakan bersama.',
          'Individu menyesuaikan cara pelaksanaan apabila rancangan asal terganggu.',
          'Individu memastikan hasil utama yang ingin dicapai jelas terlebih dahulu sebelum menyusun langkah pelaksanaan.',
          'Individu menyelaraskan tindakan dengan pihak lain dalam melaksanakan tanggungjawab bersama.',
          'Individu mengambil kira kesan jangka panjang dalam cadangan atau tindakan yang diambil.',
          'Individu mengekalkan penggunaan kaedah yang telah menunjukkan keberkesanannya.',
          'Individu meneroka pendekatan alternatif apabila diberi ruang, walaupun sudah mempunyai kaedah yang biasa digunakan.',
          'Individu mengenal pasti perubahan keadaan di sekeliling semasa melaksanakan tugasan.'
        ],
        allRequired: 'Semua indikator wajib dijawab.',
        confirmMethodLabel: 'Saya mengesahkan bahawa jawapan diberikan berdasarkan penilaian yang telah dijalankan.',
        secCTitle: 'C. PENGESAHAN PENAMATAN PENILAIAN',
        secCDesc1: 'Anda telah melengkapkan satu daripada dua kaedah penilaian yang dipilih.',
        secCDesc2: 'Anda boleh meneruskan kaedah kedua atau menamatkan penilaian berdasarkan satu kaedah yang telah dilengkapkan.',
        secCAgree: 'Saya bersetuju menamatkan penilaian dengan hanya satu kaedah yang telah dilengkapkan. Selepas pengesahan, dapatan dikunci dan kaedah kedua tidak boleh diteruskan bagi rekod penilaian ini.',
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
        docTitle: 'DECISION SUPPORT INSTRUMENT (DSI)',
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
            def: 'Fungsi yang menunjukkan persamaan antara semua sumber perbandingan yang digunakan.'
          },
          SUPPORTING: {
            heading: 'FUNGSI SOKONGAN',
            def: 'Fungsi yang mendapat sokongan daripada dua daripada tiga sumber perbandingan.'
          },
          DEVELOPABLE: {
            heading: 'FUNGSI YANG BOLEH DIBANGUNKAN',
            def: 'Fungsi yang mendapat petunjuk daripada satu sumber penilaian organisasi sahaja dan boleh diterokai melalui pembangunan lanjut.'
          }
        },
        notDetected: 'Tidak dikesan',
        usageHeading: 'PANDUAN PENGGUNAAN',
        usagePara1: 'Dapatan DSI merupakan rumusan perbandingan antara Laporan Awal Fungsi dan penilaian organisasi untuk menyokong pemahaman fungsi, bimbingan dan pembangunan individu.',
        usagePara2: 'DSI tidak menggantikan sistem penilaian organisasi dan tidak boleh dijadikan asas tunggal dalam membuat keputusan terhadap individu.',
        bdNoticeHeading: 'MAKLUMAN KETERBATASAN PENILAIAN',
        bdNoticeBody: 'Sebahagian indikator belum dapat dinilai. Dapatan laporan ini dirumuskan berdasarkan maklumat penilaian yang tersedia.',
        notDetectedTitle: 'DAPATAN DSI TIDAK DAPAT DIKESAN',
        notDetectedBody: 'Dapatan penilaian organisasi belum memenuhi kriteria pengeluaran DSI. Paparan status sahaja; DSI rasmi tidak dikeluarkan. LAF asal dikekalkan.',
        statusClosed: 'Akses DSI ditutup.',
        statusIncomplete: 'Penilaian belum lengkap.',
        statusAwaiting: 'Menunggu pengesahan.',
        mottoTop: 'DIPERHATI • DIUJI • DIULANG',
        mottoBottom: 'Kita Tidak Menilai, Kita Memahami.',
        footerMeta: 'IFM-SD-11 • Final V1.1 • Instrumen ujian rintis'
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
        secBHint: 'Please select a minimum of one and a maximum of two assessment methods.',
        methods: {
          M01: 'Interview',
          M02: 'Review of Records & Experience',
          M03: 'Task Simulation',
          M04: 'Field Observation'
        },
        indicators: [
          'The individual organises the steps for carrying out a task before starting it.',
          'The individual examines the information or situation before taking action.',
          'The individual seeks the views of others before deciding on a shared course of action.',
          'The individual adapts the way a task is carried out when the original plan is disrupted.',
          'The individual ensures that the main outcome to be achieved is clear before organising the steps for carrying it out.',
          'The individual coordinates actions with others when carrying out shared responsibilities.',
          'The individual takes long-term implications into account in the suggestions made or actions taken.',
          'The individual continues using methods that have demonstrated their effectiveness.',
          'The individual explores alternative approaches when given the opportunity, even when a familiar method is already in use.',
          'The individual identifies changes in the surrounding situation while carrying out a task.'
        ],
        allRequired: 'All indicators must be answered.',
        confirmMethodLabel: 'I confirm that the answers provided are based on the assessment conducted.',
        secCTitle: 'C. ASSESSMENT COMPLETION CONFIRMATION',
        secCDesc1: 'You have completed one of the two selected assessment methods.',
        secCDesc2: 'You may proceed with the second method or conclude the assessment based on the completed method.',
        secCAgree: 'I agree to conclude the assessment using only one completed method. Upon confirmation, the findings will be locked and the second method cannot be continued for this assessment record.',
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
        docTitle: 'DECISION SUPPORT INSTRUMENT (DSI)',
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
            def: 'A function that shows agreement across all comparison sources used.'
          },
          SUPPORTING: {
            heading: 'SUPPORTING FUNCTION',
            def: 'A function supported by two of the three comparison sources.'
          },
          DEVELOPABLE: {
            heading: 'FUNCTION FOR FURTHER DEVELOPMENT',
            def: 'A function indicated by only one organisational assessment source that may be explored through further development.'
          }
        },
        notDetected: 'Not detected',
        usageHeading: 'USAGE GUIDELINES',
        usagePara1: 'The DSI findings are a summary of the comparison between the Preliminary Functional Report (LAF) and the organisational assessment to support understanding of individual functions, guidance and development.',
        usagePara2: 'The DSI does not replace organisational assessment systems and must not be used as the sole basis for decisions concerning an individual.',
        bdNoticeHeading: 'ASSESSMENT NOTICE',
        bdNoticeBody: 'Some indicators could not yet be assessed. The findings in this report are summarised based on the available assessment information.',
        notDetectedTitle: 'DSI FINDINGS COULD NOT BE DETECTED',
        notDetectedBody: 'Organisational assessment findings have not met the criteria for issuing a DSI. This is a status display only; no official DSI is issued. The original LAF is retained.',
        statusClosed: 'DSI access closed.',
        statusIncomplete: 'Assessment incomplete.',
        statusAwaiting: 'Awaiting confirmation.',
        mottoTop: 'OBSERVE • TEST • REPEAT',
        mottoBottom: 'We Do Not Judge, We Seek to Understand.',
        footerMeta: 'IFM-SD-11 • Final V1.1 • Instrumen ujian rintis'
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
        secBHint: '请选择至少一种、最多两种评估方式。',
        methods: {
          M01: '访谈',
          M02: '记录与经验审查',
          M03: '任务模拟',
          M04: '现场观察'
        },
        indicators: [
          '该人员在开始一项任务之前，会先安排任务的执行步骤。',
          '该人员在采取行动之前，会先了解并分析相关信息或实际情况。',
          '该人员在确定共同行动方案之前，会先听取他人的意见。',
          '当原有计划受到干扰时，该人员会调整任务的执行方式。',
          '该人员在安排执行步骤之前，会先确保需要达成的主要结果已经明确。',
          '该人员在履行共同责任时，会与他人协调行动。',
          '该人员在提出建议或采取行动时，会考虑其长期影响。',
          '该人员会继续使用已经显示出成效的方法。',
          '即使已经有自己熟悉的方法，该人员在有机会的情况下，仍会探索其他做法。',
          '该人员在执行任务的过程中，能够识别周围情况的变化。'
        ],
        allRequired: '所有评估指标均须作答。',
        confirmMethodLabel: '我确认所提供的答案均基于已进行的评估。',
        secCTitle: 'C. 评估结束确认',
        secCDesc1: '您已完成所选两种评估方式中的一种。',
        secCDesc2: '您可以继续进行第二种评估方式，也可以根据已完成的一种评估方式结束本次评估。',
        secCAgree: '我同意仅使用已完成的一种评估方式结束本次评估。确认后，评估结果将被锁定，本评估记录中的第二种评估方式将无法继续进行。',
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
            def: '在所有采用的比较来源中均显示一致性的功能。'
          },
          SUPPORTING: {
            heading: '支持功能',
            def: '在三个比较来源中获得其中两个来源支持的功能。'
          },
          DEVELOPABLE: {
            heading: '可进一步发展的功能',
            def: '仅由一个组织评估来源显示，并可通过进一步发展加以探索的功能。'
          }
        },
        notDetected: '未检测到',
        usageHeading: '使用指南',
        usagePara1: 'DSI 结果是初步功能报告（LAF）与组织评估的比较总结，旨在支持对个体功能的理解、指导和发展。',
        usagePara2: 'DSI 不取代组织现有的评估体系，也不得作为对个人作出决定的唯一依据。',
        bdNoticeHeading: '评估说明',
        bdNoticeBody: '部分指标暂无法评估。本报告的结果根据现有评估信息汇总得出。',
        notDetectedTitle: '未能检测到 DSI 结果',
        notDetectedBody: '组织评估结果尚未达到发出 DSI 的标准。此处仅显示状态，不发出正式 DSI。保留原有 LAF。',
        statusClosed: 'DSI 访问权限已关闭。',
        statusIncomplete: '评估尚未完成。',
        statusAwaiting: '等待确认。',
        mottoTop: '可观察 • 可测试 • 可重复',
        mottoBottom: '我们不作评判，只求理解。',
        footerMeta: 'IFM-SD-11 • Final V1.1 • Instrumen ujian rintis'
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
