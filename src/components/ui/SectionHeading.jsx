export function SectionHeading({ title, description }) {
    return (<>
        <div className="mb-[15px] h-[2px] w-[31px] bg-primary"/>

        <h2 className="font-heading text-4xl font-bold tracking-tight md:text-5xl">
            {title}
            <span className="text-accent">.</span>
        </h2>

        {description && (<p className="mt-6 max-w-5xl text-lg leading-relaxed text-secondary">
            {description}
        </p>)}
    </>);
}