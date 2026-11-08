import Link from "next/link";

export type Crumb = { name: string; href: string };

/** Sichtbare Breadcrumbs, passend zum BreadcrumbList-Markup der Seite. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Brotkrümelnavigation" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 font-body text-[12px] text-brand-neutral/80">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-brand-tertiary font-medium line-clamp-1">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="hover:text-brand-primary underline-offset-2 hover:underline">
                    {item.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
