// src/components/LoadingScreen.tsx
type LoadingScreenProps = {
  posts?: number;
  showComposer?: boolean;
};

function Bone({ className = "" }: { className?: string }) {
  return <div className={`rounded-md bg-gray-200 dark:bg-slate-800 ${className}`} />;
}

function ComposerSkeleton() {
  return (
    <div className="mx-auto mb-6 w-full max-w-2xl rounded-lg bg-white dark:bg-slate-900 p-6 shadow-md">
      <Bone className="h-12 w-full rounded-lg" />
    </div>
  );
}

function PostSkeleton({ withImage }: { withImage: boolean }) {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl border border-gray-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pb-3 pt-5">
        <Bone className="h-12 w-12 shrink-0 rounded-full" />
        <div className="space-y-2">
          <Bone className="h-3.5 w-28" />
          <Bone className="h-3 w-44" />
        </div>
      </div>

      <div className="space-y-4 px-5 pb-5 pt-1">
        {/* Text */}
        <div className="space-y-2">
          <Bone className="h-3.5 w-3/4" />
          <Bone className="h-3.5 w-1/2" />
        </div>

        {/* Image */}
        {withImage && <Bone className="h-80 w-full rounded-xl" />}

        {/* Counts */}
        <div className="flex items-center justify-between py-2">
          <Bone className="h-3 w-16" />
          <Bone className="h-3 w-32" />
        </div>

        <div className="h-px w-full bg-gray-200 dark:bg-slate-800" />

        {/* Actions */}
        <div className="grid grid-cols-3 place-items-center gap-2 py-1">
          <Bone className="h-5 w-20" />
          <Bone className="h-5 w-24" />
          <Bone className="h-5 w-20" />
        </div>

        <div className="h-px w-full bg-gray-200 dark:bg-slate-800" />

        {/* Comment input */}
        <div className="flex items-center justify-between rounded-xl bg-gray-100 dark:bg-slate-800 p-2">
          <Bone className="ml-2 h-3.5 w-24" />
          <Bone className="h-9 w-24 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export default function LoadingScreen({
  posts = 2,
  showComposer = true,
}: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading posts"
      className="container mx-auto grid animate-pulse gap-8"
    >
      {showComposer && <ComposerSkeleton />}

      {Array.from({ length: posts }, (_, i) => (
        <PostSkeleton key={i} withImage={i % 2 === 0} />
      ))}

      <span className="sr-only">Loading...</span>
    </div>
  );
}