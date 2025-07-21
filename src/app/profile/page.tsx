import { ProfileForm } from "@/components/profile-form";

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          My Profile
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Manage your account settings and personal information.
        </p>
      </header>
      <ProfileForm />
    </div>
  );
}
