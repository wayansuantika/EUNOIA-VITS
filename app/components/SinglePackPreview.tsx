import Image from "next/image";

type SinglePackPreviewProps = {
  image: string;
  name: string;
};

export default function SinglePackPreview({ image, name }: SinglePackPreviewProps) {
  return (
    <div className="mt-3 w-full rounded-2xl border border-white/10 bg-black/20 px-3 py-4">
      <div className="flex justify-center">
        <Image src={image} alt={`${name} single gummy`} width={210} height={280} className="h-auto w-32 sm:w-36 md:w-40" />
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">Single gummy piece preview</p>
    </div>
  );
}