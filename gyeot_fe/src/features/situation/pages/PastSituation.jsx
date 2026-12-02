// H-04 지난 상황
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "@/features/situation/pages/PastSituation.module.css";
import SubpageHeader from "@/shared/components/subpage-header/SubpageHeader"; // 팀 공통 서브 헤더
import SelectSection from "@/shared/components/SelectSection/SelectSection";
import DefaultSheet from "@/shared/components/DefaultSheet/DefaultSheet";
import IllustrationMessage from "@/shared/components/IllustrationMessage/IllustrationMessage";
import PastSituationFilterTabs from "@/features/situation/components/PastSituationFilterTabs";
import PastSituationCard from "@/features/situation/components/PastSituationCard";
import PersonRadioOption from "@/features/situation/components/PersonRadioOption";
import resImgNew from "@/shared/assets/images/resImgNew.png";
import Toast from "@/shared/components/Toast/Toast";
import { useToastStore } from "@/shared/stores/useToastStore";
import { getErrorMessage } from "@/shared/utils/apiError";
import {
  PAST_SITUATION_ALL_PERSON_TEXT,
  PAST_SITUATION_DEFAULT_FILTER,
  SITUATION_NAVIGATION_PATH,
} from "@/features/situation/constants/situationConstants";
import { useAllPastSituationsQuery } from "@/features/situation/hooks/queries/useAllPastSituationsQuery";
import { usePastSituationsQuery } from "@/features/situation/hooks/queries/usePastSituationsQuery";
import { usePastSituationPeopleQuery } from "@/features/situation/hooks/queries/usePastSituationPeopleQuery";

function PastSituation() {
  const navigate = useNavigate();

  const showToast = useToastStore((state) => state.showToast);

  const [selectedTabKey, setSelectedTabKey] = useState(PAST_SITUATION_DEFAULT_FILTER);
  // 선택한 사람 { id(userId), name } — 탭을 바꿔 목록에서 빠져도 이름을 유지하려고 객체로 저장
  const [selectedPerson, setSelectedPerson] = useState(null);
  const selectedPersonId = selectedPerson?.id ?? null;
  const [isPersonSheetOpen, setIsPersonSheetOpen] = useState(false);

  // 탭(filter) · 사람(personId) 조건은 서버에서 걸러서 받음
  const pastSituationsQuery = useAllPastSituationsQuery({
    filter: selectedTabKey,
    personId: selectedPersonId,
  });
  const peopleQuery = usePastSituationPeopleQuery({
    filter: selectedTabKey,
  });
  // 종료된 상황이 하나라도 있는지 (탭 · 사람 조건과 상관없이 1건만 확인)
  const anyPastSituationQuery = usePastSituationsQuery({
    page: 0,
    size: 1,
  });

  const pastSituationList = pastSituationsQuery.data?.pastSituations ?? [];
  const personList = peopleQuery.data?.people ?? [];

  // 사람 선택 시트 확인: '전체'(null)면 선택 해제
  const handlePersonConfirm = (personId) => {
    setSelectedPerson(personList.find(({ id }) => id === personId) ?? null);
  };

  // 조회 실패 시 안내 토스트
  const queryError = pastSituationsQuery.error ?? peopleQuery.error;
  useEffect(() => {
    if (queryError) showToast(getErrorMessage(queryError));
  }, [queryError, showToast]);

  // 조회가 끝나고 결과가 없을 때만 빈 상태 (로딩 중에는 표시하지 않음)
  const isListEmpty = pastSituationsQuery.isSuccess && pastSituationList.length === 0;
  // 종료된 상황이 하나도 없으면 어느 탭에서든 사람 별 보기 없이 안내만 (H-04 빈상태)
  const hasNoPastSituation =
    anyPastSituationQuery.isSuccess &&
    anyPastSituationQuery.data.pastSituations.length === 0;

  // 지난 상황 상세(N-04)로 이동 — 상세 응답에 아직 없는 주인 이름은 state로 함께 전달
  const handleSituationClick = ({ id, ownerName }) => {
    navigate(
      `${SITUATION_NAVIGATION_PATH.PAST_SITUATION_DETAIL}?situationId=${id}`,
      { state: { ownerName } },
    );
  };

  return (
    <div className={styles.page}>
      <SubpageHeader title="지난 상황" />

      <main className={styles.content}>
        <PastSituationFilterTabs
          selectedKey={selectedTabKey}
          onChange={setSelectedTabKey}
        />

        {/* 종료된 상황이 하나도 없으면 사람 별 보기 없이 안내만 (H-04 빈상태) */}
        {!hasNoPastSituation && (
          <SelectSection
            title="사람 별 보기"
            text={selectedPerson?.name ?? PAST_SITUATION_ALL_PERSON_TEXT}
            isSelected={Boolean(selectedPerson)}
            width="large"
            onClick={() => setIsPersonSheetOpen(true)}
          />
        )}

        {pastSituationList.length > 0 && (
          <ul className={styles.situationList}>
            {pastSituationList.map((situation) => (
              <li key={situation.id}>
                <PastSituationCard
                  situation={situation}
                  onClick={() => handleSituationClick(situation)}
                />
              </li>
            ))}
          </ul>
        )}
        {isListEmpty && (
          <div className={styles.emptyState}>
            <IllustrationMessage
              imageSrc={resImgNew}
              message="종료된 상황이 없어요."
            />
          </div>
        )}
      </main>

      {/* 사람 선택 */}
      <DefaultSheet
        isOpen={isPersonSheetOpen}
        onClose={() => setIsPersonSheetOpen(false)}
        title="사람 선택"
        value={selectedPersonId}
        onConfirm={handlePersonConfirm}
      >
        {(tempValue, setTempValue) => (
          <PersonRadioOption
            people={personList}
            value={tempValue}
            onChange={setTempValue}
          />
        )}
      </DefaultSheet>

      <Toast />
    </div>
  );
}

export default PastSituation;
