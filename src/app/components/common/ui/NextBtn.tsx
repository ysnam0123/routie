// import { useSignUpStore } from '@/store/SignupStore';

export default function NextBtn({
  label,
  className,
  disabled,
  onClick,
}: {
  label: string;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}) {
  // const name = useSignUpStore((state) => state.name);
  // const email = useSignUpStore((state) => state.email);
  // const password = useSignUpStore((state) => state.password);
  // const wantEmail = useSignUpStore((state) => state.wantEmail);
  // const residenceExperience = useSignUpStore(
  //   (state) => state.residenceExperience,
  // );
  // const interest_category = useSignUpStore((state) => state.categories);

  return (
    <>
      <button
        className={`fixed right-0 bottom-0 left-0 mx-auto h-20 w-full max-w-[614px] text-lg text-[#FDFDFD] ${
          disabled ? '' : 'cursor-pointer'
        } ${className ?? ''}`}
        onClick={!disabled ? onClick : undefined}
      >
        {label}
      </button>
    </>
  );
}
