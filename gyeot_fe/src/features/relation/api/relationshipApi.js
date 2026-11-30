import { axiosInstance } from "@/shared/api/axiosInstance";
import { AUTH_API_URLS } from "@/shared/constants/apiUrlConstants";

// 관계 조회·해제 API (API 명세서 F-28 관계 해제)
// - 모든 함수는 공통 응답 전체 { status, code, message, data }를 반환
// - 에러는 잡지 않고 그대로 던짐 (처리는 useQuery / useMutation 쪽에서)

// 1. 활성 관계 목록 조회 (GET /api/relationships)
// → data: { items: [{ relationshipId, userId, name, relationshipType, personalLabel, guardianPriority }] }
export const getRelationshipsApi = async () => {
  const response = await axiosInstance.get(AUTH_API_URLS.relationships);
  return response.data;
};

// 2. 관계 해제 (DELETE /api/relationships/{relationshipId})
// - MY_PERSON: 내가 등록한 방향만 종료 / GUARDIAN: 양방향 모두 종료
// → data: { relationshipId, relationshipType, endedAt }
export const deleteRelationshipApi = async (relationshipId) => {
  const response = await axiosInstance.delete(AUTH_API_URLS.relationship(relationshipId));
  return response.data;
};