import { I as useComplianceApplication, L as useComplianceApplications, Q as useMyOrganisations } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/application-f5_3Wnhk.js
function useApplicationContext() {
	const organisations = useMyOrganisations();
	const applications = useComplianceApplications();
	const organisation = organisations.data?.results?.[0] ?? null;
	const listed = applications.data?.results?.find((a) => a.organisation === organisation?.id) ?? applications.data?.results?.[0] ?? null;
	const detail = useComplianceApplication(listed?.id ?? null);
	const application = detail.data ?? listed;
	return {
		organisation,
		application,
		applicationId: application?.id ?? null,
		loading: organisations.isLoading || applications.isLoading,
		error: organisations.error ?? applications.error ?? detail.error
	};
}
//#endregion
export { useApplicationContext as t };
