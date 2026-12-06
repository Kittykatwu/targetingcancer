// Archery Rx — breast cancer risk checklist: questions and text (English + Simplified Chinese).
// Answer values (e.g. "yes", "lt12") are shared across languages; scoring lives in risk.js.
(function () {
  var YNU_EN = [["yes", "Yes"], ["no", "No"], ["unsure", "Not sure"]];
  var YN_EN = [["yes", "Yes"], ["no", "No"]];
  var YNU_ZH = [["yes", "是"], ["no", "否"], ["unsure", "不确定"]];
  var YN_ZH = [["yes", "是"], ["no", "否"]];

  window.RISK_I18N = {
    en: {
      ui: {
        step: "Step {n} of {total}",
        next: "Next",
        back: "Back",
        see: "See my results",
        print: "Print or save results",
        restart: "Start over",
        required: "Please answer this question.",
        ageRange: "Please enter an age between 18 and 110.",
        under18: "This checklist is designed for adults 18 and older. If you have concerns, talk with a parent or a doctor.",
        years: "years"
      },
      steps: [
        {
          title: "About you",
          intro: "Four short steps, about 3 minutes. Your answers stay on this device.",
          qs: [
            { id: "age", type: "number", label: "How old are you?", min: 18, max: 110 },
            { id: "meno", label: "Have you gone through menopause?", hint: "Your periods have stopped for 12 months or more (not because of pregnancy or a medical treatment).", options: [["no", "No"], ["yes", "Yes"], ["unsure", "Not sure"]] }
          ]
        },
        {
          title: "Your health history",
          qs: [
            { id: "prior_bc", label: "Have you ever been diagnosed with breast cancer, DCIS, or LCIS?", options: YN_EN },
            { id: "biopsy", label: "Have you ever had a breast biopsy?", options: [["none", "No"], ["benign", "Yes — it was benign (not cancer)"], ["atypia", "Yes — it showed atypical hyperplasia"], ["unsure", "Yes — not sure of the result"]] },
            { id: "radiation", label: "Did you have radiation therapy to the chest between ages 10 and 30?", hint: "For example, to treat Hodgkin lymphoma.", options: YNU_EN },
            { id: "mutation", label: "Have you or a blood relative tested positive for an inherited gene change linked to breast cancer?", hint: "Such as BRCA1, BRCA2, PALB2, TP53, PTEN, CDH1, STK11, CHEK2 or ATM.", options: [["self", "Yes — I have one"], ["relative", "Yes — a relative has one"], ["no", "No, or never tested"], ["unsure", "Not sure"]] },
            { id: "dense", label: "Has a mammogram report ever said you have dense breasts?", options: [["yes", "Yes"], ["no", "No"], ["never", "I've never had a mammogram"], ["unsure", "Not sure"]] }
          ]
        },
        {
          title: "Family history",
          intro: "Think about blood relatives on both your mother's and your father's side.",
          qs: [
            { id: "fdr", label: "How many of your mother, sisters, or daughters have had breast cancer?", options: [["0", "None"], ["1", "One"], ["2", "Two or more"]] },
            { id: "fdr_young", showIf: ["fdr", ["1", "2"]], label: "Was any of them diagnosed before age 50?", options: YNU_EN },
            { id: "same_side", label: "Have two or more relatives on the same side of your family had breast cancer?", hint: "Include grandmothers, aunts, cousins and the relatives above.", options: YNU_EN },
            { id: "ovarian", label: "Has any blood relative had ovarian, fallopian tube, or primary peritoneal cancer?", options: YNU_EN },
            { id: "male_bc", label: "Has any male relative had breast cancer?", options: YNU_EN },
            { id: "panc_pros", label: "Has a close relative had pancreatic cancer, or prostate cancer that spread (metastatic)?", options: YNU_EN },
            { id: "ashkenazi", label: "Do you have Ashkenazi (Eastern European) Jewish ancestry?", options: YNU_EN }
          ]
        },
        {
          title: "Hormones & lifestyle",
          qs: [
            { id: "menarche", label: "How old were you when you had your first period?", options: [["lt12", "Younger than 12"], ["ge12", "12 or older"], ["unsure", "Don't remember"]] },
            { id: "births", label: "Have you given birth?", options: [["none", "No"], ["lt30", "Yes — first child before age 30"], ["ge30", "Yes — first child at 30 or older"]] },
            { id: "late_meno", showIf: ["meno", ["yes"]], label: "Did menopause start after age 55?", options: YNU_EN },
            { id: "hrt", showIf: ["meno", ["yes"]], label: "Have you taken hormone therapy with both estrogen and progestin after menopause?", options: [["recent", "Yes — now or within the last 5 years"], ["past", "Yes — stopped more than 5 years ago"], ["no", "No"], ["unsure", "Not sure"]] },
            { id: "overweight", type: "bmi", showIf: ["meno", ["yes"]], label: "Is your body mass index (BMI) 25 or higher?", options: YNU_EN },
            { id: "alcohol", label: "How many alcoholic drinks do you have in a typical week?", hint: "One drink = 12 oz of beer, 5 oz of wine, or 1.5 oz of liquor.", options: [["0", "None"], ["1-6", "1–6"], ["7+", "7 or more"]] },
            { id: "activity", label: "Do you get at least 150 minutes of moderate activity (like brisk walking) a week?", options: [["ge150", "Yes"], ["lt150", "No"], ["unsure", "Not sure"]] }
          ]
        }
      ],
      bmi: {
        summary: "Not sure? Work out your BMI",
        units: "imperial",
        labels: ["Height (ft)", "(in)", "Weight (lb)"],
        result: "Your BMI is about {bmi}.",
        cutoff: 25
      },
      factors: {
        atypia: { t: "Atypical hyperplasia on a biopsy", d: "Abnormal (but not cancerous) cells raise future breast cancer risk several-fold. Ask about high-risk screening and risk-reducing options." },
        radiation: { t: "Chest radiation between ages 10 and 30", d: "Radiation to the chest at a young age substantially raises breast cancer risk. Experts recommend enhanced screening, often including MRI." },
        mutation_self: { t: "You carry an inherited gene change", d: "Gene changes such as BRCA1 and BRCA2 greatly raise lifetime risk. A genetic counselor or high-risk clinic can plan screening and prevention with you." },
        mutation_relative: { t: "A relative carries an inherited gene change", d: "You may have inherited it too. Genetic counseling and testing can tell you." },
        fdr2: { t: "Two or more close relatives with breast cancer", d: "Several mothers, sisters or daughters with breast cancer suggests a possible inherited risk." },
        fdr_young: { t: "A close relative diagnosed before 50", d: "Breast cancer at a younger age in the family is a reason to consider genetic counseling." },
        same_side: { t: "Several relatives on one side of the family", d: "A cluster of breast cancer on one side of the family can point to an inherited cause." },
        ovarian: { t: "Ovarian, fallopian tube or peritoneal cancer in the family", d: "These cancers are closely linked with BRCA gene changes." },
        male_bc: { t: "Male breast cancer in the family", d: "Breast cancer in a man is rare and is often linked with inherited gene changes." },
        panc_pros: { t: "Pancreatic or metastatic prostate cancer in the family", d: "These cancers can be linked with the same gene changes, such as BRCA2." },
        ashkenazi_fh: { t: "Ashkenazi Jewish ancestry with a family history of breast or ovarian cancer", d: "BRCA gene changes are more common in people of Ashkenazi Jewish descent." },
        fdr1: { t: "One close relative with breast cancer", d: "A mother, sister or daughter with breast cancer roughly doubles risk. If you can, find out how old she was when diagnosed." },
        dense: { t: "Dense breasts", d: "Dense tissue raises risk somewhat and can make mammograms harder to read. Ask whether extra imaging makes sense for you." },
        benign_biopsy: { t: "A previous benign breast biopsy", d: "Some benign conditions slightly raise risk. Your doctor can tell you what yours showed." },
        menarche: { t: "First period before age 12", d: "More years of hormone exposure slightly raises risk." },
        births_none: { t: "No full-term pregnancy", d: "Not having a full-term pregnancy is linked with slightly higher risk." },
        births_late: { t: "First child at 30 or older", d: "A first full-term pregnancy after 30 is linked with slightly higher risk." },
        late_meno: { t: "Menopause after 55", d: "A later menopause means more years of hormone exposure." },
        ashkenazi: { t: "Ashkenazi Jewish ancestry", d: "BRCA gene changes are more common in this group. Ask your doctor whether genetic counseling is right for you, especially if your family history is unclear." },
        hrt: { t: "Recent combined hormone therapy", d: "Estrogen-plus-progestin therapy raises risk while you take it; the extra risk fades within about 5 years of stopping.", tip: "Review the benefits and risks with your doctor — ask about the lowest dose for the shortest time, or alternatives." },
        overweight: { t: "Overweight after menopause", d: "After menopause, extra body fat raises estrogen levels and breast cancer risk.", tip: "Even modest weight loss after menopause can help." },
        alcohol: { t: "7 or more drinks a week", d: "Risk rises with the amount of alcohol you drink.", tip: "Cutting back — or not drinking at all — lowers risk." },
        activity: { t: "Less than 150 minutes of activity a week", d: "Regular physical activity is linked with lower breast cancer risk.", tip: "Build toward 150 minutes a week of moderate activity, like brisk walking. A weekly archery session counts toward moving more." }
      },
      unsure: {
        radiation: "Whether you had chest radiation when you were young — check your medical records.",
        mutation: "Whether anyone in your family has had genetic testing, and what it found.",
        fdr_young: "How old your relative was when she was diagnosed.",
        family: "Your family's cancer history — ask relatives on both sides about breast, ovarian, pancreatic and prostate cancer.",
        biopsy: "What your biopsy showed — ask for the pathology report.",
        dense: "Whether your mammogram report mentions breast density.",
        hrt: "Which type of hormone therapy you took."
      },
      tiers: {
        survivor: { t: "Follow your survivorship care plan", d: "Because you've had breast cancer, DCIS or LCIS, your screening and follow-up should come from your cancer care team. This checklist is designed for people who haven't had breast cancer." },
        high: { t: "Talk to a doctor about a high-risk evaluation", d: "One or more of your answers is a reason to talk with a doctor about genetic counseling, and about whether to start screening earlier or add breast MRI. This doesn't mean you have or will get cancer — it means a more personalized plan may help you." },
        some: { t: "Some factors add to your risk", d: "None of your answers points to high risk, but some factors raise risk a little. Bring this list to your next checkup and ask whether your screening plan should change." },
        routine: { t: "No major risk factors found", d: "Based on your answers, you don't have the factors that call for a high-risk evaluation. Follow routine screening for your age and keep up the healthy habits below." }
      },
      next: {
        survivor: ["Follow the survivorship care plan from your cancer team.", "If you haven't had genetic counseling, ask whether it's right for you."],
        high: ["Book a visit with your primary care doctor or gynecologist, and bring this list.", "Ask for a referral to genetic counseling or a high-risk breast clinic.", "Ask whether you should start screening earlier or add breast MRI."],
        some: ["Bring this list to your next checkup.", "Ask whether your screening plan should change.", "Work on the factors you can change (below)."],
        routine: ["Follow routine screening for your age (below).", "Keep up healthy habits.", "Take this checklist again if your family history changes."]
      },
      programLink: "Finished treatment? Learn about Archery Rx",
      headings: {
        next: "What we suggest",
        high: "Factors to discuss with a doctor",
        add: "Other factors that add to risk",
        mod: "Things you can change",
        unsure: "Worth finding out",
        screening: "Screening for your age",
        symptoms: "Don't wait if you notice changes",
        number: "Want a number?",
        about: "About this checklist"
      },
      screening: {
        under40: "Screening mammograms usually start at age 40 for women at average risk. Until then, get to know how your breasts normally look and feel, and tell a doctor about any changes.",
        mid: "The U.S. Preventive Services Task Force recommends a screening mammogram every 2 years for women ages 40 to 74 at average risk. Ask your doctor which schedule is right for you.",
        over74: "For women 75 and older, decide with your doctor whether to keep screening.",
        high: "People at high risk are often advised to start screening earlier and may add a yearly breast MRI.",
        local: ""
      },
      symptoms: "See a doctor promptly — whatever your result — if you notice a new lump or thickening in your breast or underarm; a change in the size or shape of a breast; dimpling, puckering, redness or scaliness of the skin; a nipple turning inward, or nipple discharge (especially if bloody); or pain in one spot that doesn't go away.",
      number: { text: "Our risk calculator uses the Gail model, the method behind the U.S. National Cancer Institute's Breast Cancer Risk Assessment Tool, to estimate 5-year and lifetime risk. It isn't designed for people with a BRCA gene change, a past breast cancer, DCIS or LCIS, or chest radiation at a young age.", link: "Open the risk calculator", href: "../risk-calculator/" },
      about: "This checklist is for education only. It is not a diagnosis and does not replace advice from a doctor. It adapts widely used risk factors and referral criteria from the NCI, American Cancer Society, USPSTF and NCCN. Your answers stay on this device — nothing is saved or sent."
    },

    zh: {
      ui: {
        step: "第 {n} 步，共 {total} 步",
        next: "下一步",
        back: "上一步",
        see: "查看结果",
        print: "打印或保存结果",
        restart: "重新开始",
        required: "请回答这个问题。",
        ageRange: "请输入18到110之间的年龄。",
        under18: "本自测适用于18岁及以上的成年人。如有担心，请与家长或医生沟通。",
        years: "岁"
      },
      steps: [
        {
          title: "关于您",
          intro: "共四个简短步骤，约需3分钟。您的回答只保存在本设备上。",
          qs: [
            { id: "age", type: "number", label: "您今年多大？", min: 18, max: 110 },
            { id: "meno", label: "您是否已经绝经？", hint: "月经已停止12个月或以上（并非因怀孕或治疗所致）。", options: [["no", "否"], ["yes", "是"], ["unsure", "不确定"]] }
          ]
        },
        {
          title: "健康史",
          qs: [
            { id: "prior_bc", label: "您是否曾被诊断为乳腺癌、导管原位癌（DCIS）或小叶原位癌（LCIS）？", options: YN_ZH },
            { id: "biopsy", label: "您是否做过乳腺活检（穿刺或手术活检）？", options: [["none", "没有"], ["benign", "做过——结果为良性"], ["atypia", "做过——结果显示非典型增生"], ["unsure", "做过——不清楚结果"]] },
            { id: "radiation", label: "您在10至30岁之间是否接受过胸部放射治疗？", hint: "例如用于治疗霍奇金淋巴瘤。", options: YNU_ZH },
            { id: "mutation", label: "您或您的血亲是否检测出与乳腺癌相关的遗传基因突变？", hint: "例如 BRCA1、BRCA2、PALB2、TP53、PTEN、CDH1、STK11、CHEK2 或 ATM。", options: [["self", "是——我本人携带"], ["relative", "是——亲属携带"], ["no", "没有，或从未检测"], ["unsure", "不确定"]] },
            { id: "dense", label: "乳腺X线（钼靶）报告是否提示您为致密型乳腺？", options: [["yes", "是"], ["no", "否"], ["never", "从未做过钼靶检查"], ["unsure", "不确定"]] }
          ]
        },
        {
          title: "家族史",
          intro: "请同时考虑父亲和母亲两方的血亲。",
          qs: [
            { id: "fdr", label: "您的母亲、姐妹或女儿中，有几位患过乳腺癌？", options: [["0", "没有"], ["1", "一位"], ["2", "两位或以上"]] },
            { id: "fdr_young", showIf: ["fdr", ["1", "2"]], label: "其中是否有人在50岁之前确诊？", options: YNU_ZH },
            { id: "same_side", label: "您家族的同一方（父系或母系）是否有两位或以上亲属患过乳腺癌？", hint: "包括祖母、外祖母、姑姑、姨妈、堂/表姐妹以及上述亲属。", options: YNU_ZH },
            { id: "ovarian", label: "是否有血亲患过卵巢癌、输卵管癌或原发性腹膜癌？", options: YNU_ZH },
            { id: "male_bc", label: "是否有男性亲属患过乳腺癌？", options: YNU_ZH },
            { id: "panc_pros", label: "是否有近亲患过胰腺癌或已转移的前列腺癌？", options: YNU_ZH },
            { id: "ashkenazi", label: "您是否有阿什肯纳兹犹太（东欧犹太）血统？", options: YNU_ZH }
          ]
        },
        {
          title: "激素与生活方式",
          qs: [
            { id: "menarche", label: "您第一次来月经是几岁？", options: [["lt12", "12岁以前"], ["ge12", "12岁或以后"], ["unsure", "记不清"]] },
            { id: "births", label: "您是否生育过？", options: [["none", "没有"], ["lt30", "有——30岁前生育第一胎"], ["ge30", "有——30岁或以后生育第一胎"]] },
            { id: "late_meno", showIf: ["meno", ["yes"]], label: "您是在55岁以后才绝经的吗？", options: YNU_ZH },
            { id: "hrt", showIf: ["meno", ["yes"]], label: "绝经后您是否使用过雌激素加孕激素的联合激素治疗？", options: [["recent", "是——目前使用或5年内使用过"], ["past", "是——已停用超过5年"], ["no", "没有"], ["unsure", "不确定"]] },
            { id: "overweight", type: "bmi", showIf: ["meno", ["yes"]], label: "您的体重指数（BMI）是否达到24或以上？", hint: "按中国成人标准，BMI 24–27.9 为超重，28 及以上为肥胖。", options: YNU_ZH },
            { id: "alcohol", label: "您通常每周喝几杯含酒精饮料？", hint: "一杯约等于一罐（350毫升）啤酒、一杯（150毫升）葡萄酒或约40毫升白酒。", options: [["0", "不喝"], ["1-6", "1–6杯"], ["7+", "7杯或以上"]] },
            { id: "activity", label: "您每周是否有至少150分钟的中等强度运动（如快走）？", options: [["ge150", "是"], ["lt150", "否"], ["unsure", "不确定"]] }
          ]
        }
      ],
      bmi: {
        summary: "不确定？计算您的BMI",
        units: "metric",
        labels: ["身高（厘米）", "", "体重（公斤）"],
        result: "您的BMI约为 {bmi}。",
        cutoff: 24
      },
      factors: {
        atypia: { t: "活检显示非典型增生", d: "非典型增生虽不是癌，但会使将来患乳腺癌的风险成倍增加。请咨询高风险筛查和降低风险的方案。" },
        radiation: { t: "10至30岁之间接受过胸部放疗", d: "年轻时胸部受过放射会显著增加乳腺癌风险。专家建议加强筛查，通常包括磁共振（MRI）。" },
        mutation_self: { t: "您携带遗传基因突变", d: "BRCA1、BRCA2 等基因突变会大大增加终生风险。遗传咨询师或高风险门诊可以与您一起制定筛查和预防方案。" },
        mutation_relative: { t: "亲属携带遗传基因突变", d: "您也可能遗传了该突变。遗传咨询和基因检测可以给出答案。" },
        fdr2: { t: "两位或以上近亲患过乳腺癌", d: "母亲、姐妹或女儿中多人患乳腺癌，提示可能存在遗传风险。" },
        fdr_young: { t: "近亲在50岁前确诊", d: "家族中有人较年轻时患乳腺癌，是考虑遗传咨询的理由。" },
        same_side: { t: "家族同一方有多位亲属患病", d: "家族一方集中出现乳腺癌，可能提示遗传因素。" },
        ovarian: { t: "家族中有卵巢癌、输卵管癌或腹膜癌", d: "这些癌症与 BRCA 基因突变密切相关。" },
        male_bc: { t: "家族中有男性乳腺癌", d: "男性乳腺癌很少见，常与遗传基因突变有关。" },
        panc_pros: { t: "家族中有胰腺癌或转移性前列腺癌", d: "这些癌症可能与相同的基因突变（如 BRCA2）有关。" },
        ashkenazi_fh: { t: "阿什肯纳兹犹太血统，且有乳腺癌或卵巢癌家族史", d: "BRCA 基因突变在阿什肯纳兹犹太人群中更常见。" },
        fdr1: { t: "一位近亲患过乳腺癌", d: "母亲、姐妹或女儿患乳腺癌，大约会使风险翻倍。如有可能，请了解她确诊时的年龄。" },
        dense: { t: "致密型乳腺", d: "致密型乳腺会略微增加风险，也会让钼靶检查更难判读。可以询问医生是否需要加做其他影像检查（如乳腺超声）。" },
        benign_biopsy: { t: "曾做过良性乳腺活检", d: "某些良性病变会略微增加风险，医生可以告诉您具体结果的意义。" },
        menarche: { t: "12岁前初潮", d: "接触激素的年数更长，风险会略微增加。" },
        births_none: { t: "未曾足月生育", d: "未足月生育与风险略高有关。" },
        births_late: { t: "30岁或以后生育第一胎", d: "30岁以后首次足月生育与风险略高有关。" },
        late_meno: { t: "55岁以后绝经", d: "绝经较晚意味着接触激素的年数更长。" },
        ashkenazi: { t: "阿什肯纳兹犹太血统", d: "BRCA 基因突变在该人群中更常见。可以询问医生是否适合做遗传咨询，尤其在家族史不清楚时。" },
        hrt: { t: "近期使用联合激素治疗", d: "雌激素加孕激素治疗在使用期间会增加风险，停药约5年内额外风险会逐渐消失。", tip: "与医生讨论利弊——询问是否可以用最低剂量、最短疗程，或其他替代方案。" },
        overweight: { t: "绝经后超重", d: "绝经后多余的脂肪会提高雌激素水平，从而增加乳腺癌风险。", tip: "绝经后即使适度减重也有帮助。" },
        alcohol: { t: "每周饮酒7杯或以上", d: "饮酒越多，风险越高。", tip: "减少饮酒或不饮酒可以降低风险。" },
        activity: { t: "每周运动少于150分钟", d: "规律运动与较低的乳腺癌风险相关。", tip: "逐步达到每周150分钟中等强度运动（如快走）。每周一次射箭课也是让身体动起来的好方式。" }
      },
      unsure: {
        radiation: "年轻时是否接受过胸部放疗——可以查阅病历。",
        mutation: "家族中是否有人做过基因检测，结果如何。",
        fdr_young: "您的亲属确诊时的年龄。",
        family: "家族癌症史——向父母双方的亲属了解乳腺癌、卵巢癌、胰腺癌和前列腺癌情况。",
        biopsy: "活检结果——可以向医院索取病理报告。",
        dense: "钼靶报告中是否提到乳腺密度。",
        hrt: "您使用的是哪种激素治疗。"
      },
      tiers: {
        survivor: { t: "请遵循您的康复随访计划", d: "由于您曾患乳腺癌、DCIS 或 LCIS，您的筛查和随访应由您的肿瘤治疗团队指导。本自测适用于未患过乳腺癌的人。" },
        high: { t: "建议与医生讨论高风险评估", d: "您的一项或多项回答提示，应与医生讨论遗传咨询，以及是否需要更早开始筛查或增加乳腺磁共振检查。这并不代表您已经或将会患癌，而是说明更个性化的方案可能对您有帮助。" },
        some: { t: "存在一些增加风险的因素", d: "您的回答没有提示高风险，但有一些因素会略微增加风险。下次体检时请带上这份清单，询问医生是否需要调整筛查计划。" },
        routine: { t: "未发现主要风险因素", d: "根据您的回答，您没有需要进行高风险评估的因素。请按您的年龄进行常规筛查，并保持下面的健康习惯。" }
      },
      next: {
        survivor: ["遵循肿瘤治疗团队为您制定的康复随访计划。", "如果尚未做过遗传咨询，可以询问医生是否适合。"],
        high: ["预约全科、妇科或乳腺专科医生，并带上这份清单。", "请医生转介遗传咨询或乳腺高风险门诊。", "询问是否应更早开始筛查或增加乳腺磁共振检查。"],
        some: ["下次体检时带上这份清单。", "询问是否需要调整筛查计划。", "从可以改变的因素做起（见下文）。"],
        routine: ["按年龄进行常规筛查（见下文）。", "保持健康的生活习惯。", "如果家族史有变化，请重新自测。"]
      },
      programLink: "已完成治疗？了解 Archery Rx 射箭康复项目",
      headings: {
        next: "建议",
        high: "需要与医生讨论的因素",
        add: "其他增加风险的因素",
        mod: "您可以改变的因素",
        unsure: "值得进一步了解",
        screening: "适合您年龄的筛查",
        symptoms: "发现变化，不要等待",
        number: "需要具体数值？",
        about: "关于本自测"
      },
      screening: {
        under40: "一般风险女性通常从40岁左右开始定期筛查。在此之前，请熟悉自己乳房的正常状态，发现变化及时就医。",
        mid: "在美国，一般风险女性建议40至74岁每2年做一次乳腺X线（钼靶）检查。中国的建议可能不同，请咨询医生。",
        over74: "75岁以上是否继续筛查，请与医生共同决定。",
        high: "高风险人群通常需要更早开始筛查，并可能每年增加一次乳腺磁共振（MRI）检查。",
        local: "中国的乳腺癌筛查建议与美国不完全相同（例如开始年龄和检查方式，许多医院会结合乳腺超声检查）。请咨询当地医院的乳腺外科或乳腺专科医生，制定适合您的筛查计划。"
      },
      symptoms: "无论自测结果如何，如出现以下情况请尽快就医：乳房或腋下出现新的肿块或增厚；乳房大小或形状改变；皮肤凹陷、皱缩、发红或脱屑；乳头内陷或乳头溢液（尤其是血性溢液）；某一部位持续疼痛不消退。",
      number: { text: "我们的乳腺癌风险计算器采用 Gail 模型（美国国家癌症研究所乳腺癌风险评估工具所用的方法），可以估算5年和终生风险。该模型基于美国人群数据，可能高估中国女性的风险，且不适用于 BRCA 突变携带者、既往乳腺癌/DCIS/LCIS 患者或年轻时接受过胸部放疗的人。", link: "打开风险计算器", href: "../risk-calculator/" },
      about: "本自测仅用于健康教育，不是诊断，也不能代替医生的建议。内容改编自美国国家癌症研究所（NCI）、美国癌症协会（ACS）、美国预防服务工作组（USPSTF）和美国国家综合癌症网络（NCCN）常用的风险因素与转诊标准。您的回答只保存在本设备上，不会被保存或发送。"
    }
  };
})();
