import { getWishlistProductIds } from "@/features/accounts/queries";
import { auth } from "@/lib/auth";

import { ShopCatalog, type ShopCatalogProps } from "./shop-catalog";

export async function ShopCatalogPage(props: Omit<ShopCatalogProps, "wishlistedIds">) {
  const session = await auth();
  const wishlisted = session?.user?.id
    ? await getWishlistProductIds(
        session.user.id,
        props.products.map((product) => product.id),
      )
    : new Set<string>();

  return <ShopCatalog {...props} wishlistedIds={Array.from(wishlisted)} />;
}
