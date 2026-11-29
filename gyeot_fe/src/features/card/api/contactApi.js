import { axiosInstance } from "@/shared/api/axiosInstance";
import { AUTH_API_URLS } from "@/shared/constants/apiUrlConstants";

// 비상연락망 API (API 명세서 F-27: 비상연락망 조회, 추가 비상연락 대상 순서 변경)
// - 모든 함수는 공통 응답 전체 { status, code, message, data }를 반환
// - 에러는 잡지 않고 그대로 던짐 (처리는 useQuery / useMutation 쪽에서)
// - 비상연락 대상 등록·삭제 API는 없음 (관계 생성·해제 흐름에서 반영, API_CONVENTIONS 9-3)

// 1. 비상연락망 조회 (GET /api/emergency-contacts)
// → data: { items: [{ userId, name, relationshipType, personalLabel, priority, guardianPriority }] }
//   (보호자를 guardianPriority 순으로 먼저, 추가 비상연락 대상은 그 뒤 / name은 탈퇴 시 null)
export const getEmergencyContactsApi = async () => {
  const response = await axiosInstance.get(AUTH_API_URLS.emergencyContacts);
  return response.data;
};

// 2. 연락 순서 변경 (PATCH /api/emergency-contacts/order)
// - guardianUserIds: 보호자 ID 전체를 원하는 순서대로 (없으면 빈 배열)
// - emergencyContactUserIds: 추가 비상연락 대상(나의 사람) ID 전체를 원하는 순서대로 (없으면 빈 배열)
//   바꾸지 않은 그룹도 현재 순서 그대로 함께 보냄
// → data: { items: [{ contactUserId, relationshipType, priority }] }
//   (조회 응답과 ID 필드명이 달라 화면은 응답으로 덮어쓰지 않고 다시 조회함)
export const patchEmergencyContactsOrderApi = async ({
  guardianUserIds,
  emergencyContactUserIds,
}) => {
  const response = await axiosInstance.patch(AUTH_API_URLS.emergencyContactsOrder, {
    guardianUserIds,
    emergencyContactUserIds,
  });
  return response.data;
};
