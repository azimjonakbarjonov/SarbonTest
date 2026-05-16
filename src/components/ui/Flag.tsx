import UZ from 'country-flag-icons/react/3x2/UZ';
import RU from 'country-flag-icons/react/3x2/RU';
import KZ from 'country-flag-icons/react/3x2/KZ';
import PK from 'country-flag-icons/react/3x2/PK';
import CN from 'country-flag-icons/react/3x2/CN';
import TR from 'country-flag-icons/react/3x2/TR';
import DE from 'country-flag-icons/react/3x2/DE';
import PL from 'country-flag-icons/react/3x2/PL';
import GB from 'country-flag-icons/react/3x2/GB';
import TJ from 'country-flag-icons/react/3x2/TJ';
import TM from 'country-flag-icons/react/3x2/TM';
import AF from 'country-flag-icons/react/3x2/AF';
import IR from 'country-flag-icons/react/3x2/IR';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const FLAGS: Record<string, React.ComponentType<any>> = {
  UZ, RU, KZ, PK, CN, TR, DE, PL, GB, TJ, TM, AF, IR,
};

interface Props {
  code: string;
  className?: string;
}

export default function Flag({ code, className = 'w-5 h-auto rounded-sm' }: Props) {
  const FlagComponent = FLAGS[code.toUpperCase()];
  if (!FlagComponent) {
    return (
      <span
        className={`inline-flex items-center justify-center bg-gray-200 rounded-sm text-[10px] font-bold text-gray-500 ${className}`}
        style={{ minWidth: 20, minHeight: 14 }}
      >
        {code.slice(0, 2).toUpperCase()}
      </span>
    );
  }
  return <FlagComponent className={className} />;
}
