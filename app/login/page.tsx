import {
  loginWithGoogle,
  loginWithGitHub,
} from "@/actions/auth";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">
          Sign in to your account
        </h1>

        <form action={loginWithGoogle}>
          <button
            type="submit"
            className="rounded-lg border px-4 py-2"
          >
            Continue with Google
          </button>
        </form>

        <form action={loginWithGitHub}>
          <button
            type="submit"
            className="rounded-lg border px-4 py-2"
          >
            Continue with GitHub
          </button>
        </form>
      </div>
    </div>
  );
}