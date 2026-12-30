import Image from "next/image";

type ProfileProps = { name: string; bio: string; image: string };

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="mb-10 flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={208}
        height={208}
        priority
        unoptimized={image.endsWith(".svg")}
        className="h-52 w-52 rounded-full object-cover ring-4 ring-white dark:ring-stone-800"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 break-keep text-stone-600 dark:text-stone-300">{bio}</p>
    </header>
  );
}
