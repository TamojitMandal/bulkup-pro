import { features } from '@/data/cmsData';
import { notFound } from 'next/navigation';
import AidietPlanner from '@/components/tools/AiDietPlanner';
import WorkoutTracker from '@/components/tools/WorkoutTracker';
import ProgressPhotos from '@/components/tools/ProgressPhotos';
import MacroCalculator from '@/components/tools/MacroCalculator';
import CoachChat from '@/components/tools/CoachChat';
import WeeklyCheckIns from '@/components/tools/WeeklyCheckIns';

export async function generateStaticParams() {
  return features.map((feature: any) => ({
    slug: feature.slug,
  }));
}

export default async function DashboardFeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = features.find((f: any) => f.slug === slug);

  if (!feature) {
    notFound();
  }

  const renderTool = () => {
    switch(slug) {
      case 'ai-diet-planner':
        return <AidietPlanner />;
      case 'workout-tracker':
        return <WorkoutTracker />;
      case 'progress-photos':
        return <ProgressPhotos />;
      case 'macro-calculator':
        return <MacroCalculator />;
      case 'coach-chat':
        return <CoachChat />;
      case 'weekly-check-ins':
        return <WeeklyCheckIns />;
      default:
        return <div>Tool not found</div>;
    }
  };

  return (
    <div className="w-full h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{feature.title}</h1>
        <p className="text-[color:var(--color-text-muted)]">{feature.description}</p>
      </header>
      
      <div className="bg-[color:var(--color-dark-card)] border border-[color:var(--color-border)] rounded-3xl p-6 md:p-8 min-h-[500px]">
        {renderTool()}
      </div>
    </div>
  );
}
