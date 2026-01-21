import StepNav from "./components/StepNav";
import PreviewWindow from "./components/PreviewWindow";

export default function DesignOnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-app-bg text-text-one">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[380px_1fr]">
        <aside className="border-b border-[color:var(--border-muted)] bg-card-bg lg:border-b-0 lg:border-r">
          <div className="flex h-full flex-col">
            <StepNav />
            <div className="flex-1 overflow-y-auto px-6 pb-10">
              {children}
            </div>
          </div>
        </aside>
        <section className="min-h-[60vh] overflow-y-auto">
          <PreviewWindow />
        </section>
      </div>
    </div>
  );
}
