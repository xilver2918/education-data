import { useMemo, useState } from "react";
import {
  Bot,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Copy,
  FileText,
  Globe2,
  Languages,
  MessageCircle,
  PhoneCall,
  School,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { recommendationInstitutions } from "./data/recommendationInstitutions.js";
import { translations } from "./i18n/translations.js";
import {
  calculateAccessScore,
  calculateInstitutionScore,
  getAccessMemo,
  getJurisdictionForRegion,
} from "./utils/recommendation.js";

const languageTabs = ["한국어", "English", "中文", "Tiếng Việt", "Русский"];

const demoScenarios = [
  {
    id: "scenario-vietnam",
    title: "시나리오 1",
    badge: "베트남어 · 구로구 · 학교 미입학",
    languageTab: "Tiếng Việt",
    freeText:
      "학교에 가려면 어디에 먼저 물어봐야 하는지 모르겠어요. 한국어를 배우면서 입학 절차도 같이 안내받고 싶고, 부모님이 이해할 수 있게 설명해줄 수 있는 곳이 필요해요.",
    user: {
      region: "구로구",
      age: "15",
      schoolLevel: "중등",
      language: "베트남어",
      koreanLevel: "전혀 못함",
      entryPeriod: "1개월 이내",
      enrollmentStatus: "한국 학교 미입학",
      guardianKorean: "어려움",
      commuteLimit: "같은 자치구",
      needs: ["입학절차", "한국어교육", "통번역"],
    },
  },
  {
    id: "scenario-china",
    title: "시나리오 2",
    badge: "중국어 · 영등포구 · 진로상담",
    languageTab: "中文",
    freeText:
      "앞으로 어떤 진로를 선택해야 할지 상담받고 싶어요. 부모님도 한국 학교생활이나 진로 선택 과정을 잘 몰라서 함께 안내받을 수 있는 곳이 있으면 좋겠어요.",
    user: {
      region: "영등포구",
      age: "17",
      schoolLevel: "고등",
      language: "중국어",
      koreanLevel: "일상 대화 가능",
      entryPeriod: "6개월 이상",
      enrollmentStatus: "일반학교 재학 중",
      guardianKorean: "어려움",
      commuteLimit: "같은 교육지원청 관할",
      needs: ["진로상담", "보호자 안내", "통번역"],
    },
  },
  {
    id: "scenario-russia",
    title: "시나리오 3",
    badge: "러시아어 · 금천구 · 입학 상담",
    languageTab: "Русский",
    freeText:
      "초등학교에 들어가려면 어떤 절차를 거쳐야 하는지 알고 싶어요. 새로운 환경에 적응하는 것도 걱정돼서 입학 상담과 함께 심리·생활 상담을 받을 수 있는 기관을 알고 싶어요.",
    user: {
      region: "금천구",
      age: "12",
      schoolLevel: "초등",
      language: "러시아어",
      koreanLevel: "전혀 못함",
      entryPeriod: "1개월 이내",
      enrollmentStatus: "한국 학교 미입학",
      guardianKorean: "어려움",
      commuteLimit: "같은 교육지원청 관할",
      needs: ["입학절차", "상담"],
    },
  },
];

const onboardingOptions = {
  region: ["구로구", "영등포구", "금천구", "서울 남부권역"],
  schoolLevel: ["초등", "중등", "고등", "전체"],
  language: ["베트남어", "중국어", "러시아어", "영어", "한국어"],
  koreanLevel: ["전혀 못함", "초급", "일상 대화 가능", "가능"],
  entryPeriod: ["1개월 이내", "3개월 이내", "6개월 이상", "확인 필요"],
  enrollmentStatus: ["한국 학교 미입학", "일반학교 재학 중", "전학 준비 중", "확인 필요"],
  guardianKorean: ["어려움", "보통", "가능", "확인 필요"],
  commuteLimit: ["같은 자치구", "같은 교육지원청 관할", "서울 내 이동 가능"],
};

const optionLabelCopy = {
  한국어: {},
  English: {
    구로구: "Guro-gu",
    영등포구: "Yeongdeungpo-gu",
    금천구: "Geumcheon-gu",
    "서울 남부권역": "Southern Seoul area",
    초등: "Elementary",
    중등: "Middle",
    고등: "High",
    전체: "All",
    베트남어: "Vietnamese",
    중국어: "Chinese",
    러시아어: "Russian",
    영어: "English",
    한국어: "Korean",
    "전혀 못함": "Not at all",
    초급: "Basic",
    "일상 대화 가능": "Intermediate",
    가능: "Able",
    "1개월 이내": "Within 1 month",
    "3개월 이내": "Within 3 months",
    "6개월 이상": "6 months or more",
    "확인 필요": "Need to check",
    "한국 학교 미입학": "Not enrolled in a Korean school",
    "일반학교 재학 중": "Currently enrolled in a regular school",
    "전학 준비 중": "Preparing to transfer",
    어려움: "Difficult",
    보통: "Moderate",
    "같은 자치구": "Same district",
    "같은 교육지원청 관할": "Same education-office jurisdiction",
    "서울 내 이동 가능": "Can travel within Seoul",
    입학절차: "Admission procedure",
    한국어교육: "Korean language education",
    통번역: "Interpretation and translation",
    "보호자 안내": "Guardian guidance",
    상담: "Counseling",
    진로상담: "Career counseling",
    가족지원: "Family support",
    "필요한 도움": "needed support",
  },
  中文: {
    구로구: "Guro-gu",
    영등포구: "Yeongdeungpo-gu",
    금천구: "Geumcheon-gu",
    "서울 남부권역": "首尔南部区域",
    초등: "小学",
    중등: "初中",
    고등: "高中",
    전체: "全部",
    베트남어: "越南语",
    중국어: "中文",
    러시아어: "俄语",
    영어: "英语",
    한국어: "韩语",
    "전혀 못함": "完全不会",
    초급: "基础",
    "일상 대화 가능": "中等",
    가능: "可以沟通",
    "1개월 이내": "1个月以内",
    "3개월 이내": "3个月以内",
    "6개월 이상": "6个月以上",
    "확인 필요": "需要确认",
    "한국 학교 미입학": "尚未进入韩国学校",
    "일반학교 재학 중": "正在普通学校就读",
    "전학 준비 중": "准备转学",
    어려움: "困难",
    보통: "普通",
    "같은 자치구": "同一自治区域",
    "같은 교육지원청 관할": "同一教育支援厅管辖",
    "서울 내 이동 가능": "可在首尔市内移动",
    입학절차: "入学手续",
    한국어교육: "韩语教育",
    통번역: "口译和翻译",
    "보호자 안내": "监护人指导",
    상담: "咨询",
    진로상담: "职业与升学咨询",
    가족지원: "家庭支持",
    "필요한 도움": "需要的帮助",
  },
  "Tiếng Việt": {
    구로구: "Guro-gu",
    영등포구: "Yeongdeungpo-gu",
    금천구: "Geumcheon-gu",
    "서울 남부권역": "Khu vực Nam Seoul",
    초등: "Tiểu học",
    중등: "Trung học cơ sở",
    고등: "Trung học phổ thông",
    전체: "Tất cả",
    베트남어: "Tiếng Việt",
    중국어: "Tiếng Trung",
    러시아어: "Tiếng Nga",
    영어: "Tiếng Anh",
    한국어: "Tiếng Hàn",
    "전혀 못함": "Không biết tiếng Hàn",
    초급: "Cơ bản",
    "일상 대화 가능": "Trung bình",
    가능: "Có thể giao tiếp",
    "1개월 이내": "Trong vòng 1 tháng",
    "3개월 이내": "Trong vòng 3 tháng",
    "6개월 이상": "Từ 6 tháng trở lên",
    "확인 필요": "Cần xác nhận",
    "한국 학교 미입학": "Chưa nhập học tại trường Hàn Quốc",
    "일반학교 재학 중": "Đang học trường phổ thông",
    "전학 준비 중": "Đang chuẩn bị chuyển trường",
    어려움: "Khó khăn",
    보통: "Bình thường",
    "같은 자치구": "Cùng quận",
    "같은 교육지원청 관할": "Cùng khu vực quản lý của phòng giáo dục",
    "서울 내 이동 가능": "Có thể di chuyển trong Seoul",
    입학절차: "Thủ tục nhập học",
    한국어교육: "Giáo dục tiếng Hàn",
    통번역: "Thông phiên dịch",
    "보호자 안내": "Hướng dẫn phụ huynh",
    상담: "Tư vấn",
    진로상담: "Tư vấn hướng nghiệp",
    가족지원: "Hỗ trợ gia đình",
    "필요한 도움": "hỗ trợ cần thiết",
  },
  Русский: {
    구로구: "Guro-gu",
    영등포구: "Yeongdeungpo-gu",
    금천구: "Geumcheon-gu",
    "서울 남부권역": "Южный район Сеула",
    초등: "Начальная школа",
    중등: "Средняя школа",
    고등: "Старшая школа",
    전체: "Все",
    베트남어: "Вьетнамский",
    중국어: "Китайский",
    러시아어: "Русский",
    영어: "Английский",
    한국어: "Корейский",
    "전혀 못함": "Совсем не говорит по-корейски",
    초급: "Базовый",
    "일상 대화 가능": "Средний",
    가능: "Может общаться",
    "1개월 이내": "В течение 1 месяца",
    "3개월 이내": "В течение 3 месяцев",
    "6개월 이상": "6 месяцев и более",
    "확인 필요": "Нужно уточнить",
    "한국 학교 미입학": "Не зачислен в корейскую школу",
    "일반학교 재학 중": "Учится в обычной школе",
    "전학 준비 중": "Готовится к переводу",
    어려움: "Сложно",
    보통: "Средне",
    "같은 자치구": "Тот же район",
    "같은 교육지원청 관할": "Та же юрисдикция управления образования",
    "서울 내 이동 가능": "Можно перемещаться по Сеулу",
    입학절차: "Процедура поступления",
    한국어교육: "Обучение корейскому языку",
    통번역: "Устный и письменный перевод",
    "보호자 안내": "Информация для родителей",
    상담: "Консультация",
    진로상담: "Профориентационная консультация",
    가족지원: "Семейная поддержка",
    "필요한 도움": "необходимая помощь",
  },
};

const helpOptions = ["입학절차", "한국어교육", "통번역", "보호자 안내", "상담", "진로상담", "가족지원"];

const districtDemandData = [
  { district: "구로구", requests: 42, students: 1280, mainSignal: "한국어교육 요청 비율 높음" },
  { district: "영등포구", requests: 35, students: 1040, mainSignal: "보호자 안내·통번역 요청 증가" },
  { district: "금천구", requests: 26, students: 720, mainSignal: "상담·한국어교육 동시 요청 확인" },
];

const supportDemandData = [
  { type: "한국어교육", percent: 31 },
  { type: "통번역", percent: 24 },
  { type: "보호자 안내", percent: 18 },
  { type: "상담", percent: 12 },
  { type: "진로상담", percent: 9 },
  { type: "가족지원", percent: 6 },
];

const guardianSupportTrends = [
  { district: "영등포구", text: "보호자 안내 요청 증가" },
  { district: "구로구", text: "통번역 요청 증가" },
  { district: "금천구", text: "가족지원 연계 문의 증가" },
];

const policySuggestionData = [
  "구로구는 한국어교육 요청 비율이 높게 나타나므로, 한국어교육 지원 학교 정보 노출과 관할 교육지원청 안내를 강화할 수 있습니다.",
  "영등포구는 보호자 안내와 통번역 요청이 함께 높게 나타나므로, 가족센터 연계 안내를 우선 강화할 수 있습니다.",
  "금천구는 지원 요청 대비 한국어교육 지원기관 접근성이 낮게 나타날 경우, 인접 자치구 기관 연계 안내를 검토할 수 있습니다.",
];

const inputReviewFields = [
  "region",
  "age",
  "schoolLevel",
  "language",
  "koreanLevel",
  "entryPeriod",
  "enrollmentStatus",
  "guardianKorean",
  "commuteLimit",
  "needs",
];

const routeTypeCopy = {
  한국어: {
    education_office: "입학·제도 문의",
    family_center: "보호자 지원 기관",
    career_center: "진로 상담 기관",
    youth_counseling: "상담 기관",
    wee_center: "상담 기관",
    korean_support_school: "한국어교육 확인 기관",
    korean_class: "한국어교육 확인 기관",
    preliminary_school: "한국어교육 확인 기관",
    special_class: "학교생활 지원 기관",
    policy_school: "학교생활 지원 기관",
    research_school: "학교생활 지원 기관",
    kindergarten_policy: "유아 다문화지원 기관",
    default: "공공지원 확인 기관",
  },
  English: {
    education_office: "Admission inquiry",
    family_center: "Guardian support institution",
    career_center: "Career guidance institution",
    youth_counseling: "Counseling institution",
    wee_center: "Counseling institution",
    korean_support_school: "Korean-language support institution",
    korean_class: "Korean-language support institution",
    preliminary_school: "Korean-language support institution",
    special_class: "School-life support institution",
    policy_school: "School-life support institution",
    research_school: "School-life support institution",
    kindergarten_policy: "Early-childhood multicultural support",
    default: "Public support institution",
  },
  中文: {
    education_office: "入学与制度咨询",
    family_center: "监护人支持机构",
    career_center: "升学与职业咨询机构",
    youth_counseling: "咨询机构",
    wee_center: "咨询机构",
    korean_support_school: "韩语教育确认机构",
    korean_class: "韩语教育确认机构",
    preliminary_school: "韩语教育确认机构",
    special_class: "学校生活支持机构",
    policy_school: "学校生活支持机构",
    research_school: "学校生活支持机构",
    kindergarten_policy: "幼儿多元文化支持机构",
    default: "公共支持机构",
  },
  "Tiếng Việt": {
    education_office: "Nơi hỏi về nhập học",
    family_center: "Cơ sở hỗ trợ phụ huynh",
    career_center: "Cơ sở tư vấn hướng nghiệp",
    youth_counseling: "Cơ sở tư vấn",
    wee_center: "Cơ sở tư vấn",
    korean_support_school: "Cơ sở hỗ trợ tiếng Hàn",
    korean_class: "Cơ sở hỗ trợ tiếng Hàn",
    preliminary_school: "Cơ sở hỗ trợ tiếng Hàn",
    special_class: "Cơ sở hỗ trợ đời sống học đường",
    policy_school: "Cơ sở hỗ trợ đời sống học đường",
    research_school: "Cơ sở hỗ trợ đời sống học đường",
    kindergarten_policy: "Cơ sở hỗ trợ đa văn hóa mầm non",
    default: "Cơ sở hỗ trợ công",
  },
  Русский: {
    education_office: "Консультация по зачислению",
    family_center: "Учреждение поддержки родителей",
    career_center: "Учреждение профориентации",
    youth_counseling: "Консультационное учреждение",
    wee_center: "Консультационное учреждение",
    korean_support_school: "Учреждение поддержки корейского языка",
    korean_class: "Учреждение поддержки корейского языка",
    preliminary_school: "Учреждение поддержки корейского языка",
    special_class: "Учреждение школьной поддержки",
    policy_school: "Учреждение школьной поддержки",
    research_school: "Учреждение школьной поддержки",
    kindergarten_policy: "Дошкольная мультикультурная поддержка",
    default: "Общественное учреждение поддержки",
  },
};

const routeRoleCopy = {
  한국어: {
    education_office: "입학 상담, 관할 학교 안내, 한국어교육 연계 여부를 먼저 확인할 수 있는 행정 문의 기관입니다.",
    family_center: "보호자 안내, 통번역, 가족지원 상담을 받을 수 있는 기관입니다.",
    career_center: "중·고등학생의 진로 탐색과 진학 상담을 문의할 수 있는 기관입니다.",
    youth_counseling: "학교생활, 또래관계, 정서 지원과 상담기관 안내를 받을 수 있는 기관입니다.",
    wee_center: "교육청 상담 지원 체계와 학교생활 상담을 연결해 확인할 수 있는 기관입니다.",
    korean_support_school: "공공자료상 한국어교실 운영 정보가 확인되는 한국어교육 지원 가능 학교입니다.",
    special_class: "공공자료상 특별학급 운영 정보가 확인되는 학교생활 지원 가능 학교입니다.",
    policy_school: "학교 교육과정 안에서 다문화교육과 학교생활 지원을 운영하는 정책학교입니다.",
    research_school: "다문화교육 연구·시범 운영 성격의 학교입니다.",
    kindergarten_policy: "유아 대상 다문화교육 정책학교입니다.",
    default: "사용자의 입력 조건과 기관 기능을 함께 확인해 볼 수 있는 공공기관입니다.",
  },
  English: {
    education_office: "A first administrative contact for admission counseling, school guidance, and Korean-language support linkage.",
    family_center: "A center for guardian guidance, interpretation support, and family support counseling.",
    career_center: "An institution for middle and high school career and further-study guidance.",
    youth_counseling: "An institution for school-life, peer relationship, emotional support, and counseling guidance.",
    wee_center: "A contact linked to the education office counseling support system.",
    korean_support_school: "A school with public-data evidence of Korean-language classroom operation.",
    special_class: "A school with public-data evidence of special class operation for school-life support.",
    policy_school: "A policy school operating multicultural education and school-life support.",
    research_school: "A school with multicultural education research or pilot operation.",
    kindergarten_policy: "A policy kindergarten for early-childhood multicultural education.",
    default: "A public support institution matched with the user's input and institution functions.",
  },
  中文: {
    education_office: "可先咨询入学、管辖学校 안내和韩语教育连接的行政机构。",
    family_center: "可咨询监护人 안내、口译翻译和家庭支持的机构。",
    career_center: "可咨询中高中学生升学与职业方向的机构。",
    youth_counseling: "可咨询学校生活、同伴关系、情绪支持和 상담기관 안내的机构。",
    wee_center: "连接教育支援厅 상담 지원 체계的机构。",
    korean_support_school: "公开资料中确认有韩语教室 운영信息的学校。",
    special_class: "公开资料中确认有特别班 운영信息的学校생활 지원 학교。",
    policy_school: "在学校课程中 운영 다문화교육과 학교생활 지원的政策学校。",
    research_school: "具有 다문화교육 연구·试点 운영 성격的学校。",
    kindergarten_policy: "面向幼儿的多元文化教育政策园。",
    default: "根据输入条件和机构功能一起确认的公共支持机构。",
  },
  "Tiếng Việt": {
    education_office: "Cơ quan hành chính cần hỏi trước về nhập học, trường thuộc khu vực và liên kết hỗ trợ tiếng Hàn.",
    family_center: "Cơ sở có thể tư vấn cho phụ huynh, thông phiên dịch và hỗ trợ gia đình.",
    career_center: "Cơ sở hỏi về định hướng nghề nghiệp và học lên cho học sinh trung học.",
    youth_counseling: "Cơ sở hỗ trợ về đời sống học đường, quan hệ bạn bè và tư vấn tâm lý.",
    wee_center: "Cơ sở kết nối với hệ thống tư vấn của cơ quan giáo dục.",
    korean_support_school: "Trường có thông tin công khai về vận hành lớp hỗ trợ tiếng Hàn.",
    special_class: "Trường có thông tin công khai về lớp hỗ trợ riêng cho đời sống học đường.",
    policy_school: "Trường chính sách vận hành giáo dục đa văn hóa và hỗ trợ đời sống học đường.",
    research_school: "Trường có tính chất nghiên cứu hoặc thí điểm giáo dục đa văn hóa.",
    kindergarten_policy: "Trường mầm non chính sách về giáo dục đa văn hóa.",
    default: "Cơ sở hỗ trợ công được đối chiếu với điều kiện nhập và chức năng của cơ sở.",
  },
  Русский: {
    education_office: "Первый административный контакт для консультации по зачислению и связи с поддержкой корейского языка.",
    family_center: "Центр для помощи родителям, устного перевода и семейной поддержки.",
    career_center: "Учреждение для консультации по профориентации и дальнейшему обучению.",
    youth_counseling: "Учреждение поддержки по школьной жизни, отношениям со сверстниками и 상담.",
    wee_center: "Учреждение связи с консультационной системой управления образования.",
    korean_support_school: "Школа, где по открытым данным подтверждена работа корейского класса.",
    special_class: "Школа, где по открытым данным подтверждена работа специального класса поддержки.",
    policy_school: "Политическая школа с мультикультурным образованием и поддержкой школьной жизни.",
    research_school: "Школа с исследовательской или пилотной работой по мультикультурному образованию.",
    kindergarten_policy: "Детский сад с мультикультурной образовательной программой.",
    default: "Общественное учреждение поддержки, сопоставленное с введенными условиями и функциями учреждения.",
  },
};

const reasonCopy = {
  한국어: {
    education_office: "입학 절차와 관할 학교 안내를 먼저 문의할 수 있습니다.",
    family_center: "보호자 안내와 통번역 지원을 함께 확인할 수 있습니다.",
    career_center: "현재 학교급과 진로상담 요청에 맞는 기관입니다.",
    counseling: "상담기관 안내와 학교생활 지원을 함께 확인할 수 있습니다.",
    korean: "한국어교육 또는 학교생활 지원 가능 여부를 문의할 수 있습니다.",
    publicData: "공공자료 기반 기관 정보에서 확인한 내용입니다.",
    confirm: "실제 이용 가능 여부는 기관 또는 관할 교육지원청 확인이 필요합니다.",
  },
  English: {
    education_office: "You can first ask about admission steps and school jurisdiction.",
    family_center: "You can check guardian guidance and interpretation support together.",
    career_center: "This institution matches the school level and career guidance request.",
    counseling: "You can check counseling guidance and school-life support together.",
    korean: "You can ask whether Korean-language or school-life support is available.",
    publicData: "This guidance uses information checked in the public institution dataset.",
    confirm: "Actual availability should be confirmed with the institution or education office.",
  },
  中文: {
    education_office: "可以先咨询入学流程和管辖学校 안내。",
    family_center: "可以一起确认监护人 안내和口译翻译支持。",
    career_center: "该机构符合当前学校阶段和 진로상담 请求。",
    counseling: "可以一起确认 상담기관 안내和学校生活支持。",
    korean: "可以咨询是否可提供韩语教育或学校生活支持。",
    publicData: "本 안내基于公共기관信息中确认的内容。",
    confirm: "实际可用情况需要向机构或管辖教育支援厅确认。",
  },
  "Tiếng Việt": {
    education_office: "Có thể hỏi trước về thủ tục nhập học và trường thuộc khu vực.",
    family_center: "Có thể kiểm tra hỗ trợ phụ huynh và thông phiên dịch cùng lúc.",
    career_center: "Cơ sở này phù hợp với cấp học và nhu cầu tư vấn hướng nghiệp.",
    counseling: "Có thể kiểm tra hướng dẫn tư vấn và hỗ trợ đời sống học đường.",
    korean: "Có thể hỏi về khả năng hỗ trợ học tiếng Hàn hoặc đời sống học đường.",
    publicData: "Hướng dẫn dựa trên thông tin trong cơ sở dữ liệu cơ sở công.",
    confirm: "Cần xác nhận khả năng sử dụng thực tế với cơ sở hoặc phòng giáo dục.",
  },
  Русский: {
    education_office: "Можно сначала уточнить процедуру зачисления и школы по юрисдикции.",
    family_center: "Можно вместе уточнить поддержку родителей и устный перевод.",
    career_center: "Учреждение соответствует ступени школы и запросу на профориентацию.",
    counseling: "Можно уточнить 상담기관 안내 и поддержку школьной жизни.",
    korean: "Можно спросить о поддержке корейского языка или школьной жизни.",
    publicData: "Информация основана на базе общественных учреждений.",
    confirm: "Фактическую доступность нужно подтвердить в учреждении или управлении образования.",
  },
};

const detailLabels = {
  한국어: {
    score: "추천 기준",
    scoreUnit: "점",
    phoneMissing: "기관 전화번호 확인 필요",
    officeAvailable: "관할 교육지원청 문의 가능",
  },
  English: {
    score: "Suggestion basis",
    scoreUnit: "pts",
    phoneMissing: "Institution phone needs confirmation",
    officeAvailable: "Education office inquiry available",
  },
  中文: {
    score: "内部适合度",
    scoreUnit: "分",
    phoneMissing: "机构电话需要确认",
    officeAvailable: "可咨询管辖教育支援厅",
  },
  "Tiếng Việt": {
    score: "Mức phù hợp nội bộ",
    scoreUnit: "điểm",
    phoneMissing: "Cần xác nhận số điện thoại cơ sở",
    officeAvailable: "Có thể hỏi phòng giáo dục phụ trách",
  },
  Русский: {
    score: "Внутреннее соответствие",
    scoreUnit: "балл.",
    phoneMissing: "Телефон учреждения нужно подтвердить",
    officeAvailable: "Можно обратиться в управление образования",
  },
};

export default function App() {
  const [selectedLanguage, setSelectedLanguage] = useState(demoScenarios[0].languageTab);
  const [user, setUser] = useState(demoScenarios[0].user);
  const [freeText, setFreeText] = useState(demoScenarios[0].freeText);
  const [freeTextEdited, setFreeTextEdited] = useState(false);
  const [manualFieldOverrides, setManualFieldOverrides] = useState({});
  const [submittedUser, setSubmittedUser] = useState(null);
  const [recommendationRequested, setRecommendationRequested] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});
  const [copiedKey, setCopiedKey] = useState("");

  const t = translations[selectedLanguage] ?? translations.한국어;
  const parsedFreeText = useMemo(
    () => parseFreeTextToUserFields(freeTextEdited ? freeText : "", user, manualFieldOverrides),
    [freeText, freeTextEdited, manualFieldOverrides, user],
  );
  const finalUser = parsedFreeText.finalUser;
  const recommendationUser = submittedUser ?? finalUser;

  const scoredInstitutions = useMemo(() => {
    return recommendationInstitutions
      .map((institution) => ({
        ...institution,
        score: calculateInstitutionScore(recommendationUser, institution),
        accessScore: calculateAccessScore(recommendationUser, institution),
        accessMemo: getAccessMemo(recommendationUser, institution),
        routePriority: getRoutePriority(recommendationUser, institution),
      }))
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.routePriority !== a.routePriority) return b.routePriority - a.routePriority;
        if (b.accessScore !== a.accessScore) return b.accessScore - a.accessScore;
        if (Number(b.isSample === false) !== Number(a.isSample === false)) {
          return Number(b.isSample === false) - Number(a.isSample === false);
        }
        return a.name.localeCompare(b.name, "ko");
      });
  }, [recommendationUser]);

  const routes = useMemo(
    () => selectDisplayRoutes(scoredInstitutions, recommendationUser),
    [recommendationUser, scoredInstitutions],
  );
  const nextActions = useMemo(
    () => buildNextActions(recommendationUser, selectedLanguage),
    [recommendationUser, selectedLanguage],
  );
  const inquiryMessages = useMemo(
    () => buildInquiryMessages(recommendationUser, routes.primary, selectedLanguage),
    [recommendationUser, routes.primary, selectedLanguage],
  );

  function applyScenario(scenario) {
    setSelectedLanguage(scenario.languageTab);
    setUser(scenario.user);
    setFreeText(scenario.freeText);
    setFreeTextEdited(false);
    setManualFieldOverrides({});
    setSubmittedUser(null);
    setCheckedItems({});
    setRecommendationRequested(false);
  }

  function updateUserField(field, value) {
    setUser((current) => ({ ...current, [field]: value }));
    setManualFieldOverrides((current) => ({ ...current, [field]: true }));
    setSubmittedUser(null);
    setRecommendationRequested(false);
  }

  function toggleNeed(need) {
    setUser((current) => {
      const needs = current.needs ?? [];
      const nextNeeds = needs.includes(need) ? needs.filter((item) => item !== need) : [...needs, need];
      return { ...current, needs: nextNeeds };
    });
    setSubmittedUser(null);
    setRecommendationRequested(false);
  }

  function handleRecommend() {
    setSubmittedUser(finalUser);
    setRecommendationRequested(true);
  }

  async function copyText(text, key) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(""), 1200);
    } catch {
      setCopiedKey("");
    }
  }

  return (
    <main className="min-h-screen bg-[#F6F8FB] text-[#1F2937]">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-5 lg:px-6">
        <header className="rounded-[24px] border border-[#E5E7EB] bg-white px-5 py-4 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0E2841] px-3 py-1 text-xs font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5 text-[#FFC000]" />
                {t.heroKicker}
              </div>
              <h1 className="mt-3 text-[26px] font-extrabold leading-tight tracking-[-0.035em] text-[#0E2841] md:text-[30px]">
                {t.appTitle}
              </h1>
              <p className="mt-2 max-w-2xl text-[15px] leading-6 text-[#64748B]">{t.serviceDescription}</p>
            </div>
            <div className="rounded-[18px] border border-[#E5E7EB] bg-[#F6F8FB] px-4 py-3 md:max-w-[360px]">
              <p className="text-[13px] font-semibold text-[#64748B]">{t.currentInput}</p>
              <p className="mt-1 text-[15px] font-semibold leading-6 text-[#1F2937]">{formatUserSummary(finalUser)}</p>
              <p className="mt-1 text-[13px] text-[#64748B]">{t.serviceScope}</p>
            </div>
          </div>
        </header>

        <DemoScenarioBar onApply={applyScenario} />

        <section className="grid gap-5 lg:grid-cols-2">
          <PhoneShell eyebrow="Input" title="사용자 입력 화면">
            <InputScreen
              t={t}
              selectedLanguage={selectedLanguage}
              setSelectedLanguage={setSelectedLanguage}
              user={user}
              reviewUser={finalUser}
              parsedFreeText={parsedFreeText}
              updateUserField={updateUserField}
              freeText={freeText}
              setFreeText={(value) => {
                setFreeText(value);
                setFreeTextEdited(true);
                setManualFieldOverrides({});
                setSubmittedUser(null);
                setRecommendationRequested(false);
              }}
              toggleNeed={toggleNeed}
              onRecommend={handleRecommend}
            />
          </PhoneShell>

          <PhoneShell eyebrow="Result" title="사용자 출력 화면">
            <ResultScreen
              t={t}
              user={recommendationUser}
              selectedLanguage={selectedLanguage}
              recommendationRequested={recommendationRequested}
              routes={routes}
              nextActions={nextActions}
              checkedItems={checkedItems}
              setCheckedItems={setCheckedItems}
              inquiryMessages={inquiryMessages}
              copyText={copyText}
              copiedKey={copiedKey}
            />
          </PhoneShell>
        </section>

        <EducationDemandSection />
      </section>
    </main>
  );
}

function DemoScenarioBar({ onApply }) {
  return (
    <section className="rounded-[22px] border border-[#E5E7EB] bg-white p-3 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0E2841] px-3 py-1 text-[12px] font-semibold text-white">
            프로토타입 시연용 · Demo Scenario
          </div>
          <p className="mt-2 text-[13px] leading-5 text-[#64748B]">
            발표자가 입력과 결과 흐름을 빠르게 전환하기 위한 영역입니다.
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3 md:min-w-[600px]">
          {demoScenarios.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onApply(scenario)}
              className="rounded-[16px] border border-[#E5E7EB] bg-[#F6F8FB] px-3 py-2.5 text-left transition hover:border-[#FFC000] hover:bg-white"
            >
              <span className="text-[13px] font-bold text-[#0E2841]">{scenario.title}</span>
              <span className="mt-0.5 block text-[12px] leading-5 text-[#64748B]">{scenario.badge}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhoneShell({ eyebrow, title, children }) {
  return (
    <section className="mx-auto w-full max-w-[410px] rounded-[32px] bg-[#0E2841] p-2.5 shadow-lg shadow-slate-900/10">
      <div className="flex items-center justify-between px-4 py-2 text-white">
        <span className="text-[12px] font-medium text-slate-300">{eyebrow}</span>
        <span className="text-[12px] font-semibold">{title}</span>
        <span className="h-2 w-2 rounded-full bg-[#FFC000]" />
      </div>
      <div className="h-[760px] overflow-y-auto rounded-[26px] bg-[#F6F8FB]">
        <div className="space-y-3 p-3">{children}</div>
      </div>
    </section>
  );
}

function EducationDemandSection() {
  const totalRequests = districtDemandData.reduce((sum, item) => sum + item.requests, 0);
  const maxDistrictRequests = Math.max(...districtDemandData.map((item) => item.requests));
  const maxSupportPercent = Math.max(...supportDemandData.map((item) => item.percent));
  const topSupport = supportDemandData[0];

  return (
    <section className="rounded-[24px] border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#0E2841] px-3 py-1 text-[12px] font-semibold text-white">
            프로토타입용 예시
          </span>
          <h2 className="mt-3 text-[22px] font-bold leading-tight tracking-[-0.025em] text-[#0E2841]">
            교육청 참고용 수요 데이터
          </h2>
          <p className="mt-2 text-[15px] leading-6 text-[#64748B]">
            개인을 식별하지 않는 익명 추천 로그를 자치구·지원유형 단위로 집계하여, 교육청이 지역별 추가 지원
            필요성을 참고할 수 있도록 구성한 예시입니다.
          </p>
        </div>
        <div className="rounded-[18px] bg-[#F6F8FB] px-4 py-3 text-[13px] leading-5 text-[#64748B] md:max-w-[360px]">
          본 영역은 실제 운영 시 생성될 수 있는 익명 추천 로그를 자치구·지원유형 단위로 집계한 예시입니다.
          개인 학생을 추적하지 않고, 지역별 지원 수요 변화를 파악하기 위한 보조 자료입니다.
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-4">
        <DemandMetric label="추천 요청 수" value={`${totalRequests}건`} note="구로·영등포·금천 합산 예시" />
        <DemandMetric label="상위 요청 유형" value={topSupport.type} note={`${topSupport.percent}% 비중`} />
        <DemandMetric label="보호자 지원 요청" value="3개 자치구" note="안내·통번역·가족지원 집계" />
        <DemandMetric label="추천 작동 단계" value="2단계" note="사용자 경로 안내 + 교육청 참고자료" />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[22px] border border-[#E5E7EB] bg-[#F6F8FB] p-4">
          <h3 className="text-[17px] font-bold tracking-[-0.025em] text-[#0E2841]">자치구별 추천 요청 수</h3>
          <p className="mt-1 text-[13px] text-[#64748B]">실제 운영 데이터가 아닌 프로토타입용 예시 데이터입니다.</p>
          <div className="mt-4 space-y-3">
            {districtDemandData.map((item) => (
              <MiniBar
                key={item.district}
                label={item.district}
                value={`${item.requests}건`}
                width={(item.requests / maxDistrictRequests) * 100}
              />
            ))}
          </div>
        </div>

        <div className="rounded-[22px] border border-[#E5E7EB] bg-[#F6F8FB] p-4">
          <h3 className="text-[17px] font-bold tracking-[-0.025em] text-[#0E2841]">지원 유형별 요청 비율</h3>
          <p className="mt-1 text-[13px] text-[#64748B]">입학절차 문의를 제외한 핵심 지원 유형 예시입니다.</p>
          <div className="mt-4 space-y-3">
            {supportDemandData.map((item) => (
              <MiniBar
                key={item.type}
                label={item.type}
                value={`${item.percent}%`}
                width={(item.percent / maxSupportPercent) * 100}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-4">
          <h3 className="text-[17px] font-bold tracking-[-0.025em] text-[#0E2841]">
            지역 단위 학생 수 참고값
          </h3>
          <p className="mt-1 text-[13px] text-[#64748B]">이주배경학생 또는 다문화학생 수를 지역 단위 샘플 값으로 표시합니다.</p>
          <div className="mt-4 grid gap-2">
            {districtDemandData.map((item) => (
              <div key={item.district} className="flex items-center justify-between rounded-[16px] bg-[#F6F8FB] px-3 py-2">
                <div>
                  <p className="text-[14px] font-semibold text-[#1F2937]">{item.district}</p>
                  <p className="text-[12px] text-[#64748B]">{item.mainSignal}</p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-[13px] font-bold text-[#0E2841]">
                  {item.students.toLocaleString()}명
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-4">
          <h3 className="text-[17px] font-bold tracking-[-0.025em] text-[#0E2841]">
            보호자 지원 요청 증가 지역
          </h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {guardianSupportTrends.map((item) => (
              <div key={item.district} className="rounded-[18px] bg-[#F6F8FB] p-3">
                <p className="text-[14px] font-bold text-[#0E2841]">{item.district}</p>
                <p className="mt-1 text-[13px] leading-5 text-[#64748B]">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-[18px] bg-[#FFF7D6] p-3">
            <p className="text-[13px] font-semibold leading-5 text-[#6D4B00]">
              사용자에게는 맞춤형 문의처를 안내하고, 교육청에는 익명화된 이용 데이터를 바탕으로 지역별
              추가지원 방향을 참고자료로 제공합니다.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-[22px] border border-[#E5E7EB] bg-[#0E2841] p-4 text-white">
        <h3 className="text-[17px] font-bold tracking-[-0.025em]">최근 수요 변화 기반 추가지원 제안</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {policySuggestionData.map((suggestion) => (
            <div key={suggestion} className="rounded-[18px] bg-white/10 p-3 text-[13px] leading-5 text-slate-100">
              <span className="mb-2 inline-flex rounded-full bg-[#FFC000] px-2.5 py-1 text-[12px] font-bold text-[#0E2841]">
                추가지원 검토
              </span>
              <p>{suggestion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemandMetric({ label, value, note }) {
  return (
    <div className="rounded-[18px] border border-[#E5E7EB] bg-[#F6F8FB] p-4">
      <p className="text-[13px] font-semibold text-[#64748B]">{label}</p>
      <p className="mt-2 text-[21px] font-bold tracking-[-0.025em] text-[#0E2841]">{value}</p>
      <p className="mt-1 text-[12px] text-[#64748B]">{note}</p>
    </div>
  );
}

function MiniBar({ label, value, width }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-3 text-[13px]">
        <span className="font-semibold text-[#1F2937]">{label}</span>
        <span className="font-bold text-[#0E2841]">{value}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-[#FFC000]" style={{ width: `${Math.max(width, 8)}%` }} />
      </div>
    </div>
  );
}

function InputScreen({
  t,
  selectedLanguage,
  setSelectedLanguage,
  user,
  reviewUser,
  parsedFreeText,
  updateUserField,
  freeText,
  setFreeText,
  toggleNeed,
  onRecommend,
}) {
  return (
    <>
      <section className="rounded-[22px] bg-[#0E2841] p-4 text-white">
        <div className="flex items-center gap-2 text-[15px] font-bold text-white">
          <Globe2 className="h-4 w-4" />
          {t.languageTitle}
        </div>
        <p className="mt-1.5 text-[13px] leading-5 text-slate-200">{t.languageGuide}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {languageTabs.map((language) => (
            <button
              key={language}
              type="button"
              onClick={() => setSelectedLanguage(language)}
              className={`rounded-[16px] px-3 py-2 text-[14px] font-semibold transition ${
                selectedLanguage === language
                  ? "bg-[#FFC000] text-[#0E2841]"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {language}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[22px] border border-[#E5E7EB] bg-white p-3.5">
        <SectionTitle icon={ClipboardCheck} title={t.onboardingTitle} />
        <p className="mt-2 rounded-[16px] bg-[#F6F8FB] px-3 py-2 text-[13px] leading-5 text-[#64748B]">
          {t.privacyNotice}
        </p>
        <div className="mt-3 grid gap-3">
          <SelectInput
            label={t.onboardingLabels.region}
            value={user.region}
            options={onboardingOptions.region}
            selectedLanguage={selectedLanguage}
            onChange={(value) => updateUserField("region", value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <Field label={t.onboardingLabels.age}>
              <input
                type="number"
                value={user.age}
                onChange={(event) => updateUserField("age", event.target.value)}
                className="h-10 w-full rounded-[16px] border border-[#E5E7EB] bg-[#F6F8FB] px-3 text-[15px] font-medium outline-none focus:border-[#0E2841]"
              />
            </Field>
            <SelectInput
              label={t.onboardingLabels.schoolLevel}
              value={user.schoolLevel}
              options={onboardingOptions.schoolLevel}
              selectedLanguage={selectedLanguage}
              onChange={(value) => updateUserField("schoolLevel", value)}
            />
          </div>
          <SelectInput
            label={t.onboardingLabels.language}
            value={user.language}
            options={onboardingOptions.language}
            selectedLanguage={selectedLanguage}
            onChange={(value) => updateUserField("language", value)}
          />
          <SelectInput
            label={t.onboardingLabels.koreanLevel}
            value={user.koreanLevel}
            options={onboardingOptions.koreanLevel}
            selectedLanguage={selectedLanguage}
            onChange={(value) => updateUserField("koreanLevel", value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <SelectInput
              label={t.onboardingLabels.entryPeriod}
              value={user.entryPeriod}
              options={onboardingOptions.entryPeriod}
              selectedLanguage={selectedLanguage}
              onChange={(value) => updateUserField("entryPeriod", value)}
            />
            <SelectInput
              label={t.onboardingLabels.enrollmentStatus}
              value={user.enrollmentStatus}
              options={onboardingOptions.enrollmentStatus}
              selectedLanguage={selectedLanguage}
              onChange={(value) => updateUserField("enrollmentStatus", value)}
            />
          </div>
          <SelectInput
            label={t.onboardingLabels.guardianKorean}
            value={user.guardianKorean}
            options={onboardingOptions.guardianKorean}
            selectedLanguage={selectedLanguage}
            onChange={(value) => updateUserField("guardianKorean", value)}
          />
          <SelectInput
            label={t.onboardingLabels.commuteLimit}
            value={user.commuteLimit}
            options={onboardingOptions.commuteLimit}
            selectedLanguage={selectedLanguage}
            onChange={(value) => updateUserField("commuteLimit", value)}
          />
        </div>
      </section>

      <section className="rounded-[22px] border border-[#E5E7EB] bg-white p-3.5">
        <SectionTitle icon={MessageCircle} title={t.chatTitle} />
        <div className="mt-3 flex gap-2.5">
          <div className="flex h-9 w-9 flex-none items-center justify-center rounded-[16px] bg-[#0E2841] text-[#FFC000]">
            <Bot className="h-5 w-5" />
          </div>
          <p className="rounded-[16px] bg-[#F6F8FB] px-3 py-2 text-[13px] leading-5 text-[#64748B]">{t.chatGuide}</p>
        </div>
        <textarea
          value={freeText}
          onChange={(event) => setFreeText(event.target.value)}
          placeholder={"예: 보호자가 한국어를 못해서 통역이 필요해요.\n예: 아직 학교에 안 갔고 한국어 수업이 필요해요.\n예: 학교생활 적응이 어렵고 상담을 받고 싶어요."}
          className="mt-3 min-h-24 w-full resize-none rounded-[16px] border border-[#E5E7EB] bg-[#F6F8FB] p-3 text-[15px] leading-6 outline-none focus:border-[#0E2841]"
        />
        {parsedFreeText.detectedTags.length > 0 && (
          <div className="mt-3 rounded-[16px] bg-[#FFF7D6] px-3 py-2">
            <p className="text-[13px] font-semibold leading-5 text-[#6D4B00]">
              입력 내용을 바탕으로 필요한 도움을 이렇게 정리했어요.
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {parsedFreeText.detectedTags.map((tag) => (
                <span key={tag} className="rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-[#0E2841]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {helpOptions.map((need) => {
            const isSelected = (user.needs ?? []).includes(need);
            return (
              <button
                key={need}
                type="button"
                onClick={() => toggleNeed(need)}
                className={`rounded-full border px-3 py-1.5 text-[13px] font-semibold transition ${
                  isSelected
                    ? "border-[#0E2841] bg-[#0E2841] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#FFC000]"
                }`}
              >
                {need}
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-[22px] border border-[#E5E7EB] bg-white p-3.5">
        <SectionTitle icon={ShieldCheck} title={t.inputReviewTitle} />
        <p className="mt-2 text-[13px] leading-5 text-[#64748B]">{t.inputReviewLead}</p>
        <div className="mt-3 grid gap-2">
          {inputReviewFields.map((field) => (
            <div key={field} className="flex items-start justify-between gap-3 rounded-[16px] bg-[#F6F8FB] px-3 py-2">
              <span className="text-[13px] font-semibold text-[#64748B]">
                {field === "needs" ? t.chatTitle : t.onboardingLabels[field]}
              </span>
              <span className="max-w-[210px] text-right text-[13px] font-medium leading-5 text-[#1F2937]">
                {formatReviewFieldValue(field, reviewUser, selectedLanguage)}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-[16px] bg-amber-50 px-3 py-2 text-[13px] leading-5 text-[#6d4b00]">{t.aiHelperNote}</p>
      </section>

      <button
        type="button"
        onClick={onRecommend}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-[18px] bg-[#FFC000] px-4 text-[15px] font-bold text-[#0E2841] transition hover:brightness-95"
      >
        <Sparkles className="h-4 w-4" />
        {t.recommendButton}
      </button>
    </>
  );
}

function ResultScreen({
  t,
  user,
  selectedLanguage,
  recommendationRequested,
  routes,
  nextActions,
  checkedItems,
  setCheckedItems,
  inquiryMessages,
  copyText,
  copiedKey,
}) {
  if (!recommendationRequested) {
    return (
      <section className="flex h-[700px] flex-col items-center justify-center rounded-[22px] border border-[#E5E7EB] bg-white p-5 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-[#F6F8FB] text-[#0E2841]">
          <FileText className="h-7 w-7" />
        </div>
        <h2 className="mt-5 text-[20px] font-bold leading-snug tracking-[-0.025em] text-[#0E2841]">
          {t.resultPlaceholderTitle}
        </h2>
        <p className="mt-3 text-[14px] leading-6 text-[#64748B]">{t.resultPlaceholderBody}</p>
      </section>
    );
  }

  return (
    <>
      <section className="rounded-[22px] border border-[#E5E7EB] bg-white p-3.5">
        <SectionTitle icon={Building2} title={t.resultTitle} />
        <p className="mt-2 text-[13px] leading-5 text-[#64748B]">{t.resultSubtitle}</p>
        <div className="mt-3 space-y-3">
          <RouteCard
            route={routes.primary}
            label={t.primaryRoute}
            user={user}
            selectedLanguage={selectedLanguage}
            t={t}
          />
          <RouteCard
            route={routes.companion}
            label={t.companionRoute}
            user={user}
            selectedLanguage={selectedLanguage}
            t={t}
            secondary
          />
        </div>
      </section>

      <section id="next-actions" className="rounded-[22px] border border-[#E5E7EB] bg-white p-3.5">
        <SectionTitle icon={CheckCircle2} title={t.nextTodoTitle} />
        <p className="mt-2 text-[13px] leading-5 text-[#64748B]">{t.nextTodoSubtitle}</p>
        <div className="mt-3 space-y-2">
          {nextActions.map((action, index) => (
            <label
              key={action}
              className="flex cursor-pointer items-start gap-2.5 rounded-[16px] bg-[#F6F8FB] px-3 py-2.5 text-[14px] leading-5 text-[#1F2937]"
            >
              <input
                type="checkbox"
                checked={Boolean(checkedItems[index])}
                onChange={() => setCheckedItems((items) => ({ ...items, [index]: !items[index] }))}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0E2841]"
              />
              <span>{action}</span>
            </label>
          ))}
        </div>
      </section>

      <section id="inquiry-phone" className="rounded-[22px] border border-[#E5E7EB] bg-white p-3.5">
        <SectionTitle icon={Languages} title={t.inquiryTitle} />
        <p className="mt-2 text-[13px] leading-5 text-[#64748B]">{t.inquiryGuide}</p>
        <div className="mt-4 space-y-3">
          {inquiryMessages.map((message, index) => (
            <div key={message.label} className="rounded-[18px] border border-[#E5E7EB] bg-[#F6F8FB] p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] font-bold text-[#0E2841]">{message.label}</p>
                <button
                  type="button"
                  onClick={() => copyText(`${message.korean}\n\n${message.translated}`, `inquiry-${index}`)}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[12px] font-semibold text-[#64748B]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copiedKey === `inquiry-${index}` ? t.copied : t.copy}
                </button>
              </div>
              <p className="mt-3 text-[12px] font-semibold text-[#64748B]">{t.koreanOriginal}</p>
              <p className="mt-1 text-[14px] leading-6 text-[#1F2937]">{message.korean}</p>
              <p className="mt-3 text-[12px] font-semibold text-[#64748B]">{t.selectedLanguageExample}</p>
              <p className="mt-1 text-[14px] leading-6 text-[#1F2937]">{message.translated}</p>
            </div>
          ))}
        </div>
      </section>

      <DetailsPanel routes={routes} selectedLanguage={selectedLanguage} t={t} />
      <AlternativeRoutesPanel routes={routes} selectedLanguage={selectedLanguage} t={t} />
    </>
  );
}

function RouteCard({ route, label, user, selectedLanguage, t, secondary = false }) {
  if (!route) return null;

  const phoneText = formatPhoneLine(route, selectedLanguage);

  return (
    <article
      className={`rounded-[22px] border p-3.5 ${
        secondary ? "border-[#E5E7EB] bg-[#F6F8FB]" : "border-[#FFC000] bg-[#FFF7D6]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-[12px] font-bold ${
              secondary ? "bg-white text-[#0E2841]" : "bg-[#FFC000] text-[#0E2841]"
            }`}
          >
            {label}
          </span>
          <h3 className="mt-2.5 text-[18px] font-bold leading-snug tracking-[-0.025em] text-[#0E2841]">{route.name}</h3>
          <InstitutionAltName name={route.name} selectedLanguage={selectedLanguage} />
        </div>
        <School className="h-5 w-5 flex-none text-[#0E2841]" />
      </div>

      <div className="mt-2.5 flex flex-wrap gap-2">
        <Badge>{getRouteType(route, selectedLanguage)}</Badge>
        <Badge>{translateAccessMemo(route.accessMemo, selectedLanguage)}</Badge>
      </div>

      <p className="mt-3 text-[14px] leading-6 text-[#1F2937]">{getRouteRole(route, selectedLanguage)}</p>

      <div className="mt-3 space-y-2">
        <InfoLine icon={PhoneCall} label={t.institutionPhone} value={phoneText} />
        <InfoLine icon={Building2} label={t.relatedOffice} value={route.jurisdiction} />
        {route.educationOfficePhone && (
          <InfoLine
            icon={PhoneCall}
            label={selectedLanguage === "한국어" ? "관할 교육지원청 문의" : t.relatedOffice}
            value={route.educationOfficePhone}
          />
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <a
          href="#inquiry-phone"
          className="rounded-[16px] bg-[#0E2841] px-3 py-2.5 text-center text-[13px] font-bold text-white"
        >
          {t.makeInquiry}
        </a>
        <a
          href="#next-actions"
          className="rounded-[16px] bg-white px-3 py-2.5 text-center text-[13px] font-bold text-[#0E2841] ring-1 ring-[#E5E7EB]"
        >
          {t.nextStep}
        </a>
      </div>
    </article>
  );
}

function DetailsPanel({ routes, selectedLanguage, t }) {
  const mainRoutes = [routes.primary, routes.companion].filter(Boolean);

  return (
    <details className="group rounded-[22px] border border-[#E5E7EB] bg-white p-3.5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[#0E2841]">
          <FileText className="h-4 w-4" />
          {t.detailsTitle}
        </span>
        <ChevronDown className="h-4 w-4 text-slate-500 transition group-open:rotate-180" />
      </summary>

      <div className="mt-3 space-y-3">
        {mainRoutes.map((route) => (
          <div key={route.id} className="rounded-[18px] bg-[#F6F8FB] p-3">
            <h3 className="text-[15px] font-bold text-[#0E2841]">{route.name}</h3>
            <InstitutionAltName name={route.name} selectedLanguage={selectedLanguage} />
            <div className="mt-3 grid gap-2 text-[13px] leading-5 text-[#1F2937]">
              <DetailRow label={t.dataSource} value={route.source || "-"} />
              <DetailRow label={t.phoneSource} value={route.phoneSource || "-"} />
              {route.educationOfficePhoneSource && (
                <DetailRow label={t.officePhoneSource} value={route.educationOfficePhoneSource} />
              )}
              <DetailRow label={t.usedInfo} value={route.note || route.supports?.join(", ") || "-"} />
              <DetailRow label={t.keyReasons} value={getVisibleReasons(route, selectedLanguage).join(" ")} />
              <DetailRow label={t.accessReason} value={translateAccessMemo(route.accessMemo, selectedLanguage) || "-"} />
            </div>
          </div>
        ))}
      </div>
    </details>
  );
}

function AlternativeRoutesPanel({ routes, selectedLanguage, t }) {
  return (
    <details className="group rounded-[22px] border border-[#E5E7EB] bg-white p-3.5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[#0E2841]">
          <Building2 className="h-4 w-4" />
          {t.alternateRoutes}
        </span>
        <ChevronDown className="h-4 w-4 text-slate-500 transition group-open:rotate-180" />
      </summary>
      <div className="mt-3 space-y-2.5">
        {routes.alternatives.map((route) => (
          <div key={route.id} className="rounded-[18px] border border-[#E5E7EB] bg-[#F6F8FB] p-3">
            <div className="flex flex-col gap-1">
              <p className="text-[18px] font-bold leading-snug tracking-[-0.025em] text-[#1F2937]">{route.name}</p>
              <InstitutionAltName name={route.name} selectedLanguage={selectedLanguage} />
              <p className="text-[16px] font-semibold leading-6 text-[#0E2841]">
                {formatAlternativePhone(route, selectedLanguage)}
              </p>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge>{getRouteType(route, selectedLanguage)}</Badge>
              <Badge>{route.region}</Badge>
              <Badge>{route.jurisdiction}</Badge>
            </div>
            <p className="mt-2 text-[13px] leading-5 text-[#64748B]">{getRouteRole(route, selectedLanguage)}</p>
          </div>
        ))}
      </div>
    </details>
  );
}

function SectionTitle({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-2 text-[20px] font-bold leading-tight tracking-[-0.025em] text-[#0E2841]">
      <Icon className="h-5 w-5" />
      <h2>{title}</h2>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[13px] font-semibold text-[#64748B]">{label}</span>
      {children}
    </label>
  );
}

function SelectInput({ label, value, options, onChange, selectedLanguage }) {
  return (
    <Field label={label}>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-[16px] border border-[#E5E7EB] bg-[#F6F8FB] px-3 text-[15px] font-medium outline-none focus:border-[#0E2841]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {getLocalizedOptionLabel(option, selectedLanguage)}
          </option>
        ))}
      </select>
    </Field>
  );
}

function getLocalizedOptionLabel(option, language) {
  return optionLabelCopy[language]?.[option] ?? optionLabelCopy.한국어?.[option] ?? option;
}

function formatReviewFieldValue(field, user, selectedLanguage) {
  if (field === "needs") {
    return (user.needs ?? []).map((need) => getLocalizedOptionLabel(need, selectedLanguage)).join(", ");
  }

  return getLocalizedOptionLabel(user[field], selectedLanguage);
}

const institutionRomanizedNames = {
  서울특별시남부교육지원청: "Seoul-teukbyeolsi Nambu Gyoyukjiwoncheong",
  서울홍파초등학교: "Seoul Hongpa Chodeung Hakgyo",
  서울구로초등학교: "Seoul Guro Chodeung Hakgyo",
  서울구로남초등학교: "Seoul Guronam Chodeung Hakgyo",
  서울대동초등학교: "Seoul Daedong Chodeung Hakgyo",
  서울도신초등학교: "Seoul Dosin Chodeung Hakgyo",
  서울동구로초등학교: "Seoul Dongguro Chodeung Hakgyo",
  서울문성초등학교: "Seoul Munseong Chodeung Hakgyo",
  서울시흥초등학교: "Seoul Siheung Chodeung Hakgyo",
  서울신구로초등학교: "Seoul Singuro Chodeung Hakgyo",
  서울신대림초등학교: "Seoul Sindaerim Chodeung Hakgyo",
  서울신영초등학교: "Seoul Sinyeong Chodeung Hakgyo",
  서울영림초등학교: "Seoul Yeongnim Chodeung Hakgyo",
  서울영일초등학교: "Seoul Yeongil Chodeung Hakgyo",
  서울정심초등학교: "Seoul Jeongsim Chodeung Hakgyo",
  서울광희초등학교: "Seoul Gwanghui Chodeung Hakgyo",
  서울삼광초등학교: "Seoul Samgwang Chodeung Hakgyo",
  서울용암초등학교: "Seoul Yongam Chodeung Hakgyo",
  서울이태원초등학교: "Seoul Itaewon Chodeung Hakgyo",
  서울충무초등학교: "Seoul Chungmu Chodeung Hakgyo",
  서울방화초등학교: "Seoul Banghwa Chodeung Hakgyo",
  서울교육대학교부설초등학교: "Seoul Gyoyukdaehakgyo Buseol Chodeung Hakgyo",
  서울문창초등학교: "Seoul Munchang Chodeung Hakgyo",
  서울동명초등학교: "Seoul Dongmyeong Chodeung Hakgyo",
  서울성수초등학교: "Seoul Seongsu Chodeung Hakgyo",
  서울신양초등학교: "Seoul Sinyang Chodeung Hakgyo",
  서울용마초등학교: "Seoul Yongma Chodeung Hakgyo",
  선정중학교: "Seonjeong Jung Hakgyo",
  구로중학교: "Guro Jung Hakgyo",
  대림중학교: "Daerim Jung Hakgyo",
  오산중학교: "Osan Jung Hakgyo",
  한양중학교: "Hanyang Jung Hakgyo",
  광장중학교: "Gwangjang Jung Hakgyo",
  덕일전자공업고등학교: "Deogil Jeonja Gongeop Godeung Hakgyo",
  대원여자고등학교: "Daewon Yeoja Godeung Hakgyo",
  대일관광고등학교: "Daeil Gwangwang Godeung Hakgyo",
  서울관광고등학교: "Seoul Gwangwang Godeung Hakgyo",
  선정고등학교: "Seonjeong Godeung Hakgyo",
  해성국제컨벤션고등학교: "Haeseong Gukje Convention Godeung Hakgyo",
  "지구촌학교(초)": "Jiguchon Hakgyo (Cho)",
  "지구촌학교(중)": "Jiguchon Hakgyo (Jung)",
  "여명학교(중)": "Yeomyeong Hakgyo (Jung)",
  서울다솜관광고등학교: "Seoul Dasom Gwangwang Godeung Hakgyo",
  서울구로남초등학교병설유치원: "Seoul Guronam Chodeung Hakgyo Byeongseol Yuchiwon",
  서울대동초등학교병설유치원: "Seoul Daedong Chodeung Hakgyo Byeongseol Yuchiwon",
  서울영림초등학교병설유치원: "Seoul Yeongnim Chodeung Hakgyo Byeongseol Yuchiwon",
  "서울 남유치원": "Seoul Nam Yuchiwon",
  우성유치원: "Useong Yuchiwon",
  봄샘유치원: "Bomsaem Yuchiwon",
  서울사근초등학교병설유치원: "Seoul Sageun Chodeung Hakgyo Byeongseol Yuchiwon",
  슬기유치원: "Seulgi Yuchiwon",
  구로구가족센터: "Guro-gu Gajok Center",
  영등포구가족센터: "Yeongdeungpo-gu Gajok Center",
  금천구가족센터: "Geumcheon-gu Gajok Center",
  구로구청소년상담복지센터: "Guro-gu Cheongsonyeon Sangdam Bokji Center",
  금천구청소년상담복지센터: "Geumcheon-gu Cheongsonyeon Sangdam Bokji Center",
  "남부 Wee센터": "Nambu Wee Center",
  구로진로직업체험지원센터: "Guro Jinro Jigeop Cheheom Jiwon Center",
  영등포진로직업체험지원센터: "Yeongdeungpo Jinro Jigeop Cheheom Jiwon Center",
  금천진로직업체험지원센터: "Geumcheon Jinro Jigeop Cheheom Jiwon Center",
};

function getInstitutionAltName(name, selectedLanguage) {
  if (selectedLanguage === "한국어") return "";
  return institutionRomanizedNames[name] ?? "";
}

function InstitutionAltName({ name, selectedLanguage }) {
  const altName = getInstitutionAltName(name, selectedLanguage);
  if (!altName) return null;

  return <p className="mt-0.5 text-[12px] font-semibold leading-4 text-[#64748B]">{altName}</p>;
}

function Badge({ children }) {
  return <span className="rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-[#64748B]">{children}</span>;
}

function InfoLine({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2 rounded-[16px] bg-white px-3 py-2 text-[13px] leading-5 ring-1 ring-[#E5E7EB]">
      <Icon className="mt-0.5 h-3.5 w-3.5 flex-none text-[#0E2841]" />
      <div>
        <p className="font-semibold text-[#64748B]">{label}</p>
        <p className="font-medium text-[#1F2937]">{value}</p>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="grid grid-cols-[104px_1fr] gap-3 rounded-[14px] bg-white px-3 py-2">
      <span className="font-semibold text-[#64748B]">{label}</span>
      <span className="font-medium text-[#1F2937]">{value}</span>
    </div>
  );
}

function parseFreeTextToUserFields(freeText, currentUser, manualFieldOverrides = {}) {
  const text = `${freeText ?? ""}`.replace(/\s+/g, " ").trim();
  const detectedNeeds = [];
  const detectedTags = [];
  let detectedGuardianKorean = null;
  let detectedKoreanLevel = null;
  let detectedEnrollmentStatus = null;

  const addNeed = (need) => {
    if (!detectedNeeds.includes(need)) detectedNeeds.push(need);
    if (!detectedTags.includes(need)) detectedTags.push(need);
  };
  const hasAny = (keywords) => keywords.some((keyword) => text.includes(keyword));

  if (
    hasAny([
      "통역",
      "번역",
      "통번역",
      "말이 안 통해",
      "의사소통",
      "한국어로 설명",
      "부모님이 못 알아들",
      "보호자가 못 알아들",
    ])
  ) {
    addNeed("통번역");
  }

  if (hasAny(["보호자", "부모", "부모님", "엄마", "아빠", "가족", "가족이", "부모가", "보호자가"])) {
    addNeed("보호자 안내");
  }

  if (
    hasAny([
      "보호자가 한국어를 못",
      "부모님이 한국어를 못",
      "엄마가 한국어를 못",
      "아빠가 한국어를 못",
      "보호자 한국어 어려움",
      "부모님 한국어 어려움",
      "보호자가 못 알아들",
      "부모님이 못 알아들",
    ])
  ) {
    detectedGuardianKorean = "어려움";
    addNeed("통번역");
    addNeed("보호자 안내");
  }

  if (
    hasAny([
      "한국어 못",
      "한국말 못",
      "한국어 어려움",
      "한국말 어려움",
      "한국어를 전혀",
      "한국어 수업",
      "한국어 교육",
      "한국어 배우",
      "한국어교실",
      "한국어학급",
    ])
  ) {
    addNeed("한국어교육");
    detectedKoreanLevel =
      hasAny(["한국어 못", "한국말 못", "한국어를 전혀"]) || !currentUser.koreanLevel ? "전혀 못함" : "초급";
  }

  if (
    hasAny([
      "입학",
      "학교에 안 갔",
      "학교 안 갔",
      "아직 학교",
      "학교 배정",
      "전학",
      "편입",
      "학교를 가야",
      "어디 학교",
      "학교 등록",
      "입국했는데 학교",
    ])
  ) {
    addNeed("입학절차");
    detectedEnrollmentStatus = "한국 학교 미입학";
  }

  const hasCareerKeyword = hasAny(["진로", "진학", "대학", "직업", "고등학교 이후", "취업", "전공", "학과"]);

  if (
    !hasCareerKeyword &&
    hasAny(["상담", "불안", "힘들", "적응이 어려", "친구", "따돌림", "관계", "학교생활 어려움", "마음", "스트레스"])
  ) {
    addNeed("상담");
  }

  if (hasCareerKeyword) {
    addNeed("진로상담");
  }

  if (hasAny(["가족지원", "생활지원", "정착", "체류", "생활 정보", "가족센터", "다문화센터"])) {
    addNeed("가족지원");
  }

  const mergedNeeds = [...new Set([...(currentUser.needs ?? []), ...detectedNeeds])];
  const finalUser = {
    ...currentUser,
    needs: mergedNeeds,
    guardianKorean:
      detectedGuardianKorean && !manualFieldOverrides.guardianKorean
        ? detectedGuardianKorean
        : currentUser.guardianKorean,
    koreanLevel:
      detectedKoreanLevel && !manualFieldOverrides.koreanLevel ? detectedKoreanLevel : currentUser.koreanLevel,
    enrollmentStatus:
      detectedEnrollmentStatus && !manualFieldOverrides.enrollmentStatus
        ? detectedEnrollmentStatus
        : currentUser.enrollmentStatus,
  };

  return {
    detectedNeeds,
    detectedGuardianKorean,
    detectedKoreanLevel,
    detectedEnrollmentStatus,
    detectedTags,
    summaryText: detectedTags.length > 0 ? detectedTags.join(", ") : "",
    finalUser,
  };
}

function selectDisplayRoutes(scoredInstitutions, user) {
  const primaryRouteType = determinePrimaryRoute(user);
  const secondaryRouteType = determineSecondaryRoute(user, primaryRouteType);
  const primaryCandidates = getInstitutionsByRoute(primaryRouteType, scoredInstitutions, user);
  const secondaryCandidates = getInstitutionsByRoute(secondaryRouteType, scoredInstitutions, user);
  const primary =
    getBestInstitutionInRoute(primaryCandidates, user, primaryRouteType) ??
    getBestInstitutionInRoute(scoredInstitutions, user, primaryRouteType) ??
    scoredInstitutions[0];
  const companion =
    getBestInstitutionInRoute(secondaryCandidates, user, secondaryRouteType, primary?.id) ??
    scoredInstitutions.find((institution) => institution.id !== primary?.id);
  const selectedIds = new Set([primary?.id, companion?.id].filter(Boolean));
  const alternatives = scoredInstitutions.filter((institution) => !selectedIds.has(institution.id)).slice(0, 5);
  return { primary, companion, alternatives, primaryRouteType, secondaryRouteType };
}

function determinePrimaryRoute(user) {
  if (hasDirectFamilyNeed(user)) return "family_support";
  if (hasAdmissionNeed(user)) return "admission_support";
  if (hasOnlyCareerNeed(user)) return "career_support";
  if (hasKoreanEducationNeed(user)) return "korean_education";
  if (hasCounselingNeed(user)) return "counseling_support";
  if (hasCareerNeed(user)) return "career_support";
  if (hasGuardianSupportNeed(user)) return "family_support";
  return "admission_support";
}

function determineSecondaryRoute(user, primaryRouteType) {
  const rules = {
    family_support: [
      ["admission_support", hasAdmissionNeed(user)],
      ["korean_education", hasKoreanEducationNeed(user)],
      ["counseling_support", hasCounselingNeed(user)],
      ["career_support", hasCareerNeed(user)],
    ],
    admission_support: [
      ["korean_education", hasKoreanEducationNeed(user)],
      ["family_support", hasDirectFamilyNeed(user) || hasGuardianSupportNeed(user)],
      ["counseling_support", hasCounselingNeed(user)],
      ["career_support", hasCareerNeed(user)],
    ],
    korean_education: [
      ["admission_support", hasAdmissionNeed(user)],
      ["family_support", hasDirectFamilyNeed(user) || hasGuardianSupportNeed(user)],
      ["counseling_support", hasCounselingNeed(user)],
      ["career_support", hasCareerNeed(user)],
    ],
    counseling_support: [
      ["family_support", hasDirectFamilyNeed(user) || hasGuardianSupportNeed(user)],
      ["career_support", hasCareerNeed(user)],
      ["admission_support", hasAdmissionNeed(user)],
      ["korean_education", hasKoreanEducationNeed(user)],
    ],
    career_support: [
      ["counseling_support", hasCounselingNeed(user)],
      ["family_support", hasDirectFamilyNeed(user) || hasGuardianSupportNeed(user)],
      ["admission_support", hasAdmissionNeed(user)],
      ["korean_education", hasKoreanEducationNeed(user)],
    ],
  };

  const matched = (rules[primaryRouteType] ?? []).find(([routeType, isActive]) => routeType !== primaryRouteType && isActive);
  if (matched) return matched[0];
  return ["admission_support", "korean_education", "family_support", "counseling_support", "career_support"].find(
    (routeType) => routeType !== primaryRouteType,
  );
}

function getInstitutionsByRoute(routeType, institutions, user) {
  const candidates = institutions.filter((institution) => institutionMatchesRoute(routeType, institution, user));
  return candidates.length > 0 ? candidates : institutions;
}

function getBestInstitutionInRoute(candidates, user, routeType, excludeId = "") {
  return candidates
    .filter((institution) => institution.id !== excludeId)
    .map((institution) => ({
      ...institution,
      internalRouteType: routeType,
      routeFitScore: calculateInstitutionFitInRoute(institution, user, routeType),
    }))
    .sort((a, b) => {
      if (b.routeFitScore !== a.routeFitScore) return b.routeFitScore - a.routeFitScore;
      if (b.score !== a.score) return b.score - a.score;
      if (b.accessScore !== a.accessScore) return b.accessScore - a.accessScore;
      if (Number(b.isSample === false) !== Number(a.isSample === false)) {
        return Number(b.isSample === false) - Number(a.isSample === false);
      }
      return a.name.localeCompare(b.name, "ko");
    })[0];
}

function calculateInstitutionFitInRoute(institution, user, routeType) {
  let score = 0;
  const userJurisdiction = getJurisdictionForRegion(user.region);
  const schoolLevels = institution.schoolLevel ?? [];
  const supports = institution.supports ?? [];
  const name = institution.name ?? "";

  if (isDirectRouteInstitution(routeType, institution)) score += 40;
  if (institutionSupportsUserNeed(institution, user) || institutionMatchesRoute(routeType, institution, user)) score += 30;
  if (institution.region === user.region) score += 15;
  else if (institution.jurisdiction === userJurisdiction) score += 10;
  if (schoolLevels.includes(user.schoolLevel) || schoolLevels.includes("전체")) score += 10;
  if (institution.isSample === false) score += 5;
  if (institution.phone) score += 3;

  if (routeType === "career_support") {
    if (hasTextKeyword(name, ["진로직업체험지원센터"])) score += 60;
    else if (hasTextKeyword(name, ["진로직업"])) score += 50;
    else if (hasTextKeyword(name, ["직업체험"])) score += 45;
    else if (hasTextKeyword(name, ["진로"])) score += 40;
    if (hasSupportKeyword(supports, ["진로상담", "진로진학", "진로지원", "직업체험"])) score += 40;
    if (["중등", "고등"].includes(user.schoolLevel)) score += 15;
  }

  return score;
}

function institutionMatchesRoute(routeType, institution) {
  const supports = institution.supports ?? [];
  const note = institution.note ?? "";
  const name = institution.name ?? "";

  if (routeType === "family_support") {
    return (
      institution.type === "family_center" ||
      hasSupportKeyword(supports, ["가족지원", "보호자안내", "보호자 안내", "통번역", "생활정착"])
    );
  }
  if (routeType === "admission_support") {
    return (
      institution.type === "education_office" ||
      hasSupportKeyword(supports, ["입학절차", "관할안내", "학교배정", "학교생활지원"])
    );
  }
  if (routeType === "korean_education") {
    return (
      ["korean_support_school", "special_class", "policy_school", "korean_class", "preliminary_school"].includes(institution.type) ||
      hasSupportKeyword(supports, ["한국어교육", "한국어교실", "특별학급"]) ||
      hasTextKeyword(note, ["한국어", "한국어교실", "특별학급"])
    );
  }
  if (routeType === "counseling_support") {
    return (
      ["youth_counseling", "wee_center"].includes(institution.type) ||
      hasSupportKeyword(supports, ["상담", "정서지원", "학교생활상담", "심리상담", "또래관계"])
    );
  }
  if (routeType === "career_support") {
    return (
      institution.type === "career_center" ||
      institution.type === "career_support" ||
      hasSupportKeyword(supports, ["진로상담", "진로진학", "진로지원", "직업체험"]) ||
      hasTextKeyword(name, ["진로직업체험지원센터", "진로직업", "직업체험", "진로"]) ||
      hasTextKeyword(note, ["진로", "직업체험"])
    );
  }
  return true;
}

function isDirectRouteInstitution(routeType, institution) {
  const directTypes = {
    family_support: ["family_center"],
    admission_support: ["education_office"],
    korean_education: ["korean_support_school", "special_class", "policy_school", "korean_class", "preliminary_school"],
    counseling_support: ["youth_counseling", "wee_center"],
    career_support: ["career_center", "career_support"],
  };
  return (directTypes[routeType] ?? []).includes(institution.type);
}

function institutionSupportsUserNeed(institution, user) {
  const needs = user.needs ?? [];
  const supports = institution.supports ?? [];
  return needs.some((need) => hasSupportKeyword(supports, [need]));
}

function hasSupportKeyword(supports, keywords) {
  return supports.some((support) => hasTextKeyword(support, keywords));
}

function hasTextKeyword(text, keywords) {
  const normalizedText = normalizeKeyword(text);
  return keywords.some((keyword) => normalizedText.includes(normalizeKeyword(keyword)));
}

function normalizeKeyword(value) {
  return `${value ?? ""}`.replace(/[\s·ㆍ]/g, "");
}

function hasDirectFamilyNeed(user) {
  return (user.needs ?? []).includes("가족지원");
}

function hasGuardianSupportNeed(user) {
  const needs = user.needs ?? [];
  return needs.includes("통번역") || needs.includes("보호자 안내") || `${user.guardianKorean ?? ""}`.includes("어려움");
}

function hasAdmissionNeed(user) {
  return (user.needs ?? []).includes("입학절차") || `${user.enrollmentStatus ?? ""}`.includes("미입학");
}

function hasKoreanEducationNeed(user) {
  return (
    (user.needs ?? []).includes("한국어교육") ||
    `${user.koreanLevel ?? ""}`.includes("전혀") ||
    `${user.koreanLevel ?? ""}`.includes("초급")
  );
}

function hasCounselingNeed(user) {
  return (user.needs ?? []).includes("상담");
}

function hasCareerNeed(user) {
  return (user.needs ?? []).includes("진로상담");
}

function hasOnlyCareerNeed(user) {
  const needs = user.needs ?? [];
  return (
    needs.includes("진로상담") &&
    !needs.includes("가족지원") &&
    !needs.includes("입학절차") &&
    !needs.includes("한국어교육") &&
    !needs.includes("상담")
  );
}

function getRoutePriority(user, institution) {
  const needs = user.needs ?? [];
  const supports = institution.supports ?? [];
  const userJurisdiction = getJurisdictionForRegion(user.region);
  let priority = 0;

  if (institution.region === user.region) priority += 10;
  if (institution.jurisdiction === userJurisdiction) priority += 7;
  if ((institution.schoolLevel ?? []).includes(user.schoolLevel)) priority += 8;
  if ((institution.schoolLevel ?? []).includes("전체")) priority += 4;
  if (institution.isSample === false) priority += 3;
  if (needs.includes("입학절차") && institution.type === "education_office") priority += 80;
  if (needs.includes("한국어교육") && ["korean_support_school", "special_class", "korean_class", "preliminary_school"].includes(institution.type)) {
    priority += 64;
  }
  if (hasFamilyNeed(user) && institution.type === "family_center") priority += 58;
  if (needs.includes("진로상담") && institution.type === "career_center") priority += 72;
  if (needs.includes("상담") && ["youth_counseling", "wee_center"].includes(institution.type)) priority += 62;
  if (supports.some((support) => needs.includes(support))) priority += 12;
  return priority;
}

function hasFamilyNeed(user) {
  const needs = user.needs ?? [];
  return (
    needs.includes("통번역") ||
    needs.includes("보호자 안내") ||
    needs.includes("가족지원") ||
    `${user.guardianKorean ?? ""}`.includes("어려움")
  );
}

function getRouteType(route, language) {
  const copy = routeTypeCopy[language] ?? routeTypeCopy.한국어;
  return copy[route.type] ?? copy.default;
}

function getRouteRole(route, language) {
  const copy = routeRoleCopy[language] ?? routeRoleCopy.한국어;
  return copy[route.type] ?? copy.default;
}

function getVisibleReasons(route, language) {
  const copy = reasonCopy[language] ?? reasonCopy.한국어;
  const reasons = [];

  if (route.type === "education_office") reasons.push(copy.education_office);
  else if (route.type === "family_center") reasons.push(copy.family_center);
  else if (route.type === "career_center") reasons.push(copy.career_center);
  else if (["youth_counseling", "wee_center"].includes(route.type)) reasons.push(copy.counseling);
  else reasons.push(copy.korean);

  reasons.push(translateAccessMemo(route.accessMemo, language));
  reasons.push(copy.publicData);
  reasons.push(copy.confirm);
  return reasons;
}

function formatPhoneLine(route, language) {
  const detailText = detailLabels[language] ?? detailLabels.한국어;
  if (route.phone) return route.phone;
  if (route.educationOfficePhone) return `${detailText.phoneMissing} / ${detailText.officeAvailable}: ${route.educationOfficePhone}`;
  return detailText.phoneMissing;
}

function formatAlternativePhone(route, language) {
  const detailText = detailLabels[language] ?? detailLabels.한국어;
  if (route.phone) return route.phone;
  if (route.educationOfficePhone) return `${detailText.officeAvailable}: ${route.educationOfficePhone}`;
  return detailText.phoneMissing;
}

function translateAccessMemo(memo, language) {
  const accessCopy = {
    한국어: {
      "거주 자치구 내 지원기관": "거주 자치구 내 지원기관",
      "같은 교육지원청 관할 내 지원기관": "같은 교육지원청 관할 내 지원기관",
      "서울 내 타 권역 지원기관": "서울 내 타 권역 지원기관",
      "접근성 정보 확인 필요": "접근성 정보 확인 필요",
    },
    English: {
      "거주 자치구 내 지원기관": "Support institution in the same district",
      "같은 교육지원청 관할 내 지원기관": "Support institution in the same education-office jurisdiction",
      "서울 내 타 권역 지원기관": "Support institution in another Seoul area",
      "접근성 정보 확인 필요": "Accessibility information needs confirmation",
    },
    中文: {
      "거주 자치구 내 지원기관": "居住自治区域内的支持机构",
      "같은 교육지원청 관할 내 지원기관": "同一教育支援厅管辖内的支持机构",
      "서울 내 타 권역 지원기관": "首尔其他区域的支持机构",
      "접근성 정보 확인 필요": "需要确认可达性信息",
    },
    "Tiếng Việt": {
      "거주 자치구 내 지원기관": "Cơ sở hỗ trợ trong cùng quận cư trú",
      "같은 교육지원청 관할 내 지원기관": "Cơ sở trong cùng khu vực quản lý của phòng giáo dục",
      "서울 내 타 권역 지원기관": "Cơ sở hỗ trợ ở khu vực khác trong Seoul",
      "접근성 정보 확인 필요": "Cần xác nhận thông tin tiếp cận",
    },
    Русский: {
      "거주 자치구 내 지원기관": "Учреждение в том же районе проживания",
      "같은 교육지원청 관할 내 지원기관": "Учреждение в той же юрисдикции управления образования",
      "서울 내 타 권역 지원기관": "Учреждение в другом районе Сеула",
      "접근성 정보 확인 필요": "Нужно уточнить сведения о доступности",
    },
  };
  return accessCopy[language]?.[memo] ?? memo;
}

function formatUserSummary(user) {
  return `${user.region} · ${user.age}세 · ${user.language} · ${user.koreanLevel} · ${user.enrollmentStatus}`;
}

function buildNextActions(user, language) {
  const nextActionCopy = {
    한국어: {
      age: "학생의 나이와 현재 학교 상태를 설명하기",
      korean: "한국어 수준을 간단히 말하기",
      region: "거주 자치구를 말하기",
      admission: "입학 상담 가능 여부를 문의하기",
      koreanSupport: "한국어교육 지원 가능 여부를 확인하기",
      translation: "통번역 또는 보호자 안내 지원 가능 여부를 확인하기",
      counseling: "상담기관 안내가 필요한지 문의하기",
      career: "진로·진학 상담 가능 여부를 확인하기",
    },
    English: {
      age: "Explain the student's age and current school status.",
      korean: "Briefly describe the Korean-language level.",
      region: "Say the district of residence.",
      admission: "Ask whether admission counseling is available.",
      koreanSupport: "Check whether Korean-language support is available.",
      translation: "Check interpretation or guardian guidance support.",
      counseling: "Ask whether counseling guidance is needed.",
      career: "Check whether career and further-study guidance is available.",
    },
    中文: {
      age: "说明学生年龄和当前学校状态。",
      korean: "简单说明韩语水平。",
      region: "说明居住的自治区域。",
      admission: "询问是否可以进行入学 상담。",
      koreanSupport: "确认是否可以提供韩语教育支持。",
      translation: "确认是否有口译翻译或监护人 안내支持。",
      counseling: "询问是否需要 상담기관 안내。",
      career: "确认是否可以进行 진로·진학 상담。",
    },
    "Tiếng Việt": {
      age: "Nói rõ tuổi và tình trạng trường học hiện tại của học sinh.",
      korean: "Nói ngắn gọn về trình độ tiếng Hàn.",
      region: "Nói quận nơi đang cư trú.",
      admission: "Hỏi có thể tư vấn nhập học hay không.",
      koreanSupport: "Kiểm tra có hỗ trợ học tiếng Hàn hay không.",
      translation: "Kiểm tra hỗ trợ thông phiên dịch hoặc hướng dẫn phụ huynh.",
      counseling: "Hỏi có cần hướng dẫn cơ sở tư vấn hay không.",
      career: "Kiểm tra có tư vấn hướng nghiệp hoặc học lên hay không.",
    },
    Русский: {
      age: "Объяснить возраст ученика и текущий школьный статус.",
      korean: "Кратко сказать уровень корейского языка.",
      region: "Назвать район проживания.",
      admission: "Спросить, доступна ли консультация по зачислению.",
      koreanSupport: "Уточнить, доступна ли поддержка корейского языка.",
      translation: "Уточнить поддержку перевода или 안내 для родителей.",
      counseling: "Спросить, нужна ли консультационная организация.",
      career: "Уточнить, доступна ли консультация по учебе и карьере.",
    },
  };
  const copy = nextActionCopy[language] ?? nextActionCopy.한국어;
  const actions = [copy.age, copy.korean, copy.region];
  const needs = user.needs ?? [];

  if (`${user.enrollmentStatus ?? ""}`.includes("미입학") || needs.includes("입학절차")) actions.push(copy.admission);
  if (needs.includes("한국어교육") || `${user.koreanLevel ?? ""}`.includes("전혀") || `${user.koreanLevel ?? ""}`.includes("초급")) {
    actions.push(copy.koreanSupport);
  }
  if (hasFamilyNeed(user)) actions.push(copy.translation);
  if (needs.includes("상담")) actions.push(copy.counseling);
  if (needs.includes("진로상담")) actions.push(copy.career);

  return [...new Set(actions)].slice(0, 6);
}

function buildInquiryMessages(user, route, language) {
  const routeName = route?.name ?? "문의 기관";
  const koreanNeed = (user.needs ?? []).slice(0, 2).join(", ") || "필요한 도움";
  const localizedRegion = getLocalizedOptionLabel(user.region, language);
  const localizedSchoolStatus = getLocalizedOptionLabel(user.enrollmentStatus, language);
  const localizedKoreanLevel = getLocalizedOptionLabel(user.koreanLevel, language);
  const localizedNeeds = getLocalizedNeedLabels(user.needs, language);
  const korean = `안녕하세요. 저는 ${user.region}에 거주하는 ${user.age}세 학생 보호자입니다. 현재 상태는 ${user.enrollmentStatus}이고, 한국어 수준은 ${user.koreanLevel}입니다. ${routeName}에서 ${koreanNeed} 관련 상담을 받을 수 있는지 문의드립니다.`;

  const translatedByLanguage = {
    한국어: korean,
    English: `Hello. I am the guardian of a ${user.age}-year-old student living in ${localizedRegion}. The current school status is "${localizedSchoolStatus}", and the Korean level is "${localizedKoreanLevel}". I would like to ask whether ${routeName} can provide guidance related to ${localizedNeeds}.`,
    中文: `您好。我是住在${localizedRegion}的${user.age}岁学生监护人。当前学校状态是“${localizedSchoolStatus}”，韩语水平是“${localizedKoreanLevel}”。想咨询${routeName}是否可以提供与${localizedNeeds}相关的咨询。`,
    "Tiếng Việt": `Xin chào. Tôi là phụ huynh của học sinh ${user.age} tuổi đang sống tại ${localizedRegion}. Tình trạng hiện tại là "${localizedSchoolStatus}" và trình độ tiếng Hàn là "${localizedKoreanLevel}". Tôi muốn hỏi ${routeName} có thể tư vấn về ${localizedNeeds} hay không.`,
    Русский: `Здравствуйте. Я родитель ученика ${user.age} лет, проживающего в ${localizedRegion}. Текущий школьный статус: "${localizedSchoolStatus}", уровень корейского: "${localizedKoreanLevel}". Хотелось бы узнать, может ли ${routeName} проконсультировать по вопросам: ${localizedNeeds}.`,
  };

  const office = route?.educationOfficePhone
    ? ` 관할 교육지원청 문의 번호는 ${route.educationOfficePhone}입니다.`
    : "";

  return [
    {
      label: "전화·방문할 때 사용할 문장",
      korean: `${korean}${office}`,
      translated: translatedByLanguage[language] ?? translatedByLanguage.한국어,
    },
  ];
}

function getLocalizedNeedLabels(needs, language) {
  const labels = (needs ?? []).slice(0, 2).map((need) => getLocalizedOptionLabel(need, language));
  if (labels.length > 0) return labels.join(", ");
  return getLocalizedOptionLabel("필요한 도움", language);
}
