import { axiosInstance } from "@/shared/api/axiosInstance";
import { INFO_SHARE_API_URLS } from "@/shared/constants/apiUrlConstants";

// 받은 정보 조회 API (API 명세서 F-30 공유 관리)
// - 공통 응답 전체 { status, code, message, data }를 반환
// - 에러는 잡지 않고 그대로 던짐 (처리는 useQuery 쪽에서)

// 이 사람이 나에게 공유 중인 정보 (GET /api/sharings/received?userId={userId})
// - userId: 정보 주인(이 사람) ID
// → data: { items: [{ requestId, helpType, startsAt, accessUntil, sharedItems }] }
export const getReceivedSharingsApi = async (userId) => {
  const response = await axiosInstance.get(INFO_SHARE_API_URLS.receivedSharings, {
    params: { userId },
  });
  return response.data;
};
