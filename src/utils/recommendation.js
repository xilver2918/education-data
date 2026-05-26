const jurisdictionByDistrict = {
  구로구: "서울남부교육지원청",
  금천구: "서울남부교육지원청",
  영등포구: "서울남부교육지원청",
  동대문구: "서울동부교육지원청",
  중랑구: "서울동부교육지원청",
  동작구: "서울동작관악교육지원청",
  관악구: "서울동작관악교육지원청",
  성동구: "서울성동광진교육지원청",
  광진구: "서울성동광진교육지원청",
  강서구: "서울강서양천교육지원청",
  양천구: "서울강서양천교육지원청",
  서대문구: "서울서부교육지원청",
  마포구: "서울서부교육지원청",
  은평구: "서울서부교육지원청",
  종로구: "서울중부교육지원청",
  중구: "서울중부교육지원청",
  용산구: "서울중부교육지원청",
  강남구: "서울강남서초교육지원청",
  서초구: "서울강남서초교육지원청",
  송파구: "서울강동송파교육지원청",
  강동구: "서울강동송파교육지원청",
  성북구: "서울성북강북교육지원청",
  강북구: "서울성북강북교육지원청",
  도봉구: "서울북부교육지원청",
  노원구: "서울북부교육지원청",
  "서울 남부권역": "서울남부교육지원청",
};

const supportToNeed = {
  "한국어 수업": "korean",
  "예비학교 찾기": "korean",
  한국어교육: "korean",
  "한국어교실": "korean",
  입학절차: "admission",
  관할안내: "admission",
  특별학급: "counseling",
  학교적응: "counseling",
  학교생활: "counseling",
  학교생활지원: "counseling",
  다문화교육: "counseling",
  "다문화교육 연구": "counseling",
  통번역: "translation",
  "보호자 안내": "translation",
  보호자안내: "translation",
  가족지원: "translation",
  가족상담: "translation",
  생활안내: "translation",
  생활정착: "translation",
  심리상담: "counseling",
  상담: "counseling",
  "상담기관 안내": "counseling",
  또래관계: "counseling",
  "진로·진학": "career",
  진로상담: "career",
  "유아 다문화지원": "translation",
};

const needLabels = {
  korean: "한국어 지원 필요도",
  admission: "입학절차 지원 필요도",
  translation: "보호자 통번역 지원 필요도",
  counseling: "상담·관계 지원 필요도",
  accessibility: "접근성 필요도",
  career: "진로·진학 지원 필요도",
};

const typePrimaryNeed = {
  education_office: "admission",
  korean_class: "korean",
  preliminary_school: "korean",
  korean_support_school: "korean",
  special_class: "counseling",
  policy_school: "counseling",
  research_school: "counseling",
  kindergarten_policy: "translation",
  family_center: "translation",
  youth_counseling: "counseling",
  wee_center: "counseling",
  career_center: "career",
};

export function normalizeRegionName(region) {
  const raw = `${region ?? ""}`.trim();
  if (raw.includes("서울 남부권역")) return "서울 남부권역";
  const match = raw.match(/([가-힣]+구)/);
  return match?.[1] ?? raw;
}

export function getJurisdictionForRegion(region) {
  const normalized = normalizeRegionName(region);
  return jurisdictionByDistrict[normalized] ?? "확인 필요";
}

export function normalizeSchoolLevel(user) {
  const explicitLevel = `${user.schoolLevel ?? ""}`;
  const age = Number.parseInt(user.age, 10);
  if (explicitLevel.includes("유")) return "유아";
  if (explicitLevel.includes("초")) return "초등";
  if (explicitLevel.includes("중")) return "중등";
  if (explicitLevel.includes("고")) return "고등";
  if (age && age <= 12) return "초등";
  if (age && age >= 16) return "고등";
  if (age && age >= 13 && age <= 15) return "중등";
  return "전체";
}

export function calculateNeeds(user) {
  const needs = user.needs ?? [];
  const koreanLevel = user.koreanLevel ?? "";
  const enrollment = user.enrollmentStatus ?? "";
  const entryPeriod = user.entryPeriod ?? "";
  const guardianKorean = user.guardianKorean ?? "";
  const age = Number.parseInt(user.age, 10);

  let korean = 45;
  if (koreanLevel.includes("전혀")) korean = 96;
  else if (koreanLevel.includes("초급")) korean = 84;
  else if (koreanLevel.includes("일상")) korean = 42;
  else if (koreanLevel.includes("가능")) korean = 30;
  if (needs.includes("한국어 수업") || needs.includes("예비학교 찾기")) korean += 8;

  let admission = enrollment.includes("미입학") ? 96 : 35;
  if (needs.includes("입학절차") || needs.includes("예비학교 찾기")) admission += 10;
  if (entryPeriod.includes("1개월") || entryPeriod.includes("3개월")) admission += 6;

  let translation = 35;
  if (guardianKorean.includes("어려움") || guardianKorean.includes("불가")) translation = 86;
  if (needs.includes("통번역") || needs.includes("보호자 안내")) translation += 10;

  let counseling = 32;
  if (
    needs.includes("심리상담") ||
    needs.includes("상담기관 안내") ||
    needs.includes("또래관계")
  ) {
    counseling = 82;
  } else if (enrollment.includes("재학")) {
    counseling = 46;
  }

  let career = 24;
  if (needs.includes("진로·진학") || needs.includes("진로상담")) career = 88;
  if (age >= 16 && enrollment.includes("재학")) career += 6;

  let accessibility = 50;
  if (age && age <= 12) accessibility += 18;
  if (enrollment.includes("미입학")) accessibility += 8;

  return {
    korean: clamp(korean),
    admission: clamp(admission),
    translation: clamp(translation),
    counseling: clamp(counseling),
    accessibility: clamp(accessibility),
    career: clamp(career),
  };
}

export function calculateAccessScore(user, institution) {
  const userRegion = normalizeRegionName(user.region);
  const institutionRegion = normalizeRegionName(institution.region);
  const userJurisdiction = getJurisdictionForRegion(userRegion);
  const institutionJurisdiction = institution.jurisdiction || getJurisdictionForRegion(institutionRegion);

  if (!userRegion || !institutionRegion || !userJurisdiction || !institutionJurisdiction) return 0;
  if (institutionRegion === "서울 남부권역" && userJurisdiction === institutionJurisdiction) return 15;
  if (userRegion === institutionRegion) return 20;
  if (userJurisdiction === institutionJurisdiction) return 15;
  if (institutionJurisdiction !== "확인 필요") return 5;
  return 0;
}

export function getAccessMemo(user, institution) {
  const userRegion = normalizeRegionName(user.region);
  const institutionRegion = normalizeRegionName(institution.region);
  const userJurisdiction = getJurisdictionForRegion(userRegion);
  const institutionJurisdiction = institution.jurisdiction || getJurisdictionForRegion(institutionRegion);

  if (!userRegion || !institutionRegion || institutionJurisdiction === "확인 필요") {
    return "접근성 정보 확인 필요";
  }
  if (userRegion === institutionRegion) return "거주 자치구 내 지원기관";
  if (userJurisdiction === institutionJurisdiction) return "같은 교육지원청 관할 내 지원기관";
  return "서울 내 타 권역 지원기관";
}

export function calculateInstitutionScore(user, institution) {
  const needs = calculateNeeds(user);
  const primaryNeed = typePrimaryNeed[institution.type];
  const supportNeeds = (institution.supports ?? [])
    .map((support) => supportToNeed[support])
    .filter(Boolean);

  const needMatch =
    supportNeeds.length > 0
      ? supportNeeds.reduce((sum, key) => sum + (needs[key] ?? 45), 0) / supportNeeds.length
      : needs[primaryNeed] ?? 45;

  const userNeeds = user.needs ?? [];
  const overlap = userNeeds.filter((need) => matchesNeed(need, institution)).length;
  const functionMatch = clamp(42 + overlap * 18 + (primaryNeed ? needs[primaryNeed] * 0.16 : 0));

  const userSchoolLevel = normalizeSchoolLevel(user);
  const schoolLevels = institution.schoolLevel ?? [];
  const schoolFit = getSchoolFitScore(userSchoolLevel, schoolLevels);

  const language = user.language ?? "";
  const linkageScore =
    (institution.languages ?? []).some((item) => language && item.includes(language)) ||
    (institution.supports ?? []).some((support) => ["통번역", "보호자 안내", "보호자안내"].includes(support)) ||
    (institution.languages ?? []).some((item) => item.includes("통역"))
      ? 95
      : 62;

  const accessScore = calculateAccessScore(user, institution);
  const admissionOfficeBoost =
    institution.type === "education_office" && needs.admission >= 70 ? 10 : 0;
  const koreanSchoolBoost =
    institution.type === "korean_support_school" && needs.korean >= 70 ? 18 : 0;
  const specialClassBoost =
    institution.type === "special_class" && needs.korean >= 70 ? 22 : 0;
  const lowCareerNeedPenalty =
    institution.type === "career_center" && needs.career < 55 ? 14 : 0;
  const kindergartenMismatchPenalty =
    institution.type === "kindergarten_policy" && userSchoolLevel !== "유아" ? 42 : 0;
  const evidenceBoost = (institution.source ? 2 : 0) + (institution.note ? 2 : 0);

  const score =
    needMatch * 0.32 +
    functionMatch * 0.28 +
    schoolFit * 0.2 +
    linkageScore * 0.08 +
    accessScore +
    admissionOfficeBoost +
    koreanSchoolBoost +
    specialClassBoost +
    evidenceBoost -
    lowCareerNeedPenalty -
    kindergartenMismatchPenalty;

  return Math.round(clamp(score));
}

export function generateReasons(user, institution) {
  const needs = calculateNeeds(user);
  const reasons = [];

  if (
    (hasSupport(institution, "한국어교육") ||
      hasSupport(institution, "한국어 수업") ||
      institution.type === "korean_support_school") &&
    needs.korean >= 70
  ) {
    reasons.push("한국어 수준이 낮게 입력되어 한국어교육 지원 필요도가 높습니다.");
  }
  if ((hasSupport(institution, "입학절차") || institution.type === "education_office") && needs.admission >= 70) {
    reasons.push("현재 학교 미입학 또는 입국 초기 상태이므로 입학절차 상담 경로가 필요합니다.");
  }
  if (
    institution.type === "korean_support_school" ||
    institution.type === "special_class" ||
    hasSupport(institution, "한국어교육") ||
    hasSupport(institution, "특별학급")
  ) {
    reasons.push("해당 기관은 공공자료상 한국어교실 또는 특별학급 운영이 확인됩니다.");
  }
  if (hasSupport(institution, "통번역") || hasSupport(institution, "보호자 안내") || hasSupport(institution, "보호자안내")) {
    reasons.push("보호자 안내와 통번역 지원 연계에 활용할 수 있는 경로입니다.");
  }
  if (hasSupport(institution, "심리상담") || hasSupport(institution, "상담기관 안내")) {
    reasons.push("상담기관 안내 필요가 입력되어 정서·관계 지원 경로와의 연계성이 있습니다.");
  }
  if (hasSupport(institution, "진로·진학")) {
    reasons.push("진로·진학 상담 요청이 있어 학생의 학교급에 맞는 진로 지원 경로로 추천됩니다.");
  }
  if ((institution.schoolLevel ?? []).includes("전체") || (institution.schoolLevel ?? []).includes(normalizeSchoolLevel(user))) {
    reasons.push(`입력된 나이와 학교급 기준으로 ${normalizeSchoolLevel(user)} 단계에 활용 가능한 기관입니다.`);
  }

  const accessMemo = getAccessMemo(user, institution);
  if (accessMemo === "거주 자치구 내 지원기관") {
    reasons.push("사용자의 거주지역과 같은 자치구 내 지원기관입니다.");
  } else if (accessMemo === "같은 교육지원청 관할 내 지원기관") {
    reasons.push("사용자의 거주지역과 같은 교육지원청 관할 내 지원기관입니다.");
  } else {
    reasons.push(accessMemo);
  }
  reasons.push("실제 이용 가능 여부는 관할 교육지원청 또는 기관 확인이 필요합니다.");

  return [...new Set(reasons)].slice(0, 5);
}

export function getNeedRows(user) {
  const needs = calculateNeeds(user);
  return Object.entries(needs).map(([key, value]) => ({
    key,
    label: needLabels[key],
    value,
  }));
}

export function checkDataQuality(institutions) {
  const idCounts = new Map();
  institutions.forEach((institution) => {
    idCounts.set(institution.id, (idCounts.get(institution.id) ?? 0) + 1);
  });
  const familyCenters = institutions.filter((item) => item.type === "family_center");

  const checks = {
    total: institutions.length,
    duplicateIds: Array.from(idCounts)
      .filter(([, count]) => count > 1)
      .map(([id]) => id),
    emptyName: institutions.filter((item) => !item.name).length,
    emptyRegion: institutions.filter((item) => !item.region).length,
    emptyJurisdiction: institutions.filter((item) => !item.jurisdiction).length,
    emptyPhone: institutions.filter((item) => !item.phone).length,
    emptySource: institutions.filter((item) => !item.source).length,
    emptySourceUrl: institutions.filter((item) => !item.sourceUrl).length,
    emptyPhoneSource: institutions.filter((item) => !item.phoneSource).length,
    familyCenterEmptyPhone: familyCenters.filter((item) => !item.phone).length,
    familyCenterEmptyPhoneSource: familyCenters.filter((item) => !item.phoneSource).length,
    emptyEducationOfficePhone: institutions.filter((item) => item.jurisdiction && !item.educationOfficePhone).length,
    invalidEducationOfficePhoneSource: institutions.filter(
      (item) => item.educationOfficePhone && item.educationOfficePhoneSource !== "학구도안내서비스",
    ).length,
    invalidSchoolLevel: institutions.filter((item) => !Array.isArray(item.schoolLevel)).length,
    invalidSupports: institutions.filter((item) => !Array.isArray(item.supports)).length,
  };

  return {
    ...checks,
    typeCounts: countValues(institutions.map((item) => item.type || "확인 필요")),
    regionCounts: countValues(institutions.map((item) => item.region || "확인 필요")),
    phoneComplete: checks.total - checks.emptyPhone,
    sourceComplete: checks.total - checks.emptySource,
    sourceUrlComplete: checks.total - checks.emptySourceUrl,
    phoneSourceComplete: checks.total - checks.emptyPhoneSource,
    familyCenterPhoneComplete: familyCenters.length - checks.familyCenterEmptyPhone,
    familyCenterPhoneSourceComplete: familyCenters.length - checks.familyCenterEmptyPhoneSource,
    educationOfficePhoneComplete: checks.total - checks.emptyEducationOfficePhone,
    regionComplete: checks.total - checks.emptyRegion,
    jurisdictionComplete: checks.total - checks.emptyJurisdiction,
    supportsComplete: checks.total - checks.invalidSupports,
  };
}

function countValues(values) {
  const counts = new Map();
  values.forEach((value) => {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  });
  return Array.from(counts, ([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
}

function matchesNeed(need, institution) {
  const supports = institution.supports ?? [];
  const type = institution.type;
  if (need === "한국어 수업") {
    return supports.includes("한국어교육") || supports.includes("한국어 수업") || type === "korean_support_school";
  }
  if (need === "한국어교육") {
    return supports.includes("한국어교육") || supports.includes("한국어 수업") || type === "korean_support_school";
  }
  if (need === "예비학교 찾기") {
    return supports.includes("예비학교 찾기") || type === "education_office";
  }
  if (need === "입학절차") {
    return supports.includes("입학절차") || type === "education_office";
  }
  if (need === "통번역") {
    return supports.includes("통번역") || supports.includes("보호자 안내") || supports.includes("보호자안내") || type === "family_center";
  }
  if (need === "보호자 안내") {
    return supports.includes("보호자 안내") || supports.includes("보호자안내") || type === "family_center";
  }
  if (need === "가족지원") {
    return supports.includes("가족지원") || type === "family_center";
  }
  if (need === "심리상담" || need === "상담기관 안내" || need === "상담") {
    return supports.includes("심리상담") || supports.includes("상담기관 안내");
  }
  if (need === "진로·진학" || need === "진로상담") {
    return supports.includes("진로·진학");
  }
  return supports.some((support) => support.includes(need) || need.includes(support));
}

function getSchoolFitScore(userSchoolLevel, schoolLevels) {
  if (schoolLevels.includes("전체") || schoolLevels.includes(userSchoolLevel)) return 100;
  if (userSchoolLevel === "유아") return schoolLevels.includes("초등") ? 42 : 25;
  if (schoolLevels.includes("유아")) return 8;
  if (userSchoolLevel === "초등" && schoolLevels.includes("중등")) return 45;
  if (userSchoolLevel === "중등" && schoolLevels.includes("초등")) return 42;
  if (userSchoolLevel === "중등" && schoolLevels.includes("고등")) return 12;
  if (userSchoolLevel === "고등" && schoolLevels.includes("중등")) return 52;
  return 35;
}

function hasSupport(institution, support) {
  return (institution.supports ?? []).includes(support);
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}
