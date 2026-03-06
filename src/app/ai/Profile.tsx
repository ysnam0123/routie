import Image from 'next/image';
import profileBg2 from '/public/profileBg2.png';
import coin from '/public/coin.svg';
import { useEffect, useState } from 'react';
import { Item, ProfileData } from '../../../types/User';
import LoadingSpinner from '../components/common/ui/LoadingSpinner';

interface ProfileProps {
  profile?: ProfileData;
  point?: number;
  userItems?: Item[];
  isLoading?: boolean;
}

export default function Profile({
  profile,
  point = 0,
  userItems,
  isLoading = false,
}: ProfileProps) {
  const [equippedItem, setEquippedItem] = useState<
    Record<'TOP' | 'BOTTOM' | 'ACCESSORY', Item | null>
  >({
    TOP: null,
    BOTTOM: null,
    ACCESSORY: null,
  });

  useEffect(() => {
    if (!userItems) return;

    const initSelected: Record<'TOP' | 'BOTTOM' | 'ACCESSORY', Item | null> = {
      TOP: null,
      BOTTOM: null,
      ACCESSORY: null,
    };

    // **
    userItems.forEach((item: Item) => {
      if (item.isEquipped) {
        initSelected[item.itemtype as 'TOP' | 'BOTTOM' | 'ACCESSORY'] = item;
      }
    });

    setEquippedItem(initSelected);
  }, [userItems]);

  const nickname = profile?.member?.nickname;
  const badgeKey = profile?.equippedBadge?.badgeKey ?? 'CLEAN_BRONZE';
  const badgeName = profile?.equippedBadge?.badgeName ?? '배지 없음';

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-[var(--dark-bg-primary)]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="relative z-0 flex h-[200px] w-full max-w-[614px] overflow-hidden rounded-[14px]">
      <div className="absolute inset-0 z-10 rounded-[14px] bg-[#1E1E1E]/40" />

      <Image
        src={profileBg2}
        alt="bg"
        fill
        priority
        className="rounded-[14px] object-fill brightness-90"
      />

      <div className="relative z-20 flex items-center px-6">
        <div className="relative h-[160px] w-[160px] flex-shrink-0">
          <Image
            src="/images/mainCharacter.png"
            alt="기본 캐릭터"
            width={160}
            height={160}
            priority
            className="object-contain"
          />
          {equippedItem.TOP && (
            <Image
              src={`/images/items/${equippedItem.TOP.itemKey}.png`}
              alt="상의"
              width={160}
              height={160}
              className="absolute top-0 object-contain"
            />
          )}
          {equippedItem.BOTTOM && (
            <Image
              src={`/images/items/${equippedItem.BOTTOM.itemKey}.png`}
              alt="하의"
              width={160}
              height={160}
              className="absolute top-0 object-contain"
            />
          )}
          {equippedItem.ACCESSORY && (
            <Image
              src={`/images/items/${equippedItem.ACCESSORY.itemKey}.png`}
              alt="악세서리"
              width={160}
              height={160}
              className="absolute top-0 object-contain"
            />
          )}
        </div>

        <div className="ml-6 flex flex-col">
          <div className="mb-2 flex items-center gap-2">
            <Image
              src={`/images/badges/${badgeKey}.svg`}
              alt="badge"
              width={18}
              height={18}
            />
            <span className="text-sm font-semibold text-[#FFF8E7]">
              {badgeName}
            </span>
          </div>

          <div className="mb-5">
            <span className="text-2xl font-bold text-[#FFF8E7] drop-shadow-[1px_1px_2px_rgba(0,0,0,0.6)]">
              {nickname}
            </span>
          </div>

          <div className="relative flex h-[30px] w-[100px] items-center gap-2 rounded-[8px] bg-[#222]/60 px-3">
            <Image src={coin} alt="coin" className="h-[18px] w-[18px]" />
            <span className="ml-auto text-base text-[#FFB84C]">{point}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
