import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <LoginForm next={next && next.startsWith("/") ? next : ""} callbackError={error} />
    </main>
  );
}
