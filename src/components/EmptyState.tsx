type Props = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: Props) {
  return (
    <div className="flex flex-1 flex-col justify-center px-8 py-16">
      <p className="font-mono text-[0.75rem] tracking-[0.2em] text-muted-foreground">
        Pulse
      </p>
      <h2 className="text-perforated mt-2 font-display text-5xl font-medium tracking-[-0.05em]">
        {title}
      </h2>
      <p className="mt-4 max-w-md text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
