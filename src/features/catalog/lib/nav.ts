export type NavLink = {
  label: string;
  href: string;
};

type CategoryLike = {
  name: string;
  slug: string;
};

type CollectionLike = {
  name: string;
  slug: string;
};

const preferredCollectionSlugs = ["festive", "new-arrivals", "bridal"];

export function toCategoryNavLinks(categories: CategoryLike[]): NavLink[] {
  return categories.map((category) => ({
    label: category.name,
    href: `/shop/${category.slug}`,
  }));
}

export function pickCollectionNavLinks(collections: CollectionLike[], limit = 3): NavLink[] {
  if (limit <= 0) return [];

  const bySlug = new Map(collections.map((collection) => [collection.slug, collection]));
  const picked: NavLink[] = [];
  const seen = new Set<string>();

  for (const slug of preferredCollectionSlugs) {
    const collection = bySlug.get(slug);
    if (!collection || seen.has(slug)) continue;

    picked.push({ label: collection.name, href: `/collections/${collection.slug}` });
    seen.add(slug);
    if (picked.length >= limit) return picked;
  }

  for (const collection of collections) {
    if (picked.length >= limit) break;
    if (seen.has(collection.slug)) continue;

    picked.push({ label: collection.name, href: `/collections/${collection.slug}` });
    seen.add(collection.slug);
  }

  return picked;
}
