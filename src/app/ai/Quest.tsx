import { useState } from 'react';
import { EventQuest, Quest, QuestResponse } from '../../../types/general';
import LoadingSpinner from '../components/common/ui/LoadingSpinner';
import Tabs from '../components/shop/Tabs';
import QuestList from '../components/main/QuestList';

interface QuestPageProps {
  setOpenQuest: (value: boolean) => void;
  className?: string;
  quests?: QuestResponse;
}

export default function QuestPage({
  setOpenQuest,
  className,

  // 없음
  quests,
}: QuestPageProps) {
  const tabs = ['주간 퀘스트', '이벤트 퀘스트'];
  const [selectedTab, setSelectedTab] = useState(tabs[0]);

  // 유저 퀘스트
  // 여기는 유저 퀘스트를 호출하는 부분이없음
  const userQuest = quests ?? { weeklyQuests: [], eventQuests: [] };

  // 전체 퀘스트
  const allQuests: (Quest | EventQuest)[] = [
    ...userQuest.weeklyQuests,
    ...userQuest.eventQuests,
  ];

  const filteredQuest: (Quest | EventQuest)[] =
    selectedTab === '주간 퀘스트'
      ? userQuest.weeklyQuests.filter((quest) => !quest.isRewarded)
      : selectedTab === '이벤트 퀘스트'
        ? userQuest.eventQuests.filter((quest) => !quest.isRewarded)
        : allQuests;

  if (!quests) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#222222] dark:bg-[var(--dark-gray-200)]/50">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <>
      {/* 퀘스트 뒷 배경. 터치시 모달 창 닫힘 */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#222222]/70"
        onClick={() => setOpenQuest(false)}
      >
        {/* 퀘스트 모달 박스 */}

        <div
          className="absolute z-100 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <Tabs
            tabs={tabs}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            activeTab="border-1 border-[#A47148] bg-[#A47148] text-white "
            className="h-[37px] min-w-[140px] text-[14px]"
          />
          <div
            className={`mx-auto flex h-[569px] w-full min-w-[360px] flex-col items-center gap-4 overflow-y-scroll rounded-[8px] rounded-tl-none border-3 border-[#A47148] bg-white px-4 py-[18px] dark:bg-[var(--dark-bg-primary)] ${className}`}
          >
            {filteredQuest.length > 0 &&
              filteredQuest.map((quest) => (
                <QuestList
                  key={quest.questKey}
                  quest={quest}
                  type={selectedTab === '이벤트 퀘스트' ? 'EVENT' : 'WEEKLY'}
                />
              ))}
            {filteredQuest.length === 0 && (
              <div className="mt-55 flex justify-center">
                <span className="text-[20px]">퀘스트가 없습니다.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
