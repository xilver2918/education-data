export const institutions = [
  {
    id: "nambu-education-office",
    name: "서울특별시남부교육지원청",
    type: "education_office",
    region: "서울 남부권역",
    address: "서울특별시 영등포구 문래로 121 일대",
    lat: 37.5197,
    lng: 126.8875,
    supports: ["입학절차", "예비학교 찾기", "한국어 수업", "관할안내", "보호자 안내"],
    schoolLevel: ["초등", "중등", "고등", "전체"],
    languages: ["한국어", "영어 안내 연계"],
    source:
      "서울특별시교육청·남부교육지원청 관할 공개자료를 반영한 프로토타입용 샘플 데이터",
    description:
      "구로구·영등포구·금천구 권역의 학교 입학 상담, 관할 학교 안내, 한국어교육 연계를 확인하는 첫 문의 경로입니다.",
  },
  {
    id: "guro-korean-class-school",
    name: "구로권 한국어학급 운영학교 샘플",
    type: "korean_class",
    region: "서울 구로구",
    address: "서울특별시 구로구 경인로 일대 샘플 위치",
    lat: 37.5003,
    lng: 126.8878,
    supports: ["한국어 수업", "입학절차", "학교생활", "또래관계"],
    schoolLevel: ["초등", "중등"],
    languages: ["한국어", "베트남어 안내 연계", "중국어 안내 연계"],
    source:
      "학교알리미 학교기본정보와 한국어학급 운영 현황을 바탕으로 재구성한 프로토타입용 샘플 데이터",
    description:
      "한국어가 익숙하지 않은 학생이 정규 학교생활에 진입할 수 있도록 한국어 수업과 학교생활 적응을 지원하는 샘플 기관입니다.",
  },
  {
    id: "guro-preliminary-school",
    name: "서울형 한국어 예비학교 구로권 샘플",
    type: "preliminary_school",
    region: "서울 구로구",
    address: "서울특별시 구로구 구로중앙로 일대 샘플 위치",
    lat: 37.4932,
    lng: 126.8849,
    supports: ["예비학교 찾기", "한국어 수업", "입학절차", "보호자 안내"],
    schoolLevel: ["초등", "중등"],
    languages: ["한국어", "베트남어 안내 연계", "중국어 안내 연계"],
    source:
      "2026 서울형 한국어 예비학교 운영 가이드라인과 서울시교육청 공개자료를 반영한 프로토타입용 샘플 데이터",
    description:
      "입국 초기 학생의 공교육 진입과 초기 한국어 적응을 돕는 예비학교 유형의 샘플 경로입니다.",
  },
  {
    id: "yeongdeungpo-korean-class-school",
    name: "영등포권 한국어학급 운영학교 샘플",
    type: "korean_class",
    region: "서울 영등포구",
    address: "서울특별시 영등포구 영중로 일대 샘플 위치",
    lat: 37.5239,
    lng: 126.9042,
    supports: ["한국어 수업", "학교생활", "보호자 안내", "또래관계"],
    schoolLevel: ["중등", "고등"],
    languages: ["한국어", "중국어 안내 연계", "영어 안내 연계"],
    source:
      "학교알리미 학교기본정보와 한국어학급 운영 현황을 바탕으로 재구성한 프로토타입용 샘플 데이터",
    description:
      "일반학교 재학 중인 학생의 한국어 보충학습과 학교생활 적응을 지원하는 샘플 기관입니다.",
  },
  {
    id: "geumcheon-korean-class-school",
    name: "금천권 한국어학급 운영학교 샘플",
    type: "korean_class",
    region: "서울 금천구",
    address: "서울특별시 금천구 시흥대로 일대 샘플 위치",
    lat: 37.4564,
    lng: 126.8959,
    supports: ["한국어 수업", "입학절차", "학교생활"],
    schoolLevel: ["초등", "중등"],
    languages: ["한국어", "러시아어 안내 연계", "중국어 안내 연계"],
    source:
      "학교알리미 학교기본정보와 한국어학급 운영 현황을 바탕으로 재구성한 프로토타입용 샘플 데이터",
    description:
      "금천구 거주 학생이 가까운 학교 기반 한국어교육 가능성을 확인하는 샘플 경로입니다.",
  },
  {
    id: "yeongdeungpo-policy-school",
    name: "영등포권 다문화교육 정책학교 샘플",
    type: "preliminary_school",
    region: "서울 영등포구",
    address: "서울특별시 영등포구 대림로 일대 샘플 위치",
    lat: 37.4929,
    lng: 126.8976,
    supports: ["한국어 수업", "보호자 안내", "학교생활", "또래관계"],
    schoolLevel: ["초등", "중등", "고등"],
    languages: ["한국어", "중국어 안내 연계", "베트남어 안내 연계"],
    source:
      "다문화교육 정책학교 운영 공개자료와 학교알리미 정보를 참고한 프로토타입용 샘플 데이터",
    description:
      "다문화 배경 학생의 학교 적응과 보호자 안내를 함께 고려하는 정책학교 유형의 샘플 기관입니다.",
  },
  {
    id: "guro-family-center",
    name: "구로구가족센터",
    type: "family_center",
    region: "서울 구로구",
    address: "서울특별시 구로구 가마산로 일대 샘플 위치",
    lat: 37.4958,
    lng: 126.8871,
    supports: ["통번역", "보호자 안내", "가족상담", "생활안내"],
    schoolLevel: ["초등", "중등", "고등", "전체"],
    languages: ["베트남어", "중국어", "영어", "한국어"],
    source:
      "가족센터·다문화가족지원센터 공개 현황을 반영한 프로토타입용 샘플 데이터",
    description:
      "보호자 통번역, 가족 생활 안내, 학교 행정 문의 동행 가능성을 확인하는 지역 가족지원 경로입니다.",
  },
  {
    id: "yeongdeungpo-family-center",
    name: "영등포구가족센터",
    type: "family_center",
    region: "서울 영등포구",
    address: "서울특별시 영등포구 영등포로 일대 샘플 위치",
    lat: 37.526,
    lng: 126.8961,
    supports: ["통번역", "보호자 안내", "가족상담", "생활안내"],
    schoolLevel: ["초등", "중등", "고등", "전체"],
    languages: ["중국어", "베트남어", "영어", "한국어"],
    source:
      "가족센터·다문화가족지원센터 공개 현황을 반영한 프로토타입용 샘플 데이터",
    description:
      "중국어·베트남어 등 다국어 생활 안내와 보호자 행정 문의 보조를 연결하는 샘플 기관입니다.",
  },
  {
    id: "geumcheon-family-center",
    name: "금천구가족센터",
    type: "family_center",
    region: "서울 금천구",
    address: "서울특별시 금천구 금하로 일대 샘플 위치",
    lat: 37.4517,
    lng: 126.9025,
    supports: ["통번역", "보호자 안내", "가족상담", "생활안내"],
    schoolLevel: ["초등", "중등", "고등", "전체"],
    languages: ["러시아어 안내 연계", "중국어", "베트남어", "한국어"],
    source:
      "가족센터·다문화가족지원센터 공개 현황을 반영한 프로토타입용 샘플 데이터",
    description:
      "입국 초기 보호자 안내와 다국어 생활정보 연결을 확인하는 금천권 샘플 경로입니다.",
  },
  {
    id: "guro-youth-counseling",
    name: "구로구청소년상담복지센터",
    type: "youth_counseling",
    region: "서울 구로구",
    address: "서울특별시 구로구 디지털로 일대 샘플 위치",
    lat: 37.4848,
    lng: 126.9002,
    supports: ["심리상담", "또래관계", "보호자 안내", "상담기관 안내"],
    schoolLevel: ["초등", "중등", "고등", "전체"],
    languages: ["한국어", "통역 연계"],
    source:
      "청소년상담복지센터 공개 현황을 반영한 프로토타입용 샘플 데이터",
    description:
      "학교 적응, 또래관계, 정서 지원이 필요할 때 상담기관 안내를 받을 수 있는 지역 청소년 지원 경로입니다.",
  },
  {
    id: "geumcheon-youth-counseling",
    name: "금천구청소년상담복지센터",
    type: "youth_counseling",
    region: "서울 금천구",
    address: "서울특별시 금천구 시흥대로73길 일대 샘플 위치",
    lat: 37.4567,
    lng: 126.9019,
    supports: ["심리상담", "상담기관 안내", "또래관계", "보호자 안내"],
    schoolLevel: ["초등", "중등", "고등", "전체"],
    languages: ["한국어", "통역 연계"],
    source:
      "청소년상담복지센터 공개 현황을 반영한 프로토타입용 샘플 데이터",
    description:
      "입국 초기 초등학생의 상담기관 안내와 보호자 문의 연결을 돕는 금천권 샘플 기관입니다.",
  },
  {
    id: "nambu-wee-center",
    name: "남부 Wee센터 샘플",
    type: "wee_center",
    region: "서울 남부권역",
    address: "서울특별시 영등포구 문래권역 샘플 위치",
    lat: 37.5188,
    lng: 126.8898,
    supports: ["심리상담", "학교생활", "또래관계", "보호자 안내"],
    schoolLevel: ["초등", "중등", "고등", "전체"],
    languages: ["한국어", "통역 연계"],
    source:
      "Wee센터 공개 현황과 서울시교육청 학생상담 지원 자료를 참고한 프로토타입용 샘플 데이터",
    description:
      "학교생활 적응과 정서 지원이 필요할 때 교육청 상담 지원 체계와 연결하는 샘플 경로입니다.",
  },
  {
    id: "guro-career-center",
    name: "구로진로직업체험지원센터 샘플",
    type: "career_center",
    region: "서울 구로구",
    address: "서울특별시 구로구 구로중앙로 일대 샘플 위치",
    lat: 37.4971,
    lng: 126.8896,
    supports: ["진로·진학", "보호자 안내", "학교생활"],
    schoolLevel: ["중등", "고등"],
    languages: ["한국어", "영어 안내 연계"],
    source:
      "진로직업체험지원센터 공개 현황과 교육청 진로교육 자료를 반영한 프로토타입용 샘플 데이터",
    description:
      "중·고등학생의 진로탐색, 고입·대입 방향 상담, 학교 연계 진로활동을 확인하는 샘플 기관입니다.",
  },
  {
    id: "yeongdeungpo-career-center",
    name: "영등포진로직업체험지원센터 샘플",
    type: "career_center",
    region: "서울 영등포구",
    address: "서울특별시 영등포구 당산로 일대 샘플 위치",
    lat: 37.5268,
    lng: 126.902,
    supports: ["진로·진학", "보호자 안내", "학교생활"],
    schoolLevel: ["중등", "고등"],
    languages: ["한국어", "중국어 안내 연계", "영어 안내 연계"],
    source:
      "진로직업체험지원센터 공개 현황과 교육청 진로교육 자료를 반영한 프로토타입용 샘플 데이터",
    description:
      "일반학교 재학 중인 고등학생의 진로·진학 상담과 보호자 안내를 연결하는 영등포권 샘플 기관입니다.",
  },
  {
    id: "geumcheon-career-center",
    name: "금천진로직업체험지원센터 샘플",
    type: "career_center",
    region: "서울 금천구",
    address: "서울특별시 금천구 벚꽃로 일대 샘플 위치",
    lat: 37.4694,
    lng: 126.8955,
    supports: ["진로·진학", "보호자 안내", "학교생활"],
    schoolLevel: ["중등", "고등"],
    languages: ["한국어", "러시아어 안내 연계", "영어 안내 연계"],
    source:
      "진로직업체험지원센터 공개 현황과 교육청 진로교육 자료를 반영한 프로토타입용 샘플 데이터",
    description:
      "금천권 중·고등학생의 진로탐색과 학교 연계 활동을 안내하는 샘플 기관입니다.",
  },
];

export const institutionTypeLabels = {
  education_office: "교육지원청",
  korean_class: "한국어학급",
  preliminary_school: "다문화 예비학교·정책학교",
  family_center: "가족센터",
  youth_counseling: "청소년상담복지센터",
  wee_center: "Wee센터",
  career_center: "진로상담기관",
};
