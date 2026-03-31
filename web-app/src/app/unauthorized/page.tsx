export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md space-y-3 rounded-xl border border-border bg-white p-6 text-center shadow-sm">
        <div className="text-lg font-semibold text-foreground">Access denied</div>
        <p className="text-sm text-muted-foreground">
          You don't have permission to view this page.
        </p>
        <a
          href="/auth/login"
          className="inline-flex items-center justify-center rounded-md bg-kemri-primary px-4 py-2 text-sm font-semibold text-white"
        >
          Go to login
        </a>
      </div>
    </main>
  )
}
