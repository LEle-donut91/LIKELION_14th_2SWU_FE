import { axiosInstance } from "@/shared/api/axiosInstance";
import { SITUATION_API_URLS } from "@/shared/constants/apiUrlConstants";

// 홈 API (API 명세서 F-34: 홈 통합 조회)
// - 공통 응답 전체 { status, code, message, data }를 반환
// - 에러는 잡지 않고 그대로 던짐 (처리는 useQuery 쪽에서)

// 1. 홈 통합 조회 (GET /api/home)
// → data: { counts, situationCards, isNewUser, responseNeededItems, sentOpenItems, upcomingSchedules }
export const getHomeApi = async () => {
  const response = await axiosInstance.get(SITUATION_API_URLS.home);
  return response.data;
};
