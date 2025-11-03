import { cn } from "@/lib/utils";

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
}

export function PageHeader({ title, description, className, ...props }: PageHeaderProps) {
  return (
    <div className={cn("mb-8 px-4 sm:px-0", className)} {...props}>
      <h1 className="text-3xl font-bold tracking-tight font-headline text-foreground sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl">{description}</p>
      )}
    </div>
  );
}
