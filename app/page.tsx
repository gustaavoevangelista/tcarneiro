import { permanentRedirect } from 'next/navigation';

// "/" and "/pt" used to render identical content — bad for SEO (duplicate
// content, split ranking signals). Now "/" just redirects to the canonical
// "/pt" URL. Using permanentRedirect (308) rather than redirect (307) so
// search engines consolidate everything onto "/pt".
export default function Page() {
	permanentRedirect('/pt');
}
