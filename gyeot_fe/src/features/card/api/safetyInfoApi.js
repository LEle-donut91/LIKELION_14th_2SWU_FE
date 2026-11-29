import { axiosInstance } from "@/shared/api/axiosInstance";
import { INFO_SHARE_API_URLS } from "@/shared/constants/apiUrlConstants";

// 안심카드 항목 API (API 명세서 F-02: 메인 조회, 분류별 항목 조회, 항목 작성, 항목 수정, 항목 삭제)
// - 모든 함수는 공통 응답 전체 { status, code, message, data }를 반환
// - 에러는 잡지 않고 그대로 던짐 (처리는 useQuery / useMutation 쪽에서)

// 1. 안심카드 메인 조회 (GET /api/safety-information/summary)
// → data: { categories: [{ category, categoryName, lastUpdatedAt }], sharingCount }
export const getSafetyInfoSummaryApi = async () => {
  const response = await axiosInstance.get(INFO_SHARE_API_URLS.summary);
  return response.data;
};

// 2. 분류별 항목 조회 (GET /api/safety-information?category={category})
// - category: BASIC / HEALTH / LIFE / ADVANCE_MESSAGE
// → data: { category, categoryName, types: [{ informationType, typeName, sensitive, multiple, titleRequired, items }] }
export const getSafetyInfoItemsApi = async ({ category }) => {
  const response = await axiosInstance.get(INFO_SHARE_API_URLS.items, {
    params: { category },
  });
  return response.data;
};

// 3. 항목 작성 (POST /api/safety-information) - 201 Created
// - title: titleRequired가 아닌 유형(생년월일·혈액형·주소·출입 방법)은 null
// → data: { informationId, informationType, typeName, title, informationValue, sensitive, updatedAt }
export const postSafetyInfoApi = async ({ informationType, title, informationValue }) => {
  const response = await axiosInstance.post(INFO_SHARE_API_URLS.items, {
    informationType,
    title,
    informationValue,
  });
  return response.data;
};

// 4. 항목 수정 (PATCH /api/safety-information/{informationId})
// - informationId: useParams 값이면 호출 전에 Number()로 변환
// - 항목 유형은 바꿀 수 없음 (body에 informationType을 보내지 않음)
// → data: { informationId, informationType, typeName, title, informationValue, sensitive, updatedAt }
export const patchSafetyInfoApi = async ({ informationId, title, informationValue }) => {
  const response = await axiosInstance.patch(INFO_SHARE_API_URLS.item(informationId), {
    title,
    informationValue,
  });
  return response.data;
};

// 5. 항목 삭제 (DELETE /api/safety-information/{informationId})
// - informationId: useParams 값이면 호출 전에 Number()로 변환
// → data: { informationId }
export const deleteSafetyInfoApi = async ({ informationId }) => {
  const response = await axiosInstance.delete(INFO_SHARE_API_URLS.item(informationId));
  return response.data;
};
