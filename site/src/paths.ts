/** Resolve a path against the deployment base (e.g. /<repo-name>/). */
export const sitePath = (path = "") => import.meta.env.BASE_URL + path;

export const figureUrl = (slug: string, file: string) => sitePath(`figures/${slug}/${file}`);
export const designReportUrl = (slug: string) => sitePath(`reports/${slug}.pdf`);
export const labReportUrl = (flow: string, file: string) =>
  sitePath(`reports/labs/${flow.toLowerCase()}/${file}`);
