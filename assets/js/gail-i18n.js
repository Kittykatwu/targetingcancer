// Archery Rx — wording for the Gail model risk calculator, English and Simplified Chinese.
// Question order and categories follow NCI's Breast Cancer Risk Assessment Tool.
window.GAIL_I18N = {
  en: {
    sections: [
      {
        title: "Before you start",
        qs: [
          { id: "history", label: "Have you ever had breast cancer, ductal carcinoma in situ (DCIS) or lobular carcinoma in situ (LCIS), or radiation therapy to the chest for Hodgkin lymphoma?",
            options: [["yes", "Yes"], ["no", "No"]] },
          { id: "brca", label: "Do you have a BRCA1 or BRCA2 gene mutation, or a genetic syndrome linked to a higher risk of breast cancer?",
            options: [["yes", "Yes"], ["no", "No"], ["unknown", "Not sure"]] }
        ]
      },
      {
        title: "About you",
        qs: [
          { id: "age", type: "age", label: "How old are you?", hint: "This calculator is for women aged 35 to 85.", placeholder: "Select age" },
          { id: "race", label: "Which race or ethnicity do you identify with?",
            options: [["white", "White"], ["black", "Black or African American"], ["hispanic", "Hispanic or Latina"],
                      ["asian", "Asian American (includes Native Hawaiian and Pacific Islander)"],
                      ["aian", "American Indian or Alaska Native"], ["unknown", "Unknown"]] },
          { id: "hisp", showIf: ["race", ["hispanic"]], label: "Where were you born?",
            options: [["hispanic_us", "In the US"], ["hispanic_foreign", "Outside the US"]] },
          { id: "asian", showIf: ["race", ["asian"]], label: "Which best describes your ancestry?",
            options: [["chinese", "Chinese"], ["japanese", "Japanese"], ["filipino", "Filipino"], ["hawaiian", "Native Hawaiian"],
                      ["pacific", "Other Pacific Islander"], ["other_asian", "Other Asian"]] }
        ]
      },
      {
        title: "Your health history",
        qs: [
          { id: "biopsy", label: "Have you ever had a breast biopsy with a benign (not cancer) result?",
            options: [["yes", "Yes"], ["no", "No"], ["unknown", "Not sure"]] },
          { id: "nBiopsies", showIf: ["biopsy", ["yes"]], label: "How many breast biopsies with a benign result have you had?",
            options: [["1", "1"], ["2+", "2 or more"]] },
          { id: "hyperplasia", showIf: ["biopsy", ["yes"]], label: "Did any biopsy show atypical hyperplasia?",
            options: [["yes", "Yes"], ["no", "No"], ["unknown", "Not sure"]] },
          { id: "menarche", label: "How old were you at your first menstrual period?",
            options: [["7-11", "7 to 11"], ["12-13", "12 to 13"], ["14+", "14 or older"]] },
          { id: "firstBirth", label: "How old were you when your first child was born?",
            options: [["none", "No births"], ["<20", "Under 20"], ["20-24", "20 to 24"], ["25-29", "25 to 29"], ["30+", "30 or older"], ["unknown", "Not sure"]] },
          { id: "relatives", label: "How many of your first-degree relatives (mother, sisters, daughters) have had breast cancer?",
            options: [["0", "None"], ["1", "One"], ["2+", "More than one"], ["unknown", "Not sure"]] }
        ]
      }
    ],
    ui: {
      years: "{n}", required: "Please answer this question.", calculate: "Calculate my risk",
      stopHistory: "This calculator can't accurately estimate risk for you. Women who have had breast cancer, DCIS or LCIS, or chest radiation for Hodgkin lymphoma, already need closer follow-up. Please talk with your care team about screening.",
      stopBrca: "This calculator isn't designed for women with an inherited gene mutation or syndrome. Other risk tools and genetic counseling are more appropriate. Please talk with your doctor.",
      checklistLink: "Try our risk-factor checklist instead"
    },
    results: {
      title: "Your estimated risk",
      tiles: [
        { key: "fiveYear", avg: "fiveYearAvg", label: "5-year risk", sub: "Chance of invasive breast cancer in the next 5 years" },
        { key: "lifetime", avg: "lifetimeAvg", label: "Lifetime risk", sub: "Chance of invasive breast cancer by age 90" }
      ],
      avgLabel: "Average for a woman of your age and race or ethnicity: {v}",
      summary: "Based on your answers, your estimated chance of developing invasive breast cancer is {five} over the next 5 years and {life} by age 90. For a woman of the same age and race or ethnicity at average risk, these numbers are {fiveAvg} and {lifeAvg}.",
      nextTitle: "What to do with this",
      next: [
        "Print or save these results and talk them over with your doctor.",
        "Ask which screening schedule fits you. If your risk is higher than average, your doctor may suggest starting earlier or adding tests.",
        "If anyone in your family has had ovarian, pancreatic or male breast cancer, or breast cancer before 50, ask about genetic counseling. This calculator doesn't include those factors."
      ],
      asianTitle: "A note for Asian women",
      asian: "Studies of Asian women have found that the Gail model can overestimate breast cancer risk, on average by about twofold. Treat this number as a starting point for a conversation with your doctor.",
      notesTitle: "About this estimate",
      notes: [
        "This is an estimate for a group of women who gave the same answers. It can't say whether you will or won't develop breast cancer.",
        "Some women who never develop breast cancer have higher estimates than some women who do.",
        "It doesn't include every risk factor, such as breast density, other family history or genetic test results.",
        "Results should not be the only basis for health decisions. Talk with a health professional.",
        "Calculated with the Gail model, the method behind the U.S. National Cancer Institute's Breast Cancer Risk Assessment Tool. Archery Rx reproduces NCI's published algorithm; this page is not an official NCI tool. Your answers stay on your device."
      ],
      answersTitle: "Your answers",
      print: "Print or save results", edit: "Edit answers", restart: "Start over",
      checklist: "Check other risk factors with our checklist"
    }
  },

  zh: {
    sections: [
      {
        title: "开始之前",
        qs: [
          { id: "history", label: "您是否曾患乳腺癌、导管原位癌（DCIS）或小叶原位癌（LCIS），或曾因霍奇金淋巴瘤接受过胸部放疗？",
            options: [["yes", "是"], ["no", "否"]] },
          { id: "brca", label: "您是否携带 BRCA1 或 BRCA2 基因突变，或被诊断患有与乳腺癌高风险相关的遗传综合征？",
            options: [["yes", "是"], ["no", "否"], ["unknown", "不确定"]] }
        ]
      },
      {
        title: "基本信息",
        qs: [
          { id: "age", type: "age", label: "您今年多大？", hint: "本计算器适用于35至85岁的女性。", placeholder: "请选择年龄" },
          { id: "race", label: "您认同的种族或族裔是？",
            options: [["asian", "亚裔（包括夏威夷原住民和太平洋岛民）"], ["white", "白人"], ["black", "黑人或非裔"], ["hispanic", "西班牙裔或拉丁裔"],
                      ["aian", "美洲印第安人或阿拉斯加原住民"], ["unknown", "不清楚"]] },
          { id: "hisp", showIf: ["race", ["hispanic"]], label: "您出生在哪里？",
            options: [["hispanic_us", "美国"], ["hispanic_foreign", "美国以外"]] },
          { id: "asian", showIf: ["race", ["asian"]], label: "以下哪项最符合您的祖籍或族裔背景？",
            hint: "生活在中国的女性请选择“华人”。",
            options: [["chinese", "华人（中国人或华裔）"], ["japanese", "日本人或日裔"], ["filipino", "菲律宾人或菲律宾裔"], ["hawaiian", "夏威夷原住民"],
                      ["pacific", "其他太平洋岛民"], ["other_asian", "其他亚裔"]] }
        ]
      },
      {
        title: "健康史",
        qs: [
          { id: "biopsy", label: "您是否做过乳腺活检，且结果为良性（非癌症）？",
            options: [["yes", "是"], ["no", "否"], ["unknown", "不确定"]] },
          { id: "nBiopsies", showIf: ["biopsy", ["yes"]], label: "您做过几次结果为良性的乳腺活检？",
            options: [["1", "1次"], ["2+", "2次或以上"]] },
          { id: "hyperplasia", showIf: ["biopsy", ["yes"]], label: "是否有任何一次活检显示为非典型增生？",
            options: [["yes", "是"], ["no", "否"], ["unknown", "不确定"]] },
          { id: "menarche", label: "您第一次来月经时多大？",
            options: [["7-11", "7至11岁"], ["12-13", "12至13岁"], ["14+", "14岁或以上"]] },
          { id: "firstBirth", label: "您第一个孩子出生时，您多大？",
            options: [["none", "没有生育过"], ["<20", "20岁以下"], ["20-24", "20至24岁"], ["25-29", "25至29岁"], ["30+", "30岁或以上"], ["unknown", "不确定"]] },
          { id: "relatives", label: "您的一级亲属（母亲、姐妹、女儿）中，有几人患过乳腺癌？",
            options: [["0", "没有"], ["1", "1人"], ["2+", "2人或以上"], ["unknown", "不确定"]] }
        ]
      }
    ],
    ui: {
      years: "{n}岁", required: "请回答此问题。", calculate: "计算我的风险",
      stopHistory: "本计算器无法为您准确估算风险。曾患乳腺癌、DCIS 或 LCIS，或曾因霍奇金淋巴瘤接受胸部放疗的女性，需要更密切的随访。请与您的医疗团队讨论筛查方案。",
      stopBrca: "本计算器不适用于携带遗传性基因突变或遗传综合征的女性。其他风险评估工具和遗传咨询更为合适，请咨询医生。",
      checklistLink: "改用我们的乳腺癌风险自测"
    },
    results: {
      title: "您的估算风险",
      tiles: [
        { key: "fiveYear", avg: "fiveYearAvg", label: "5年风险", sub: "未来5年内患浸润性乳腺癌的概率" },
        { key: "lifetime", avg: "lifetimeAvg", label: "终生风险", sub: "到90岁时患浸润性乳腺癌的概率" }
      ],
      avgLabel: "同年龄、同种族或族裔的一般风险女性：{v}",
      summary: "根据您的回答，您未来5年内患浸润性乳腺癌的估算概率为{five}，到90岁时为{life}。同年龄、同种族或族裔的一般风险女性，这两个数字分别为{fiveAvg}和{lifeAvg}。",
      nextTitle: "接下来可以做什么",
      next: [
        "打印或保存结果，与医生一起讨论。",
        "询问适合您的筛查方案。如果您的风险高于一般水平，医生可能会建议更早开始筛查或增加检查项目。",
        "如果家族中有人患过卵巢癌、胰腺癌、男性乳腺癌，或在50岁前患乳腺癌，请咨询遗传咨询。本计算器未包含这些因素。"
      ],
      chinaTitle: "生活在中国的女性请注意",
      china: "Gail 模型基于美国人群数据建立，本计算器为华人使用的是美国华裔女性的发病率和死亡率数据。研究发现，该模型对亚洲女性的乳腺癌风险平均约高估一倍；中国乳腺外科学会（CSBrS）2021年指南也指出，该模型可能明显高估亚洲女性的绝对风险，不适合在这一人群中使用。请把结果作为与医生交流的参考，而不是诊断。中国的乳腺癌筛查建议与美国不同，请咨询乳腺专科医生。",
      asianTitle: "亚裔女性请注意",
      asian: "针对亚洲女性的研究发现，Gail 模型可能高估乳腺癌风险，平均约高估一倍。请把结果作为与医生交流的参考。",
      notesTitle: "关于本估算",
      notes: [
        "这是对回答相同的一群女性的估算，不能判断您个人是否会患乳腺癌。",
        "有些从未患乳腺癌的女性，估算风险反而高于一些患病女性。",
        "本计算器未包含所有风险因素，例如乳腺密度、其他家族史或基因检测结果。",
        "结果不应作为健康决策的唯一依据，请咨询专业医务人员。",
        "本计算器采用 Gail 模型，即美国国家癌症研究所（NCI）乳腺癌风险评估工具所用的方法。Archery Rx 按照 NCI 公开发布的算法重现了计算过程；本页面并非 NCI 官方工具。您的回答只保存在本设备上。"
      ],
      answersTitle: "您的回答",
      print: "打印或保存结果", edit: "修改回答", restart: "重新开始",
      checklist: "用乳腺癌风险自测检查其他风险因素"
    }
  }
};
