import { useSmoothScroll } from '../../lib/SmoothScroll';
import { useRouter } from '../../lib/router';

const isExternal = (href = '') => /^(https?:)?\/\//.test(href);
const isInternalPath = (href = '') => href.startsWith('/') && !href.startsWith('//');

/**
 * <a> that knows the three kinds of link on this site:
 * - "#hash": smooth-scrolls on the home page; from another page it goes home first.
 *   ("#top" / "#" always scroll to the top of the current page.)
 * - "/path": client-side page change (with the curtain transition).
 * - external: opens in a new tab with safe rel attributes.
 * Ctrl/Cmd/Shift-clicks are left to the browser (open in new tab, etc.).
 */
export function SmartLink({ href = '#', onClick, children, ...rest }) {
  const { scrollTo } = useSmoothScroll();
  const { path, navigate } = useRouter();

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    if (href.startsWith('#')) {
      e.preventDefault();
      const toTop = href === '#' || href === '#top';
      // scroll if the target is on this page (always true at home); otherwise go home first
      if (toTop || path === '/' || document.querySelector(href)) {
        scrollTo(toTop ? 0 : href);
        history.replaceState(null, '', toTop ? path : path + href);
      } else {
        navigate(`/${href}`);
      }
      return;
    }

    if (isInternalPath(href)) {
      e.preventDefault();
      navigate(href);
    }
  };

  const external = isExternal(href);
  return (
    <a
      href={href}
      onClick={handleClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
