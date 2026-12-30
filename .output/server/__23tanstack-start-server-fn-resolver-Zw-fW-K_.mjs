//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-Zw-fW-K_.js
var manifest = { "45c162b4731ce8757496d62913bb04bbb6ce40b9bd2fb5c96367897e5fe897be": {
	functionName: "sendEnquiry_createServerFn_handler",
	importer: () => import("./_ssr/contact.functions-Bu0nUGLQ.mjs")
} };
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
