import type { Listing } from '../lib/catalog';
import { pageBreadcrumbs } from '../lib/seo';
export default function Breadcrumbs({ path, listing }: { path: string; listing?: Listing }) {
  if (path === '/') return null;
  const crumbs = pageBreadcrumbs(path, listing);
  return <nav className="page-breadcrumbs" aria-label="Breadcrumb"><ol>{crumbs.map((crumb, index) => <li key={crumb.path}>{index === crumbs.length - 1 ? <span aria-current="page">{crumb.name}</span> : <a href={crumb.path}>{crumb.name}</a>}</li>)}</ol></nav>;
}
