import { policySchools2025 } from "./policySchools2025.js";
import { supportRouteInstitutions } from "./supportRouteInstitutions.js";

export const institutionTypeLabels = {
  education_office: "교육지원청",
  korean_class: "한국어학급",
  preliminary_school: "다문화 예비학교·정책학교",
  family_center: "가족센터",
  youth_counseling: "청소년상담복지센터",
  wee_center: "Wee센터",
  career_center: "진로상담기관",
  korean_support_school: "한국어교육 지원 가능 학교",
  special_class: "특별학급 운영 학교",
  policy_school: "다문화교육 정책학교",
  research_school: "다문화교육 연구학교",
  kindergarten_policy: "유아 다문화교육 정책학교",
};

export const educationOfficePhoneByJurisdiction = {
  서울동부교육지원청: "02-2210-1342",
  서울남부교육지원청: "02-2165-2122",
  서울중부교육지원청: "02-708-6586",
  서울강서양천교육지원청: "02-2600-0996",
  서울강남서초교육지원청: "02-3015-3422",
  서울동작관악교육지원청: "02-810-8422",
  서울성동광진교육지원청: "02-2286-3694",
  서울서부교육지원청: "02-390-5632",
};

export const recommendationInstitutions = [
  ...policySchools2025,
  ...supportRouteInstitutions,
].map((institution) => {
  const educationOfficePhone = educationOfficePhoneByJurisdiction[institution.jurisdiction] ?? "";
  return {
    ...institution,
    educationOfficePhone,
    educationOfficePhoneSource: educationOfficePhone ? "학구도안내서비스" : "",
  };
});
