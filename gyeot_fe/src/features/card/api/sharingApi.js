import { axiosInstance } from "@/shared/api/axiosInstance";
import { INFO_SHARE_API_URLS } from "@/shared/constants/apiUrlConstants";

// 공유 관리 API (API 명세서 F-30: 공유 중 목록 조회, 공유 직접 철회, 공유 다시 허용)
// - 모든 함수는 공통 응답 전체 { status, code, message, data }를 반환
// - 에러는 잡지 않고 그대로 던짐 (처리는 useQuery / useMutation 쪽에서)

// 1. 공유 중 목록 조회 (GET /api/sharings?userId={userId})
// - userId: 받는 사람 ID (R-02-01처럼 한 사람 기준으로 볼 때만 전달)
// → data: { items: [{ assignmentId, requestId, receiver, helpType, startsAt, accessUntil, status, canReallow, sharedItems }] }
export const getSharingsApi = async ({ userId } = {}) => {
  const response = await axiosInstance.get(INFO_SHARE_API_URLS.sharings, {
    params: { userId },
  });
  return response.data;
};

// 2. 공유 직접 철회 (POST /api/sharings/{assignmentId}/revoke)
// → data: { assignmentId, status: "REVOKED", canReallow }
export const postSharingRevokeApi = async ({ assignmentId }) => {
  const response = await axiosInstance.post(INFO_SHARE_API_URLS.revoke(assignmentId));
  return response.data;
};

// 3. 공유 다시 허용 (POST /api/sharings/{assignmentId}/reallow)
// → data: { assignmentId, status: "SHARING", sharedItems }
export const postSharingReallowApi = async ({ assignmentId }) => {
  const response = await axiosInstance.post(INFO_SHARE_API_URLS.reallow(assignmentId));
  return response.data;
};
