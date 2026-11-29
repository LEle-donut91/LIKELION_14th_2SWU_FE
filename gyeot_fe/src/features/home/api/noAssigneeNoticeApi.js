import { axiosInstance } from "@/shared/api/axiosInstance";
import { REQUEST_API_URLS } from "@/shared/constants/apiUrlConstants";

// 담당자 없음 안내 API (API 명세서 F-14: 담당자 없음 안내 목록, 담당자 없음 안내 닫기)
// - URL은 C 영역(REQUEST_API_URLS). 홈 진입 시 부르므로 파일은 home에 둔다 (API_CONVENTIONS 9-5)
// - 모든 함수는 공통 응답 전체 { status, code, message, data }를 반환
// - 에러는 잡지 않고 그대로 던짐 (처리는 useQuery / useMutation 쪽에서)

// 1. 담당자 없음 안내 목록 (GET /api/care-requests/no-assignee-notices)
// → data: { items: [{ requestId, requestType, helpType, startsAt, place, target: { userId, name }, reason }] }
//   급한 요청 먼저(지정 시각 빠른 순), 그다음 일반 요청(시작 시각 빠른 순). 없으면 빈 배열
export const getNoAssigneeNoticesApi = async () => {
  const response = await axiosInstance.get(REQUEST_API_URLS.noAssigneeNotices);
  return response.data;
};

// 2. 담당자 없음 안내 닫기 (POST /api/care-requests/{requestId}/no-assignee-notice/dismiss)
// - reason: 모달에 표시한 사유 (안내 목록의 reason을 그대로 보냄)
// → data: null (그사이 담당자 없음이 아니게 됐어도 서버는 기록 없이 200)
export const postNoAssigneeNoticeDismissApi = async ({ requestId, reason }) => {
  const response = await axiosInstance.post(
    REQUEST_API_URLS.noAssigneeNoticeDismiss(requestId),
    { reason },
  );
  return response.data;
};
