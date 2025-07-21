
import { ProfileForm } from "@/components/profile-form";

export default function ClientProfilePage() {
  return (
    <div className="flex flex-col gap-8">
       <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Profile Settings
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Manage your account settings and personal information.
        </p>
      </header>
      <ProfileForm />
    </div>
  );
}
