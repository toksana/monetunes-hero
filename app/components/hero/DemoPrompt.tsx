import { Button } from '~/components/ui/Button';
import type { HeroContent } from '~/content/home';

export const DemoPrompt = ({ prompt, cta }: HeroContent['demo']) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
    <span className="text-sm text-fg-secondary">{prompt}</span>
    <Button variant="outline" size="sm">
      {cta}
    </Button>
  </div>
);
