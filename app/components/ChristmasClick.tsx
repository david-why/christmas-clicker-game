import Image from "next/image";

type JollyOrpheusClickProps = {
  onClick: () => void;
};

export default function ChristmasClick({ onClick }: JollyOrpheusClickProps) {
  return (
    <button onClick={onClick}>
      <Image
        src="/christmas.avif"
        width={400}
        height={400}
        alt="Jolly Orpheus"
      />
    </button>
  );
}
