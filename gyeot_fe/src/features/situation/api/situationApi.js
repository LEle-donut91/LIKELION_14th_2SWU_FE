import { axiosInstance } from "@/shared/api/axiosInstance";
import { SITUATION_API_URLS } from "@/shared/constants/apiUrlConstants";

// 상황 API (API 명세서 F-04 상황, F-22 지난 상황)
// - 모든 함수는 공통 응답 전체 { status, code, message, data }를 반환
// - 에러는 잡지 않고 그대로 던짐 (처리는 useQuery / useMutation 쪽에서)

// 1. 진행 중 상황 목록 조회 (GET /api/situations?page&size)
// → data: { items: [{ situationId, name, situationType, startAt, endAt, status,
//                     participantCount, isOwner, role, requestCounts, nextSchedule, remainingScheduleCount }],
//           page, size, hasNext }
export const getInProgressSituationsApi = async ({
  page = 0,
  size = 20,
} = {}) => {
  const response = await axiosInstance.get(SITUATION_API_URLS.inProgressList, {
    params: { page, size },
  });
  return response.data;
};

// 2. 지난 상황 목록 조회 (GET /api/situations/history?page&size&filter&personId)
// - filter: ALL / HELPED / RECEIVED (기본 ALL), personId: 사람별 보기 (선택)
// → data: { items: [{ situationId, name, situationType, startAt, endAt, endedAt,
//                     isOwner, ownerName, participantCount }], page, size, hasNext }
export const getPastSituationsApi = async ({
  page = 0,
  size = 20,
  filter,
  personId,
} = {}) => {
  const response = await axiosInstance.get(SITUATION_API_URLS.pastList, {
    params: { page, size, filter, personId },
  });
  return response.data;
};

// 3. 상황 생성 (POST /api/situations)
// - body: { situationType, customSituationType, name, participantIds, startAt, endAt }
// → data: { situationId, creatorId, status }
export const createSituationApi = async (body) => {
  const response = await axiosInstance.post(SITUATION_API_URLS.create, body);
  return response.data;
};

// 4. 상황 상세 조회 (GET /api/situations/{situationId})
// → data: { situationId, creatorId, isOwner, viewerId, name, situationType, customSituationType,
//           startAt, endAt, status, endedAt, activeRequestCount,
//           requests: [{ requestId, requestType, helpType, startsAt, endsAt,
//                        requesterId, targetUserId, displayStatus, targetUserName }] }
export const getSituationDetailApi = async (situationId) => {
  const response = await axiosInstance.get(
    SITUATION_API_URLS.detail(situationId),
  );
  return response.data;
};

// 5. 참여자 목록 조회 (GET /api/situations/{situationId}/participants)
// → data: { items: [{ participantId, userId, role, status, joinedAt, leftAt,
//                     displayName, relationshipLabel }] }
export const getSituationParticipantsApi = async (situationId) => {
  const response = await axiosInstance.get(
    SITUATION_API_URLS.participants(situationId),
  );
  return response.data;
};

// 6. 참여자 추가 (POST /api/situations/{situationId}/participants)
// - body: { userId } — 한 번에 한 명 (여러 명은 호출하는 쪽에서 반복)
// → data: { participantId, situationId, userId, role, status, joinedAt }
// - 이미 참여 중: 409 SITUATION_PARTICIPANT_ALREADY_EXISTS
export const addSituationParticipantApi = async (situationId, { userId }) => {
  const response = await axiosInstance.post(
    SITUATION_API_URLS.participants(situationId),
    { userId },
  );
  return response.data;
};

// 7. 참여자 제외 (DELETE /api/situations/{situationId}/participants/{participantId})
// - 정보 주인만 가능, 정보 주인(OWNER)은 제외 불가
export const removeSituationParticipantApi = async (
  situationId,
  participantId,
) => {
  const response = await axiosInstance.delete(
    SITUATION_API_URLS.participant(situationId, participantId),
  );
  return response.data;
};

// 8. 상황 직접 종료 (POST /api/situations/{situationId}/end)
// - 정보 주인만 가능
// → data: { situationId, status, endedAt }
// - 이미 종료된 상황: 409 SITUATION_ALREADY_ENDED
export const endSituationApi = async (situationId) => {
  const response = await axiosInstance.post(
    SITUATION_API_URLS.end(situationId),
  );
  return response.data;
};

// 9. 상황 나가기 (POST /api/situations/{situationId}/leave)
// - 일반 참여자 본인만 가능 (정보 주인은 불가)
export const leaveSituationApi = async (situationId) => {
  const response = await axiosInstance.post(
    SITUATION_API_URLS.leave(situationId),
  );
  return response.data;
};

// 10. 지난 상황 상세 조회 (GET /api/situations/{situationId}/history)
// → data: { situation: { situationId, name, status, startAt, endAt, endedAt, isOwner, participantCount },
//           requests: [{ requestId, helpType, status, startsAt, assigneeId, assigneeName,
//                        assigneeWithdrawn, hasThankYouMessage }] }
// - 참여자에게는 본인이 담당했던 요청만 내려옴
export const getPastSituationDetailApi = async (situationId) => {
  const response = await axiosInstance.get(
    SITUATION_API_URLS.pastDetail(situationId),
  );
  return response.data;
};

// 11. 지난 상황 사람 목록 조회 (GET /api/situations/history/people?filter)
// - H-04 사람 별 보기 시트의 선택지. 지난 요청 이력에 등장한 상대 기준 (관계가 끝난 사람도 포함)
// - filter: 지난 상황 목록과 같은 탭 값 (ALL / HELPED / RECEIVED)
// → data: { items: [{ userId, name }] }
export const getPastSituationPeopleApi = async ({ filter } = {}) => {
    // 지난 상황 목록 주소(/api/situations/history) 아래 /people
  const response = await axiosInstance.get(
    `${SITUATION_API_URLS.pastList}/people`,
    {
      params: { filter },
    },
  );
  return response.data;
};
