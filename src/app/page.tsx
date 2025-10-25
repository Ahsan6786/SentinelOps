import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Cpu, FileText, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: 'Real-Time Monitoring',
    description: 'Continuously monitor system metrics like CPU usage, request volume, and error rates with our high-performance dashboard.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'AI Threat Detection',
    description: 'Leverage AI to proactively identify and neutralize security threats before they can impact your infrastructure.',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Automated Reporting',
    description: 'Generate and download comprehensive weekly summary reports with insightful visualizations for further analysis.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="relative py-20 md:py-32 bg-background">
           <div
            aria-hidden="true"
            className="absolute inset-0 top-0 z-0 bg-gradient-to-b from-transparent via-background/20 to-background"
          />
           <div
            aria-hidden="true"
            className="absolute inset-0 top-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,hsl(var(--primary)/0.2),transparent_100%)]"
          />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-accent">
              SentinelOps
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              The Future of DevSecOps is Here. AI-Powered Monitoring and Threat
              Detection for Unparalleled Security and Performance.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  <>
                    Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold font-headline text-primary">
                Why SentinelOps?
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                A unified platform for proactive system security and health monitoring.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="glass-card text-center"
                >
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mt-2">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
