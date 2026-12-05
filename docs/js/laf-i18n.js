(function (root) {
  'use strict';

  /**
   * Approved Standard Trilingual Texts for Laporan Awal Fungsi (LAF)
   * Extracted strictly from IFM-SD-08 V1.1 FINAL (pages 02, 04, 05, 07-13).
   * Do NOT alter wording or add AI-generated interpretations.
   */
  root.IFM_LAF_I18N = {
    ms: {
      frameworkHeader: 'INSAN FUNCTIONAL MAPPING',
      frameworkSub: 'Applied & Empirical Human Function Framework',
      reportTitle: 'LAPORAN AWAL FUNGSI',
      participantNameLabel: 'Nama peserta',
      participantIdLabel: 'ID peserta',
      reportDateLabel: 'Tarikh laporan',
      preliminaryHeading: 'FUNGSI AWAL',
      supportingHeading: 'FUNGSI SOKONGAN',
      notDetected: 'Tidak dikesan',
      usageHeading: 'PANDUAN PENGGUNAAN',
      usagePara1: 'Dapatan ini merupakan petunjuk awal kecenderungan fungsi individu yang perlu disemak dan diuji melalui pengalaman, pemerhatian dan tindakan dalam kehidupan sebenar.',
      usagePara2: 'Laporan ini bukan keputusan muktamad, ujian personaliti, diagnosis atau ramalan.',
      nextStepsHeading: 'LANGKAH SETERUSNYA — DECISION SUPPORT INSTRUMENT (DSI)',
      nextStepsIntro: 'Bagi mendapatkan Decision Support Instrument (DSI), pengguna boleh memilih minimum satu dan maksimum dua daripada kaedah penilaian berikut:',
      methods: [
        'Temu Duga',
        'Semakan Rekod & Pengalaman',
        'Simulasi Tugasan',
        'Pemerhatian Lapangan'
      ],
      nextStepsBody1: 'Penilaian hendaklah dilaksanakan menggunakan borang dan format standard yang disediakan dalam sistem IFM.',
      nextStepsBody2: 'Dapatan penilaian akan dibandingkan dengan LAF bagi menghasilkan rumusan DSI, tertakluk kepada kriteria yang ditetapkan oleh IFM.',
      routeANote: 'Nota Laluan A (LAF Sahaja): Teks di atas bersifat penerangan sahaja; akses modul SD-09 hingga SD-11 ditutup bagi rekod ini.',
      mottoTop: 'DIPERHATI • DIUJI • DIULANG',
      mottoBottom: 'Kita Tidak Menilai, Kita Memahami.',
      footerMeta: 'IFM-SD-08 • Final V1.1 • Instrumen ujian rintis',
      statusCannotDetect: 'DAPATAN TIDAK DAPAT DIKESAN',
      dimensions: {
        SK: {
          name: 'Struktur & Kestabilan',
          desc: 'Kecenderungan untuk menyusun langkah pelaksanaan, mengekalkan keteraturan dan memberikan perhatian kepada konsistensi dalam melaksanakan tanggungjawab.'
        },
        IK: {
          name: 'Interpersonal & Koordinasi',
          desc: 'Kecenderungan untuk berinteraksi, menyelaraskan tindakan dan menghubungkan individu dalam pelaksanaan tanggungjawab bersama.'
        },
        SH: {
          name: 'Strategik & Hala Tuju',
          desc: 'Kecenderungan untuk memberikan perhatian kepada matlamat, keutamaan dan hala tuju dalam menentukan tindakan.'
        },
        PS: {
          name: 'Pemerhatian Situasi',
          desc: 'Kecenderungan untuk memerhatikan keadaan, meneliti maklumat dan memahami perubahan situasi sebelum atau semasa mengambil tindakan.'
        },
        AF: {
          name: 'Adaptif & Fleksibel',
          desc: 'Kecenderungan untuk menyesuaikan pendekatan, meneroka pilihan alternatif dan mengubah cara pelaksanaan mengikut keperluan keadaan.'
        }
      },
      routes: {
        title: 'Pilihan penggunaan LAF',
        prompt: 'Sila pilih laluan yang bersesuaian dengan keperluan anda.',
        confirmLabel: 'Saya memahami dan mengesahkan pilihan saya.',
        confirmBtn: 'SAHKAN & TERUSKAN',
        options: {
          A: {
            title: 'A — LAF Sahaja',
            desc: 'Terima LAF tanpa meneruskan proses mendapatkan Decision Support Instrument (DSI). Proses tamat pada LAF; akses SD-09, SD-10 dan SD-11 ditutup bagi rekod tersebut.'
          },
          B: {
            title: 'B — LAF & Penilaian Lanjut',
            desc: 'Lihat LAF terlebih dahulu. Pilih dan jalankan penilaian menggunakan borang standard IFM. Dapatan dimuktamadkan, dibandingkan dan DSI dikeluarkan tertakluk kepada kriteria.'
          },
          C: {
            title: 'C — Penilaian Bebas',
            desc: 'LAF dikunci dan tidak dipaparkan. Pilih dan jalankan penilaian menggunakan borang standard IFM. Selepas penilaian tersebut dimuktamadkan dan dikunci, buka LAF untuk perbandingan. DSI tertakluk kepada kriteria.'
          }
        }
      }
    },
    en: {
      frameworkHeader: 'INSAN FUNCTIONAL MAPPING',
      frameworkSub: 'Applied & Empirical Human Function Framework',
      reportTitle: 'PRELIMINARY FUNCTIONAL REPORT (LAF)',
      participantNameLabel: 'Participant name',
      participantIdLabel: 'Participant ID',
      reportDateLabel: 'Report date',
      preliminaryHeading: 'PRELIMINARY FUNCTION',
      supportingHeading: 'SUPPORTING FUNCTION',
      notDetected: 'Not detected',
      usageHeading: 'USAGE GUIDELINES',
      usagePara1: 'These findings are preliminary indicators of individual functional tendencies that should be reviewed and tested through experience, observation and action in real-world settings.',
      usagePara2: 'This report is not a final conclusion, a personality test, a diagnosis or a prediction.',
      nextStepsHeading: 'NEXT STEPS — DECISION SUPPORT INSTRUMENT (DSI)',
      nextStepsIntro: 'To obtain a Decision Support Instrument (DSI), users may select a minimum of one and a maximum of two of the following assessment methods:',
      methods: [
        'Interview',
        'Review of Records & Experience',
        'Task Simulation',
        'Field Observation'
      ],
      nextStepsBody1: 'Assessment must be conducted using the standard forms and formats provided in the IFM system.',
      nextStepsBody2: 'The assessment findings will be compared with the LAF to produce a DSI summary, subject to the criteria established by IFM.',
      routeANote: 'Route A Note (LAF Only): The text above is informational only; access to SD-09 through SD-11 is closed for this record.',
      mottoTop: 'OBSERVE • TEST • REPEAT',
      mottoBottom: 'We Do Not Judge, We Seek to Understand.',
      footerMeta: 'IFM-SD-08 • Final V1.1 • Instrumen ujian rintis',
      statusCannotDetect: 'FINDINGS COULD NOT BE DETECTED',
      dimensions: {
        SK: {
          name: 'Structure & Stability',
          desc: 'A tendency to organise implementation steps, maintain order and pay attention to consistency in carrying out responsibilities.'
        },
        IK: {
          name: 'Interpersonal & Coordination',
          desc: 'A tendency to interact, coordinate actions and connect individuals in carrying out shared responsibilities.'
        },
        SH: {
          name: 'Strategy & Direction',
          desc: 'A tendency to focus on objectives, priorities and direction when determining actions.'
        },
        PS: {
          name: 'Situational Observation',
          desc: 'A tendency to observe situations, examine information and understand changes in circumstances before or while taking action.'
        },
        AF: {
          name: 'Adaptability & Flexibility',
          desc: 'A tendency to adapt approaches, explore alternative options and change methods of implementation according to the needs of the situation.'
        }
      },
      routes: {
        title: 'LAF pathway selection',
        prompt: 'Please select the pathway that suits your needs.',
        confirmLabel: 'I understand and confirm my choice.',
        confirmBtn: 'CONFIRM & CONTINUE',
        options: {
          A: {
            title: 'A — LAF Only',
            desc: 'Receive the LAF without proceeding to obtain a Decision Support Instrument (DSI). The process ends at the LAF; access to SD-09, SD-10 and SD-11 is closed for this record.'
          },
          B: {
            title: 'B — LAF & Further Assessment',
            desc: 'View the LAF first. Select and conduct assessment using the standard IFM forms. Findings are finalised and compared, and the DSI is issued subject to the criteria.'
          },
          C: {
            title: 'C — Independent Assessment',
            desc: 'The LAF is locked and not displayed. Select and conduct assessment using the standard IFM forms. Once the assessment is finalised and locked, the LAF is unlocked for comparison. DSI issuance is subject to the criteria.'
          }
        }
      }
    },
    'zh-Hans': {
      frameworkHeader: 'INSAN FUNCTIONAL MAPPING',
      frameworkSub: 'Applied & Empirical Human Function Framework',
      reportTitle: '初步功能报告（LAF）',
      participantNameLabel: '参与者姓名',
      participantIdLabel: '参与者编号',
      reportDateLabel: '报告日期',
      preliminaryHeading: '初步功能',
      supportingHeading: '支持功能',
      notDetected: '未检测到',
      usageHeading: '使用指南',
      usagePara1: '这些结果是个体功能倾向的初步参考依据，需通过现实生活中的经验、观察和行动进行复核与测试。',
      usagePara2: '本报告并非最终结论，也不是人格测试、诊断或预测。',
      nextStepsHeading: '下一步 — DECISION SUPPORT INSTRUMENT (DSI)',
      nextStepsIntro: '如需获取 Decision Support Instrument (DSI)，用户可从以下评估方式中选择至少一种、最多两种：',
      methods: [
        '访谈',
        '记录与经验审查',
        '任务模拟',
        '现场观察'
      ],
      nextStepsBody1: '评估须使用 IFM 系统提供的标准表格和格式进行。',
      nextStepsBody2: '评估结果将与 LAF 进行比较，并根据 IFM 规定的标准生成 DSI 综合结果。',
      routeANote: '路径 A 说明（仅获取初步功能报告）：以上内容仅供参考；该记录的 SD-09 至 SD-11 访问权限已关闭。',
      mottoTop: '可观察 • 可测试 • 可重复',
      mottoBottom: '我们不作评判，只求理解。',
      footerMeta: 'IFM-SD-08 • Final V1.1 • Instrumen ujian rintis',
      statusCannotDetect: '未能检测到结果',
      dimensions: {
        SK: {
          name: '结构与稳定性',
          desc: '倾向于安排执行步骤、保持条理，并在履行职责时注重一致性。'
        },
        IK: {
          name: '人际互动与协调',
          desc: '倾向于与他人互动、协调行动，并在共同履行职责时促进人员之间的联系。'
        },
        SH: {
          name: '战略与方向',
          desc: '倾向于在确定行动时关注目标、优先事项和方向。'
        },
        PS: {
          name: '情境观察',
          desc: '倾向于在采取行动之前或过程中观察情况、审视信息并理解情境变化。'
        },
        AF: {
          name: '适应性与灵活性',
          desc: '倾向于根据实际情况的需要调整做法、探索其他选择并改变执行方式。'
        }
      },
      routes: {
        title: '初步功能报告使用路径',
        prompt: '请选择符合您需求的使用路径。',
        confirmLabel: '我已理解并确认我的选择。',
        confirmBtn: '确认并继续',
        options: {
          A: {
            title: 'A — 仅获取初步功能报告',
            desc: '获取初步功能报告（LAF），不继续获取 Decision Support Instrument（DSI）。流程在 LAF 阶段结束；该记录的 SD-09、SD-10 和 SD-11 访问权限关闭。'
          },
          B: {
            title: 'B — 初步功能报告与进一步评估',
            desc: '先查看 LAF，再选择评估方式并使用 IFM 标准表格进行评估。评估结果确认后进行比较，符合条件时发出 DSI。'
          },
          C: {
            title: 'C — 独立评估',
            desc: 'LAF 锁定且不显示。选择评估方式并使用 IFM 标准表格进行评估。评估结果确认并锁定后，解锁 LAF 以进行比较。DSI 的发出须符合规定条件。'
          }
        }
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
