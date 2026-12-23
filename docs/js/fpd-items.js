/**
 * Bank Soalan Rasmi IFM-SD-05 V1.1 — Field Pattern Detector (FPD 1 / FPD 2 / FPD 3)
 * 30 soalan tetap (10 soalan setiap set), tanpa rawakan.
 * ID neutral: FPD1-Q01..FPD3-Q10 (Q10 sepadan dengan kod dalaman 0).
 * Kandungan BM dikunci pada 7 Disember 2026; EN dan Cina Ringkas untuk semakan kesetaraan bahasa.
 * Tiada nama komponen, kod pemetaan, skor, formula atau dapatan disimpan di sini.
 */
window.IFM_FPD_ITEMS = (function () {
  'use strict';

  var SETS = [
    {
      id: 'FPD1',
      label: 'FPD 1',
      ms: [
        {
          id: 'FPD1-Q01',
          num: 1,
          code: 1,
          text: 'Anda lebih mudah memahami sesuatu perkara melalui bahan bacaan bertulis.',
          yesGuide: 'Jika anda lebih mudah memahami melalui bahan bacaan.',
          noGuide: 'Jika anda lebih mudah memahami melalui kaedah lain seperti penerangan lisan.'
        },
        {
          id: 'FPD1-Q02',
          num: 2,
          code: 2,
          text: 'Anda mudah mendekati dan selesa berbual dengan orang lain walaupun baru dikenali.',
          yesGuide: 'Jika anda mudah menegur dan mendekati orang yang belum dikenali.',
          noGuide: 'Jika anda biasanya lebih selesa berbual dengan orang yang sudah dikenali.'
        },
        {
          id: 'FPD1-Q03',
          num: 3,
          code: 3,
          text: 'Anda sering mengubah kaedah dan pendekatan dalam mengurus tugasan dan kehidupan sendiri.',
          yesGuide: 'Jika anda biasanya mengubah cara mengurus urusan sendiri.',
          noGuide: 'Jika anda biasanya mengekalkan kaedah dan ketetapan asal.'
        },
        {
          id: 'FPD1-Q04',
          num: 4,
          code: 4,
          text: 'Anda sering memberikan tumpuan yang mendalam terhadap tugasan atau masalah yang dihadapi.',
          yesGuide: 'Jika anda lebih selesa memberikan tumpuan kepada satu perkara pada satu masa.',
          noGuide: 'Jika anda lebih selesa membahagikan perhatian kepada beberapa perkara pada satu masa.'
        },
        {
          id: 'FPD1-Q05',
          num: 5,
          code: 5,
          text: 'Anda mempunyai ramai kenalan hasil daripada pergaulan melalui media sosial atau majlis yang anda hadiri.',
          yesGuide: 'Jika anda mempunyai ramai kenalan yang terjalin melalui media sosial atau majlis yang anda hadiri.',
          noGuide: 'Jika hubungan anda kebanyakannya terjalin dalam lingkungan rakan belajar, pekerjaan atau tugasan.'
        },
        {
          id: 'FPD1-Q06',
          num: 6,
          code: 6,
          text: 'Anda bersedia memimpin dan memikul tanggungjawab sekiranya berlaku kegagalan.',
          yesGuide: 'Jika anda lebih selesa memikul tanggungjawab sebagai pemimpin.',
          noGuide: 'Jika anda lebih selesa melaksanakan arahan dan menyokong kepimpinan orang lain.'
        },
        {
          id: 'FPD1-Q07',
          num: 7,
          code: 7,
          text: 'Anda cenderung mempercayai gerak hati walaupun belum mempunyai bukti yang jelas.',
          yesGuide: 'Jika gerak hati sering mempengaruhi pertimbangan anda sebelum memperoleh bukti.',
          noGuide: 'Jika anda biasanya menunggu bukti yang jelas sebelum membuat pertimbangan.'
        },
        {
          id: 'FPD1-Q08',
          num: 8,
          code: 8,
          text: 'Anda lebih mudah memahami sesuatu melalui penerangan yang terperinci dan tersusun.',
          yesGuide: 'Jika anda lebih selesa menerima penerangan yang terperinci dan tersusun.',
          noGuide: 'Jika penerangan ringkas dengan maklumat asas sudah memadai bagi anda.'
        },
        {
          id: 'FPD1-Q09',
          num: 9,
          code: 9,
          text: 'Anda mempunyai lebihan wang sebanyak RM2,000. Seorang kenalan buat pertama kalinya meminta bantuan RM300 kerana menghadapi kesusahan, tetapi belum bersedia menjelaskan masalahnya. Adakah anda bersedia memberikan bantuan?',
          yesGuide: 'Jika anda bersedia memberikan bantuan walaupun belum mendapat penjelasan lengkap.',
          noGuide: 'Jika anda lebih selesa mendapatkan penjelasan yang meyakinkan sebelum memberikan bantuan.'
        },
        {
          id: 'FPD1-Q10',
          num: 10,
          code: 0,
          text: 'Anda suka berkongsi idea baharu dan unik walaupun belum terbukti keberkesanannya.',
          yesGuide: 'Jika anda selesa berkongsi idea walaupun belum diuji keberkesanannya.',
          noGuide: 'Jika anda lebih selesa berkongsi idea yang telah diuji keberkesanannya.'
        }
      ],
      en: [
        {
          id: 'FPD1-Q01',
          num: 1,
          code: 1,
          text: 'You find it easier to understand something through written reading materials.',
          yesGuide: 'If you find it easier to understand through reading.',
          noGuide: 'If you find it easier to understand through other methods, such as verbal explanations.'
        },
        {
          id: 'FPD1-Q02',
          num: 2,
          code: 2,
          text: 'You find it easy to approach and feel comfortable talking to others, even those you have just met.',
          yesGuide: 'If you find it easy to greet and approach people you do not know.',
          noGuide: 'If you usually feel more comfortable talking to people you already know.'
        },
        {
          id: 'FPD1-Q03',
          num: 3,
          code: 3,
          text: 'You often change methods and approaches in managing your tasks and personal life.',
          yesGuide: 'If you usually change the way you manage your own affairs.',
          noGuide: 'If you usually maintain the original methods and arrangements.'
        },
        {
          id: 'FPD1-Q04',
          num: 4,
          code: 4,
          text: 'You often focus deeply on the task or problem at hand.',
          yesGuide: 'If you feel more comfortable focusing on one thing at a time.',
          noGuide: 'If you feel more comfortable dividing your attention among several things at a time.'
        },
        {
          id: 'FPD1-Q05',
          num: 5,
          code: 5,
          text: 'You have many acquaintances through social media or events you have attended.',
          yesGuide: 'If you have made many acquaintances through social media or events you have attended.',
          noGuide: 'If most of your relationships are formed through studies, work or tasks.'
        },
        {
          id: 'FPD1-Q06',
          num: 6,
          code: 6,
          text: 'You are willing to lead and take responsibility if there is a failure.',
          yesGuide: 'If you feel more comfortable taking responsibility as a leader.',
          noGuide: 'If you feel more comfortable following instructions and supporting others\u2019 leadership.'
        },
        {
          id: 'FPD1-Q07',
          num: 7,
          code: 7,
          text: 'You tend to trust your intuition even when you do not yet have clear evidence.',
          yesGuide: 'If intuition often influences your judgement before you obtain evidence.',
          noGuide: 'If you usually wait for clear evidence before making a judgement.'
        },
        {
          id: 'FPD1-Q08',
          num: 8,
          code: 8,
          text: 'You find it easier to understand something through detailed and organised explanations.',
          yesGuide: 'If you feel more comfortable receiving detailed and organised explanations.',
          noGuide: 'If a brief explanation containing basic information is sufficient for you.'
        },
        {
          id: 'FPD1-Q09',
          num: 9,
          code: 9,
          text: 'You have RM2,000 in spare money. For the first time, an acquaintance asks you for RM300 in assistance because they are facing difficulties, but they are not yet ready to explain their problem. Are you willing to help?',
          yesGuide: 'If you are willing to help even without a complete explanation.',
          noGuide: 'If you feel more comfortable receiving a convincing explanation before helping.'
        },
        {
          id: 'FPD1-Q10',
          num: 10,
          code: 0,
          text: 'You like sharing new and unique ideas even when their effectiveness has not yet been proven.',
          yesGuide: 'If you feel comfortable sharing ideas even before their effectiveness has been tested.',
          noGuide: 'If you feel more comfortable sharing ideas whose effectiveness has been tested.'
        }
      ],
      'zh-Hans': [
        {
          id: 'FPD1-Q01',
          num: 1,
          code: 1,
          text: '您通过书面阅读材料更容易理解事物。',
          yesGuide: '如果您通过阅读更容易理解。',
          noGuide: '如果您通过口头讲解等其他方式更容易理解。'
        },
        {
          id: 'FPD1-Q02',
          num: 2,
          code: 2,
          text: '即使是刚认识的人，您也容易主动接近并自在地与他们交谈。',
          yesGuide: '如果您容易主动向陌生人打招呼并接近他们。',
          noGuide: '如果您通常更愿意与已经认识的人交谈。'
        },
        {
          id: 'FPD1-Q03',
          num: 3,
          code: 3,
          text: '您经常改变处理任务和个人生活的方式与方法。',
          yesGuide: '如果您通常会改变处理个人事务的方式。',
          noGuide: '如果您通常会保持原有的方法和安排。'
        },
        {
          id: 'FPD1-Q04',
          num: 4,
          code: 4,
          text: '您经常深入专注于手头的任务或所面对的问题。',
          yesGuide: '如果您更习惯一次专注于一件事。',
          noGuide: '如果您更习惯同时将注意力分配给几件事。'
        },
        {
          id: 'FPD1-Q05',
          num: 5,
          code: 5,
          text: '您通过社交媒体或参加的活动结识了许多人。',
          yesGuide: '如果您通过社交媒体或参加的活动结识了许多人。',
          noGuide: '如果您的人际关系主要来自学习、工作或共同任务。'
        },
        {
          id: 'FPD1-Q06',
          num: 6,
          code: 6,
          text: '您愿意担任领导角色，并在出现失败时承担责任。',
          yesGuide: '如果您更愿意承担领导者的责任。',
          noGuide: '如果您更愿意执行指示并支持他人的领导工作。'
        },
        {
          id: 'FPD1-Q07',
          num: 7,
          code: 7,
          text: '即使尚无明确证据，您也倾向于相信自己的直觉。',
          yesGuide: '如果在获得证据之前，直觉经常影响您的判断。',
          noGuide: '如果您通常会等到有明确证据后才作出判断。'
        },
        {
          id: 'FPD1-Q08',
          num: 8,
          code: 8,
          text: '通过详细而有条理的讲解，您更容易理解事物。',
          yesGuide: '如果您更习惯接受详细而有条理的讲解。',
          noGuide: '如果包含基本信息的简短讲解对您来说已经足够。'
        },
        {
          id: 'FPD1-Q09',
          num: 9,
          code: 9,
          text: '您有2,000令吉的余钱。一位熟人第一次向您请求300令吉的帮助，因为对方遇到了困难，但还未准备好说明问题。您愿意提供帮助吗？',
          yesGuide: '如果您即使没有得到完整的解释也愿意提供帮助。',
          noGuide: '如果您更愿意在获得令人信服的解释后才提供帮助。'
        },
        {
          id: 'FPD1-Q10',
          num: 10,
          code: 0,
          text: '即使尚未证明成效，您也喜欢分享新颖独特的想法。',
          yesGuide: '如果您愿意分享尚未验证成效的想法。',
          noGuide: '如果您更愿意分享已经过成效检验的想法。'
        }
      ]
    },
    {
      id: 'FPD2',
      label: 'FPD 2',
      ms: [
        {
          id: 'FPD2-Q01',
          num: 1,
          code: 1,
          text: 'Apabila menerima sesuatu maklumat baharu, anda cenderung mencari maklumat tambahan melalui bahan bacaan atau semakan menggunakan AI untuk memahaminya dengan lebih mendalam.',
          yesGuide: 'Jika anda biasanya mencari maklumat tambahan melalui bahan bacaan atau AI.',
          noGuide: 'Jika anda lebih selesa mendapatkan maklumat dan penjelasan daripada kenalan atau rakan sekerja.'
        },
        {
          id: 'FPD2-Q02',
          num: 2,
          code: 2,
          text: 'Dalam melaksanakan sesuatu tugasan, anda lebih selesa bertukar pandangan dengan orang lain.',
          yesGuide: 'Jika anda lebih selesa melibatkan orang lain dalam perbincangan.',
          noGuide: 'Jika anda lebih selesa membuat pertimbangan sendiri.'
        },
        {
          id: 'FPD2-Q03',
          num: 3,
          code: 3,
          text: 'Apabila merancang sesuatu, anda lebih mengutamakan hasil dan risiko jangka panjang berbanding keperluan semasa.',
          yesGuide: 'Jika anda biasanya memberikan keutamaan kepada hasil dan risiko jangka panjang.',
          noGuide: 'Jika anda biasanya memberikan keutamaan kepada keadaan dan keperluan mendesak semasa.'
        },
        {
          id: 'FPD2-Q04',
          num: 4,
          code: 4,
          text: 'Anda lebih selesa menyelesaikan satu tugasan sebelum memberikan perhatian kepada tugasan lain.',
          yesGuide: 'Jika anda lebih selesa menumpukan perhatian kepada satu tugasan sehingga selesai.',
          noGuide: 'Jika anda lebih selesa mengendalikan beberapa tugasan secara bergilir.'
        },
        {
          id: 'FPD2-Q05',
          num: 5,
          code: 5,
          text: 'Anda lebih mengutamakan aktiviti yang hasilnya dapat dikongsikan secara terbuka dengan masyarakat atau pengikut media sosial anda.',
          yesGuide: 'Jika anda biasanya selesa berkongsi hasil usaha anda secara terbuka.',
          noGuide: 'Jika anda lebih selesa berkongsi hasil usaha dalam lingkungan kenalan sahaja, kecuali bagi tujuan perniagaan.'
        },
        {
          id: 'FPD2-Q06',
          num: 6,
          code: 6,
          text: 'Dalam sesuatu aktiviti berkumpulan, anda turut memastikan ahli pasukan terurus dengan baik walaupun anda bukan pemimpin pasukan tersebut.',
          yesGuide: 'Jika anda biasanya turut mengambil inisiatif membantu dan memastikan ahli pasukan dapat melaksanakan tanggungjawab masing-masing.',
          noGuide: 'Jika anda lebih selesa memberikan kepercayaan kepada setiap ahli untuk melaksanakan tanggungjawab masing-masing.'
        },
        {
          id: 'FPD2-Q07',
          num: 7,
          code: 7,
          text: 'Apabila berhadapan dengan situasi yang sukar untuk membuat keputusan, anda turut mengambil kira gerak hati dalam pertimbangan anda.',
          yesGuide: 'Jika anda biasanya mempertimbangkan gerak hati bersama maklumat yang tersedia sebelum membuat keputusan.',
          noGuide: 'Jika anda biasanya membuat keputusan berdasarkan hujah dan fakta yang jelas.'
        },
        {
          id: 'FPD2-Q08',
          num: 8,
          code: 8,
          text: 'Anda lebih selesa apabila langkah pelaksanaan sesuatu tugasan atau urusan telah ditetapkan dan difahami sepenuhnya sebelum anda bermula.',
          yesGuide: 'Jika anda lebih selesa memahami langkah pelaksanaan dengan jelas sebelum memulakan tugasan.',
          noGuide: 'Jika rangka kerja asas dan panduan daripada pemimpin sudah memadai untuk anda memulakan tugasan.'
        },
        {
          id: 'FPD2-Q09',
          num: 9,
          code: 9,
          text: 'Seorang kenalan menghubungi anda dan meminta untuk berjumpa kerana menghadapi masalah keluarga. Anda bersedia mencari ruang untuk mendengar masalahnya walaupun sedang sibuk dengan urusan sendiri.',
          yesGuide: 'Jika anda bersedia meluangkan masa untuk mendengar walaupun belum pasti dapat menyelesaikan masalahnya.',
          noGuide: 'Jika anda lebih selesa berjumpa setelah yakin dapat memberikan bantuan untuk menyelesaikan masalahnya.'
        },
        {
          id: 'FPD2-Q10',
          num: 10,
          code: 0,
          text: 'Dalam kehidupan, anda sentiasa mencari perkara baharu untuk dicuba dan dikongsikan bagi mewujudkan keceriaan, termasuk dalam persahabatan dan hubungan dengan orang lain.',
          yesGuide: 'Jika anda biasanya berminat meneroka perkara unik dan di luar kebiasaan.',
          noGuide: 'Jika anda lebih selesa menggunakan cara yang biasa dan telah terbukti berkesan.'
        }
      ],
      en: [
        {
          id: 'FPD2-Q01',
          num: 1,
          code: 1,
          text: 'When you receive new information, you tend to look for additional information through reading materials or by consulting AI to understand it more deeply.',
          yesGuide: 'If you usually seek additional information through reading materials or AI.',
          noGuide: 'If you feel more comfortable obtaining information and explanations from acquaintances or colleagues.'
        },
        {
          id: 'FPD2-Q02',
          num: 2,
          code: 2,
          text: 'When carrying out a task, you feel more comfortable exchanging views with others.',
          yesGuide: 'If you feel more comfortable involving others in discussions.',
          noGuide: 'If you feel more comfortable making your own judgement.'
        },
        {
          id: 'FPD2-Q03',
          num: 3,
          code: 3,
          text: 'When planning something, you prioritise long-term outcomes and risks over current needs.',
          yesGuide: 'If you usually prioritise long-term outcomes and risks.',
          noGuide: 'If you usually prioritise current circumstances and urgent needs.'
        },
        {
          id: 'FPD2-Q04',
          num: 4,
          code: 4,
          text: 'You feel more comfortable completing one task before turning your attention to another.',
          yesGuide: 'If you feel more comfortable focusing on one task until it is completed.',
          noGuide: 'If you feel more comfortable alternating between several tasks.'
        },
        {
          id: 'FPD2-Q05',
          num: 5,
          code: 5,
          text: 'You prioritise activities whose results can be shared openly with the public or your social media followers.',
          yesGuide: 'If you usually feel comfortable sharing the results of your efforts openly.',
          noGuide: 'If you feel more comfortable sharing the results of your efforts only within your circle of acquaintances, except for business purposes.'
        },
        {
          id: 'FPD2-Q06',
          num: 6,
          code: 6,
          text: 'In a group activity, you also ensure that team members are well managed even when you are not the team leader.',
          yesGuide: 'If you usually take the initiative to help and ensure team members can fulfil their respective responsibilities.',
          noGuide: 'If you feel more comfortable trusting each member to fulfil their own responsibilities.'
        },
        {
          id: 'FPD2-Q07',
          num: 7,
          code: 7,
          text: 'When facing a situation in which it is difficult to make a decision, you also take your intuition into account.',
          yesGuide: 'If you usually consider intuition alongside available information before making a decision.',
          noGuide: 'If you usually make decisions based on clear arguments and facts.'
        },
        {
          id: 'FPD2-Q08',
          num: 8,
          code: 8,
          text: 'You feel more comfortable when the steps for carrying out a task or matter have been established and fully understood before you begin.',
          yesGuide: 'If you feel more comfortable clearly understanding the steps before starting a task.',
          noGuide: 'If a basic framework and guidance from a leader are sufficient for you to start a task.'
        },
        {
          id: 'FPD2-Q09',
          num: 9,
          code: 9,
          text: 'An acquaintance contacts you and asks to meet because of a family problem. You are willing to find time to listen even when you are busy with your own affairs.',
          yesGuide: 'If you are willing to make time to listen even when you are not sure you can resolve the problem.',
          noGuide: 'If you feel more comfortable meeting after you are confident you can help resolve the problem.'
        },
        {
          id: 'FPD2-Q10',
          num: 10,
          code: 0,
          text: 'In life, you are always looking for new things to try and share to create joy, including in friendships and relationships with others.',
          yesGuide: 'If you are usually interested in exploring unique and unusual things.',
          noGuide: 'If you feel more comfortable using familiar methods that have proven effective.'
        }
      ],
      'zh-Hans': [
        {
          id: 'FPD2-Q01',
          num: 1,
          code: 1,
          text: '收到新信息时，您倾向于通过阅读材料或使用人工智能（AI）查询更多信息，以深入理解。',
          yesGuide: '如果您通常通过阅读材料或AI查找更多信息。',
          noGuide: '如果您更愿意向熟人或同事获取信息和解释。'
        },
        {
          id: 'FPD2-Q02',
          num: 2,
          code: 2,
          text: '执行任务时，您更愿意与他人交流意见。',
          yesGuide: '如果您更愿意让他人参与讨论。',
          noGuide: '如果您更愿意独立作出判断。'
        },
        {
          id: 'FPD2-Q03',
          num: 3,
          code: 3,
          text: '制定计划时，相比当前需求，您更重视长期成果和风险。',
          yesGuide: '如果您通常优先考虑长期成果和风险。',
          noGuide: '如果您通常优先考虑当前情况和紧迫需求。'
        },
        {
          id: 'FPD2-Q04',
          num: 4,
          code: 4,
          text: '您更习惯完成一项任务后再关注其他任务。',
          yesGuide: '如果您更习惯专注于一项任务直至完成。',
          noGuide: '如果您更习惯轮流处理多项任务。'
        },
        {
          id: 'FPD2-Q05',
          num: 5,
          code: 5,
          text: '您更重视成果能够公开与大众或社交媒体关注者分享的活动。',
          yesGuide: '如果您通常愿意公开分享自己的努力成果。',
          noGuide: '如果除商业用途外，您更愿意只在熟人圈内分享自己的努力成果。'
        },
        {
          id: 'FPD2-Q06',
          num: 6,
          code: 6,
          text: '在集体活动中，即使您不是团队负责人，也会协助确保团队成员得到妥善管理。',
          yesGuide: '如果您通常会主动帮助并确保团队成员能够履行各自的职责。',
          noGuide: '如果您更愿意信任每位成员自行履行各自的职责。'
        },
        {
          id: 'FPD2-Q07',
          num: 7,
          code: 7,
          text: '面对难以作出决定的情况时，您也会在判断中考虑自己的直觉。',
          yesGuide: '如果您通常在作出决定前结合直觉和现有信息进行考虑。',
          noGuide: '如果您通常依据明确的论据和事实作出决定。'
        },
        {
          id: 'FPD2-Q08',
          num: 8,
          code: 8,
          text: '在开始一项任务或事务之前，如果执行步骤已确定且您已充分理解，您会更自在。',
          yesGuide: '如果您更习惯在开始任务之前清楚理解执行步骤。',
          noGuide: '如果基本框架和负责人的指导已足以让您开始任务。'
        },
        {
          id: 'FPD2-Q09',
          num: 9,
          code: 9,
          text: '一位熟人联系您，希望见面谈谈家庭问题。即使您正忙于自己的事务，也愿意抽出时间倾听。',
          yesGuide: '如果您即使不确定能否解决对方的问题，也愿意抽出时间倾听。',
          noGuide: '如果您更愿意在确信自己能帮助解决问题后再见面。'
        },
        {
          id: 'FPD2-Q10',
          num: 10,
          code: 0,
          text: '在生活中，您总是寻找新事物来尝试和分享，以增添欢乐，包括在友谊和与他人的关系中。',
          yesGuide: '如果您通常有兴趣探索独特而不同寻常的事物。',
          noGuide: '如果您更愿意采用熟悉且已证明有效的方法。'
        }
      ]
    },
    {
      id: 'FPD3',
      label: 'FPD 3',
      ms: [
        {
          id: 'FPD3-Q01',
          num: 1,
          code: 1,
          text: 'Anda menjadikan membaca sebagai salah satu hobi utama anda.',
          yesGuide: 'Jika membaca merupakan salah satu hobi utama anda.',
          noGuide: 'Jika anda lebih mengutamakan aktiviti atau hobi lain.'
        },
        {
          id: 'FPD3-Q02',
          num: 2,
          code: 2,
          text: 'Anda mudah menyesuaikan diri dalam pergaulan dengan kenalan baharu.',
          yesGuide: 'Jika anda mudah menjalinkan persahabatan dengan kenalan baharu.',
          noGuide: 'Jika anda biasanya memerlukan masa untuk mengenali seseorang sebelum menjalinkan persahabatan.'
        },
        {
          id: 'FPD3-Q03',
          num: 3,
          code: 3,
          text: 'Dalam melaksanakan sesuatu tugasan, anda sentiasa bersedia dengan perancangan kedua sekiranya perancangan pertama gagal.',
          yesGuide: 'Jika anda biasanya menyediakan beberapa pilihan perancangan sebelum memulakan sesuatu.',
          noGuide: 'Jika anda lebih selesa memastikan perancangan utama jelas dan kukuh sebelum memulakan sesuatu.'
        },
        {
          id: 'FPD3-Q04',
          num: 4,
          code: 4,
          text: 'Apabila berminat terhadap sesuatu perkara, anda biasanya sanggup menghabiskan masa yang panjang untuk mendalaminya.',
          yesGuide: 'Jika anda biasanya memberikan tumpuan yang berpanjangan terhadap perkara yang diminati atau ingin diketahui.',
          noGuide: 'Jika anda lebih selesa membahagikan masa untuk meneroka pelbagai perkara yang diminati.'
        },
        {
          id: 'FPD3-Q05',
          num: 5,
          code: 5,
          text: 'Anda berpandangan bahawa masyarakat lebih mudah memberikan perhatian kepada seseorang yang berpakaian dan berkereta mewah.',
          yesGuide: 'Jika anda berpandangan bahawa penampilan dan kemewahan lebih mudah menarik perhatian masyarakat.',
          noGuide: 'Jika anda berpandangan bahawa ilmu dan keupayaan seseorang lebih menarik perhatian masyarakat.'
        },
        {
          id: 'FPD3-Q06',
          num: 6,
          code: 6,
          text: 'Anda akan bersikap tegas dalam menyelia ahli kumpulan sekiranya kesilapan yang sama dilakukan secara berulang.',
          yesGuide: 'Jika ketegasan merupakan pendekatan utama anda dalam situasi tersebut.',
          noGuide: 'Jika anda lebih mengutamakan pendekatan lain seperti nasihat dan motivasi.'
        },
        {
          id: 'FPD3-Q07',
          num: 7,
          code: 7,
          text: 'Sewaktu minum petang bersama rakan, anda tiba-tiba berasa tidak tenang. Anda terdorong untuk mengajak rakan berpindah ke meja lain walaupun tiada perkara aneh yang kelihatan di sekeliling anda.',
          yesGuide: 'Jika anda bersedia bertindak berdasarkan gerak hati walaupun belum mengetahui sebabnya.',
          noGuide: 'Jika anda lebih selesa menilai keadaan sebenar di sekeliling sebelum mengambil tindakan.'
        },
        {
          id: 'FPD3-Q08',
          num: 8,
          code: 8,
          text: 'Apabila mempunyai urusan yang memerlukan anda meninggalkan rumah selama lebih daripada sebulan, anda lebih selesa mengurus sendiri segala persediaan sebelum berangkat.',
          yesGuide: 'Jika anda lebih selesa mengurus sendiri keperluan dan persediaan tersebut.',
          noGuide: 'Jika anda selesa menyerahkan sebahagian urusan persediaan kepada individu yang dipercayai.'
        },
        {
          id: 'FPD3-Q09',
          num: 9,
          code: 9,
          text: 'Apabila seorang kenalan menghadapi kegagalan akibat kesilapannya sendiri, anda masih bersedia memberikan sokongan kepadanya.',
          yesGuide: 'Jika anda bersedia memberikan sokongan walaupun kegagalan tersebut berpunca daripada kesilapannya sendiri.',
          noGuide: 'Jika anda lebih memilih untuk memberinya ruang belajar daripada kesilapan dan memperbaiki diri.'
        },
        {
          id: 'FPD3-Q10',
          num: 10,
          code: 0,
          text: 'Anda lebih menyukai tugasan yang memberikan kebebasan untuk menentukan waktu bekerja sendiri.',
          yesGuide: 'Jika anda lebih berminat dengan tugasan yang mempunyai waktu pelaksanaan yang fleksibel.',
          noGuide: 'Jika anda lebih selesa dengan jadual kerja yang teratur dan waktu bekerja yang tetap.'
        }
      ],
      en: [
        {
          id: 'FPD3-Q01',
          num: 1,
          code: 1,
          text: 'You make reading one of your main hobbies.',
          yesGuide: 'If reading is one of your main hobbies.',
          noGuide: 'If you give greater priority to other activities or hobbies.'
        },
        {
          id: 'FPD3-Q02',
          num: 2,
          code: 2,
          text: 'You find it easy to adjust socially when interacting with new acquaintances.',
          yesGuide: 'If you find it easy to form friendships with new acquaintances.',
          noGuide: 'If you usually need time to get to know someone before forming a friendship.'
        },
        {
          id: 'FPD3-Q03',
          num: 3,
          code: 3,
          text: 'When carrying out a task, you are always prepared with a second plan in case the first plan fails.',
          yesGuide: 'If you usually prepare several planning options before starting something.',
          noGuide: 'If you feel more comfortable ensuring the main plan is clear and solid before starting something.'
        },
        {
          id: 'FPD3-Q04',
          num: 4,
          code: 4,
          text: 'When you are interested in something, you are usually willing to spend a long time exploring it in depth.',
          yesGuide: 'If you usually focus for an extended period on things that interest you or that you want to learn about.',
          noGuide: 'If you feel more comfortable dividing your time among various interests.'
        },
        {
          id: 'FPD3-Q05',
          num: 5,
          code: 5,
          text: 'You believe that society is more likely to pay attention to someone who wears luxurious clothes and drives a luxury car.',
          yesGuide: 'If you believe appearance and luxury are more likely to attract public attention.',
          noGuide: 'If you believe a person\u2019s knowledge and abilities attract more public attention.'
        },
        {
          id: 'FPD3-Q06',
          num: 6,
          code: 6,
          text: 'You will be firm when supervising group members if the same mistake is made repeatedly.',
          yesGuide: 'If firmness is your main approach in this situation.',
          noGuide: 'If you prioritise other approaches such as advice and motivation.'
        },
        {
          id: 'FPD3-Q07',
          num: 7,
          code: 7,
          text: 'While having afternoon tea with friends, you suddenly feel uneasy. You feel inclined to ask your friends to move to another table even though nothing unusual is visible around you.',
          yesGuide: 'If you are willing to act on intuition even without knowing the reason.',
          noGuide: 'If you feel more comfortable assessing the actual surroundings before taking action.'
        },
        {
          id: 'FPD3-Q08',
          num: 8,
          code: 8,
          text: 'When you have affairs that require you to be away from home for more than a month, you feel more comfortable managing all preparations yourself before leaving.',
          yesGuide: 'If you feel more comfortable managing those needs and preparations yourself.',
          noGuide: 'If you feel comfortable entrusting some of the preparations to someone you trust.'
        },
        {
          id: 'FPD3-Q09',
          num: 9,
          code: 9,
          text: 'When an acquaintance experiences failure because of their own mistake, you are still willing to support them.',
          yesGuide: 'If you are willing to provide support even though the failure resulted from their own mistake.',
          noGuide: 'If you prefer to give them space to learn from their mistake and improve themselves.'
        },
        {
          id: 'FPD3-Q10',
          num: 10,
          code: 0,
          text: 'You prefer tasks that give you the freedom to decide your own working hours.',
          yesGuide: 'If you are more interested in tasks with flexible working times.',
          noGuide: 'If you feel more comfortable with an organised work schedule and fixed working hours.'
        }
      ],
      'zh-Hans': [
        {
          id: 'FPD3-Q01',
          num: 1,
          code: 1,
          text: '您将阅读作为自己的主要爱好之一。',
          yesGuide: '如果阅读是您的主要爱好之一。',
          noGuide: '如果您更重视其他活动或爱好。'
        },
        {
          id: 'FPD3-Q02',
          num: 2,
          code: 2,
          text: '与新认识的人交往时，您容易适应。',
          yesGuide: '如果您容易与新认识的人建立友谊。',
          noGuide: '如果您通常需要时间了解一个人后才建立友谊。'
        },
        {
          id: 'FPD3-Q03',
          num: 3,
          code: 3,
          text: '执行任务时，您总会准备第二套计划，以防第一套计划失败。',
          yesGuide: '如果您通常在开始做事前准备几种计划方案。',
          noGuide: '如果您更愿意先确保主要计划清晰可靠再开始做事。'
        },
        {
          id: 'FPD3-Q04',
          num: 4,
          code: 4,
          text: '当您对某件事感兴趣时，通常愿意花很长时间深入了解。',
          yesGuide: '如果您通常会长时间专注于感兴趣或想了解的事物。',
          noGuide: '如果您更愿意分配时间探索多种感兴趣的事物。'
        },
        {
          id: 'FPD3-Q05',
          num: 5,
          code: 5,
          text: '您认为社会大众更容易关注穿着奢华、驾驶豪车的人。',
          yesGuide: '如果您认为外表和奢华更容易吸引大众的关注。',
          noGuide: '如果您认为一个人的知识和能力更能吸引大众的关注。'
        },
        {
          id: 'FPD3-Q06',
          num: 6,
          code: 6,
          text: '如果团队成员反复犯同样的错误，您在督导时会采取严厉的态度。',
          yesGuide: '如果态度坚定是您在这种情况下的主要做法。',
          noGuide: '如果您更重视建议和鼓励等其他做法。'
        },
        {
          id: 'FPD3-Q07',
          num: 7,
          code: 7,
          text: '与朋友喝下午茶时，您突然感到不安。即使周围没有任何明显异常，您还是想邀请朋友换到另一张桌子。',
          yesGuide: '如果您即使不知道原因，也愿意根据直觉采取行动。',
          noGuide: '如果您更愿意先判断周围的实际情况再采取行动。'
        },
        {
          id: 'FPD3-Q08',
          num: 8,
          code: 8,
          text: '当您因事务需要离家一个月以上时，您更愿意在出发前亲自处理所有准备工作。',
          yesGuide: '如果您更愿意亲自处理这些需求和准备工作。',
          noGuide: '如果您愿意把部分准备工作交给值得信任的人。'
        },
        {
          id: 'FPD3-Q09',
          num: 9,
          code: 9,
          text: '当一位熟人因自己的错误而遭遇失败时，您仍愿意给予支持。',
          yesGuide: '如果您即使知道失败源于对方自身的错误，也愿意提供支持。',
          noGuide: '如果您更愿意给对方空间，让其从错误中学习并自我改进。'
        },
        {
          id: 'FPD3-Q10',
          num: 10,
          code: 0,
          text: '您更喜欢可以自由决定自己工作时间的任务。',
          yesGuide: '如果您更喜欢执行时间灵活的任务。',
          noGuide: '如果您更习惯有条理的工作安排和固定的工作时间。'
        }
      ]
    }
  ];

  function getFlatItems(lang) {
    var safeLang = (lang === 'en' || lang === 'zh-Hans') ? lang : 'ms';
    var flat = [];
    for (var s = 0; s < SETS.length; s++) {
      var setObj = SETS[s];
      var list = setObj[safeLang] || setObj.ms;
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        flat.push({
          setId: setObj.id,
          setLabel: setObj.label,
          setIndex: s,
          globalIndex: flat.length,
          id: item.id,
          num: item.num,
          code: item.code,
          text: item.text,
          yesGuide: item.yesGuide,
          noGuide: item.noGuide
        });
      }
    }
    return flat;
  }

  return {
    VERSION: 'SD-05 V1.1',
    TOTAL_SETS: SETS.length,
    ITEMS_PER_SET: 10,
    TOTAL_ITEMS: 30,
    DURATION_MS: 60000,
    sets: SETS,
    getFlatItems: getFlatItems
  };
})();
