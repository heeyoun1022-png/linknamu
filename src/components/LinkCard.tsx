import type { LinkItem } from "@/data/profile";

type LinkCardProps = { link: LinkItem; count?: number; onOpen: (id: string) => void };

export default function LinkCard({ link, count, onOpen }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onOpen(link.id)}
      // 가운데 버튼(휠) 클릭으로 새 탭을 여는 경우도 집계합니다.
      onAuxClick={(event) => event.button === 1 && onOpen(link.id)}
      className="flex min-h-16 items-center gap-4 rounded-2xl border border-emerald-100 bg-white px-4 py-3 transition hover:border-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:scale-[0.99] dark:border-stone-800 dark:bg-stone-900 dark:hover:border-emerald-500"
    >
      <span aria-hidden="true" className="text-2xl">
        {link.icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{link.title}</span>
        {link.description && (
          <span className="block truncate text-sm text-stone-500 dark:text-stone-400">{link.description}</span>
        )}
      </span>
      {count !== undefined && (
        <span className="shrink-0 text-sm tabular-nums text-emerald-700 dark:text-emerald-400">
          {count.toLocaleString("ko-KR")}회
        </span>
      )}
    </a>
  );
}
