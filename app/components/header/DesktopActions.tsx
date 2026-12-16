import { Button, ButtonLink } from '~/components/ui/Button';
import type { HeaderContent } from '~/content/home';

interface DesktopActionsProps {
  content: HeaderContent;
}

/** Right side of the desktop header: primary CTA, then account links. */
export const DesktopActions = ({ content }: DesktopActionsProps) => (
  <div className="hidden items-center gap-3 lg:flex">
    <Button size="sm">{content.bookDemo}</Button>
    <div className="border-line/10 flex items-center border-l pl-2.5">
      <ButtonLink href={content.signIn.href} variant="ghost" size="sm">
        {content.signIn.label}
      </ButtonLink>
      <ButtonLink href={content.signUp.href} variant="ghost" size="sm">
        {content.signUp.label}
      </ButtonLink>
    </div>
  </div>
);
