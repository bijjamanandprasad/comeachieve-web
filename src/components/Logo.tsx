/* eslint-disable @next/next/no-img-element */
export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <span className="inline-flex items-center">
      <img src="/brand/logo-dark.webp" alt="ComeAchieve" width={1000} height={214} className={`${className} hidden w-auto dark:block`} />
      <img src="/brand/logo-light.webp" alt="ComeAchieve" width={1000} height={214} className={`${className} block w-auto dark:hidden`} />
    </span>
  );
}
