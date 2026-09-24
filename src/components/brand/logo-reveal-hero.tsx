import { LogoReveal } from "./logo-reveal";
import { REVEAL_KEY } from "./mark";

/*
 * Runs while the HTML is parsed, before first paint: if this visitor has not
 * seen the reveal this session and has not asked for reduced motion, it arms
 * the reveal so the static end frame stays hidden until the animation starts.
 * On a client-side navigation back to "/" the script does not run, so the
 * finished lockup simply shows.
 */
const ARM = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('${REVEAL_KEY}'))document.documentElement.dataset.uloReveal='armed'}catch(e){}`;

export function LogoRevealHero({ className }: { className?: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ARM }} />
      <LogoReveal className={className} />
    </>
  );
}
