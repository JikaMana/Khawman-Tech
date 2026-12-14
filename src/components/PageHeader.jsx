export function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="pt-32 pb-16 sm:pt-44 sm:pb-24">
      <div className="wrap grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
        <p className="eyebrow reveal text-brand lg:col-span-3">{eyebrow}</p>
        <div className="lg:col-span-9">
          <h1 className="display reveal text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.02]">
            {title}
          </h1>
          {children && (
            <p className="reveal text-muted mt-8 max-w-2xl text-lg sm:text-xl">
              {children}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
