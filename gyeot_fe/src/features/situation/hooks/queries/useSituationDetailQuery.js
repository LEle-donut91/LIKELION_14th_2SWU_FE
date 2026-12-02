import { useQuery } from "@tanstack/react-query";
import { getSituationDetailApi } from "@/features/situation/api/situationApi";
import { getSituationDetailService } from "@/features/situation/services/situationDetailService";
import { SITUATION_QUERY_KEYS } from "@/features/situation/constants/situationQueryKeys";

// H-03 상황 상세
// - situationId가 없으면 요청하지 않음
// → data: getSituationDetailService 결과
export const useSituationDetailQuery = (situationId) =>
  useQuery({
    queryKey: SITUATION_QUERY_KEYS.detail(situationId),
    queryFn: () => getSituationDetailApi(situationId),
    select: getSituationDetailService,
    enabled: Boolean(situationId),
  });
