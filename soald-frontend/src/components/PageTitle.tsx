
export function PageTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string; }) {
    return (
        <section className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/56">{description}</p>
        </section>
    );
}
