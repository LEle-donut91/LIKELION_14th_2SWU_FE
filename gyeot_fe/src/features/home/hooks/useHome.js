import { useQuery } from "@tanstack/react-query";
import { getHomeApi } from "@/features/home/api/homeApi";
import { getHomeService } from "@/features/home/services/homeService";
import { HOME_QUERY_KEYS } from "@/features/home/constants/homeQueryKeys";

/**
 * [H-00] 홈 통합 조회 Hook
 * - 홈 통합 조회 → 상단 건수 · 탭별 상황 카드 · 요청 · 일정 (homeService에서 화면용으로 변환)
 * - 조회 실패 시 hasError로 홈 에러 화면 유지 (토스트 없음, API_CONVENTIONS 6-3)
 * - 공유 철회·다시 허용 후 HOME_QUERY_KEYS.home()이 무효화되면 다시 조회됨
 *
 * @returns {{
 *   homeData: ReturnType<typeof getHomeService> | null, // 조회 전·실패 시 null
 *   isLoading: boolean, // 첫 조회 중
 *   hasError: boolean,  // 조회 실패
 *   refetch: Function,  // 다시 조회
 * }}
 */
export const useHome = () => {
  const {
    data: homeData = null,
    isPending: isLoading,
    isError: hasError,
    refetch,
  } = useQuery({
    queryKey: HOME_QUERY_KEYS.home(),
    queryFn: getHomeApi,
    select: getHomeService,
  });

  return { homeData, isLoading, hasError, refetch };
};
