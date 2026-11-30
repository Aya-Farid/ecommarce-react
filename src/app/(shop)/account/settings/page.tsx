import { ProfileSettingsContent } from "@/components/account/profile-settings-content";
import { requireAuthUser } from "@/features/auth/session";

export default async function AccountSettingsPage() {
  const user = await requireAuthUser("/account/settings");
  return <ProfileSettingsContent user={user} />;
}
