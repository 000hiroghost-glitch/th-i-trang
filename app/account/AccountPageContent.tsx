import AccountClient from "./AccountClient";
import AdminAccountPanel from "./AdminAccountPanel";
import { getAdminUser } from "../../lib/auth";

export default async function AccountPageContent() {
  const admin = await getAdminUser();
  return <AccountClient adminPanel={admin ? <AdminAccountPanel /> : null} />;
}
