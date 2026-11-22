import { AddressManager } from "@/features/accounts/components/address-manager";
import { requireCustomer } from "@/features/accounts/auth";
import { getCustomerAddresses } from "@/features/accounts/queries";

export const metadata = { title: "Addresses" };

export default async function AccountAddressesPage() {
  const session = await requireCustomer();
  const addresses = await getCustomerAddresses(session.user.id);

  return <AddressManager addresses={addresses} />;
}
