globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/about-BF4yTakG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3afe-4bLqSA0LIxBIsMX1kefv3BhrJUI\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 15102,
		"path": "../public/assets/about-BF4yTakG.js"
	},
	"/assets/apple-touch-icon-CBmZ8rDg.png": {
		"type": "image/png",
		"etag": "\"3b79-9RHYZhLkZVTs2ef0ldHDmwA2Gug\"",
		"mtime": "2026-12-30T08:22:28.188Z",
		"size": 15225,
		"path": "../public/assets/apple-touch-icon-CBmZ8rDg.png"
	},
	"/assets/bail-and-anticipatory-Q1WKT9iW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"279c-Z2cFmvW7ZYWOryO3XhBN9tJcvWY\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 10140,
		"path": "../public/assets/bail-and-anticipatory-Q1WKT9iW.js"
	},
	"/assets/builder-buyer-disputes-B3PtxTLH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23bf-p5OUzNKFBj8nMWI02D4YqO1tBxg\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 9151,
		"path": "../public/assets/builder-buyer-disputes-B3PtxTLH.js"
	},
	"/assets/civil-litigation-BJIaDJMT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1042-vjZ10nv9ej3fjUEwQ59iDEzxfog\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 4162,
		"path": "../public/assets/civil-litigation-BJIaDJMT.js"
	},
	"/assets/child-custody-ByJohj8x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27de-QrUgOzc4h6a9ZnB8mUx7oYxemIU\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 10206,
		"path": "../public/assets/child-custody-ByJohj8x.js"
	},
	"/assets/contact-QHfKy3Zm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3888-XVgVBBlaM0ydJV8wAWb3FMjXFIQ\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 14472,
		"path": "../public/assets/contact-QHfKy3Zm.js"
	},
	"/assets/criminal-appeals-G4Z7kzYk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b35-vPl4Hq6AXswYpU8Pj0r9xbZK0qw\"",
		"mtime": "2026-12-30T08:22:28.179Z",
		"size": 6965,
		"path": "../public/assets/criminal-appeals-G4Z7kzYk.js"
	},
	"/assets/bootstrap-icons-BeopsB42.woff": {
		"type": "font/woff",
		"etag": "\"2c040-diAQx5tKBeETH8j7Oxrv8yTYAz8\"",
		"mtime": "2026-12-30T08:22:28.189Z",
		"size": 180288,
		"path": "../public/assets/bootstrap-icons-BeopsB42.woff"
	},
	"/assets/crimes-against-women-Du_NxJhQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27f8-NpSq3JsIUwzutz82ezenBABfocA\"",
		"mtime": "2026-12-30T08:22:28.179Z",
		"size": 10232,
		"path": "../public/assets/crimes-against-women-Du_NxJhQ.js"
	},
	"/assets/criminal-matters-B6T4jaRS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"104f-HkEznM6a0sELJ5vJbax5gt3881s\"",
		"mtime": "2026-12-30T08:22:28.179Z",
		"size": 4175,
		"path": "../public/assets/criminal-matters-B6T4jaRS.js"
	},
	"/assets/bootstrap-icons-mSm7cUeB.woff2": {
		"type": "font/woff2",
		"etag": "\"20b9c-tEH8/5OeJPoJBqN7d4h4i5/du2g\"",
		"mtime": "2026-12-30T08:22:28.189Z",
		"size": 134044,
		"path": "../public/assets/bootstrap-icons-mSm7cUeB.woff2"
	},
	"/assets/cyber-crimes-legal-representation-BE9UsDgc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"308b-TTrDfQR/uE/U9YF9OETeMukHwzg\"",
		"mtime": "2026-12-30T08:22:28.179Z",
		"size": 12427,
		"path": "../public/assets/cyber-crimes-legal-representation-BE9UsDgc.js"
	},
	"/assets/Disclaimer-Fa1twvkH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"242-emMVxhTLaGQ+QPgPjILvzfkmAj4\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 578,
		"path": "../public/assets/Disclaimer-Fa1twvkH.js"
	},
	"/assets/domestic-violence-BojzVE2V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28a2-SGFWz+CeXQRdEyGJmA++nu8ZecA\"",
		"mtime": "2026-12-30T08:22:28.179Z",
		"size": 10402,
		"path": "../public/assets/domestic-violence-BojzVE2V.js"
	},
	"/assets/divorce-and-mutual-consent-D-cC0_B4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cd7-nqqa7h36H4WHJuwurEczTxOEWIg\"",
		"mtime": "2026-12-30T08:22:28.179Z",
		"size": 11479,
		"path": "../public/assets/divorce-and-mutual-consent-D-cC0_B4.js"
	},
	"/assets/economic-offences-DaZhZZCH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b5a-ZM42bSx37bgGSUKKYaarGY86JK8\"",
		"mtime": "2026-12-30T08:22:28.179Z",
		"size": 7002,
		"path": "../public/assets/economic-offences-DaZhZZCH.js"
	},
	"/assets/favicon-CR_XVz6Q.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"10be-a6taxm9TcdB+VQ1CzUk/Ozxw1a8\"",
		"mtime": "2026-12-30T08:22:28.189Z",
		"size": 4286,
		"path": "../public/assets/favicon-CR_XVz6Q.ico"
	},
	"/assets/insurance-claims-BoyKZ6HL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d20-Lp/bQtoPyixs60UayIWzS63+l0A\"",
		"mtime": "2026-12-30T08:22:28.179Z",
		"size": 11552,
		"path": "../public/assets/insurance-claims-BoyKZ6HL.js"
	},
	"/assets/index-CqN5JKXL.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"13b94-tWevWVcF1IUlIZWcneU/cGu/+zY\"",
		"mtime": "2026-12-30T08:22:28.189Z",
		"size": 80788,
		"path": "../public/assets/index-CqN5JKXL.css"
	},
	"/assets/intellectual-property-Dy045iL-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2852-MxmZThE4hdiIMr6dbeMngAMacgA\"",
		"mtime": "2026-12-30T08:22:28.181Z",
		"size": 10322,
		"path": "../public/assets/intellectual-property-Dy045iL-.js"
	},
	"/assets/index-TqH6nPHB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"78e15-hRMy+9nw9glsHyVs0VIcjYWUBFo\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 495125,
		"path": "../public/assets/index-TqH6nPHB.js"
	},
	"/assets/intellectual-property-rights-B9l_56Ty.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b64-LsGn1FH4PWJxI8l2jU7zbAnhARo\"",
		"mtime": "2026-12-30T08:22:28.181Z",
		"size": 2916,
		"path": "../public/assets/intellectual-property-rights-B9l_56Ty.js"
	},
	"/assets/landlord-tenant-BfV6W0ob.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2384-HT4eN5N8zKB+0c6/KU8/JO6lde0\"",
		"mtime": "2026-12-30T08:22:28.181Z",
		"size": 9092,
		"path": "../public/assets/landlord-tenant-BfV6W0ob.js"
	},
	"/assets/matrimonial-matters-BgJzckK7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cef-O97u1VIT+ToeME7YMz75A+78Xs0\"",
		"mtime": "2026-12-30T08:22:28.181Z",
		"size": 3311,
		"path": "../public/assets/matrimonial-matters-BgJzckK7.js"
	},
	"/assets/logo-g7qsOE61.webp": {
		"type": "image/webp",
		"etag": "\"46f2-nQD85B8SNkFJMIAmncAdbHD8XgY\"",
		"mtime": "2026-12-30T08:22:28.189Z",
		"size": 18162,
		"path": "../public/assets/logo-g7qsOE61.webp"
	},
	"/assets/logo-header-BEz4uuUE.webp": {
		"type": "image/webp",
		"etag": "\"345c-wnUdd/2xyD3P4vDxcznTtXc04gE\"",
		"mtime": "2026-12-30T08:22:28.189Z",
		"size": 13404,
		"path": "../public/assets/logo-header-BEz4uuUE.webp"
	},
	"/assets/maintenance-and-alimony-BnAk_o0r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27a9-eesEv/0Ty2vynzfV284LIe3qIcQ\"",
		"mtime": "2026-12-30T08:22:28.181Z",
		"size": 10153,
		"path": "../public/assets/maintenance-and-alimony-BnAk_o0r.js"
	},
	"/assets/ni-act-DymfM69g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24fd-1hoInzkCwix+MXq0Z9HBtdjwYKk\"",
		"mtime": "2026-12-30T08:22:28.183Z",
		"size": 9469,
		"path": "../public/assets/ni-act-DymfM69g.js"
	},
	"/assets/mcd-tribunal-matters-BiZW7uqT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b72-LEjUiUfBSL1FIuaLsGIb2mx6ogo\"",
		"mtime": "2026-12-30T08:22:28.183Z",
		"size": 11122,
		"path": "../public/assets/mcd-tribunal-matters-BiZW7uqT.js"
	},
	"/assets/nullity-of-marriage-zcYhskTE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"232e-tX6SPkXVERZgUDIqNzrQqY2H4S0\"",
		"mtime": "2026-12-30T08:22:28.183Z",
		"size": 9006,
		"path": "../public/assets/nullity-of-marriage-zcYhskTE.js"
	},
	"/assets/offences-against-property-BQ0BEadS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21d5-kTfT7K3FC+U6pdgQVSc+bRLl1m8\"",
		"mtime": "2026-12-30T08:22:28.184Z",
		"size": 8661,
		"path": "../public/assets/offences-against-property-BQ0BEadS.js"
	},
	"/assets/offences-against-the-human-body-DXxNWSyJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31f6-y/Z+azMwDyo2/KgeLibHWNFjNrg\"",
		"mtime": "2026-12-30T08:22:28.184Z",
		"size": 12790,
		"path": "../public/assets/offences-against-the-human-body-DXxNWSyJ.js"
	},
	"/assets/patent-registration-MVBNoMzV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d52-TuCFQTC0Qc+eT5vq+YC8NWut1Jk\"",
		"mtime": "2026-12-30T08:22:28.185Z",
		"size": 11602,
		"path": "../public/assets/patent-registration-MVBNoMzV.js"
	},
	"/assets/probate-of-will-B3pNqPqt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1db2-WqMR025zXtcGq3VXcInu5B9FSCc\"",
		"mtime": "2026-12-30T08:22:28.185Z",
		"size": 7602,
		"path": "../public/assets/probate-of-will-B3pNqPqt.js"
	},
	"/assets/property-disputes-B7w42rnw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2467-0mBqxkXFA16RRQLmHnapVMRUqbg\"",
		"mtime": "2026-12-30T08:22:28.185Z",
		"size": 9319,
		"path": "../public/assets/property-disputes-B7w42rnw.js"
	},
	"/assets/favicon-32x32-CJk8-pV2.png": {
		"type": "image/png",
		"etag": "\"1fdf24-rlBdpeZ/b6qJjun1+qxjTxLWUIk\"",
		"mtime": "2026-12-30T08:22:28.189Z",
		"size": 2088740,
		"path": "../public/assets/favicon-32x32-CJk8-pV2.png"
	},
	"/assets/public-nuisance-litigation-Bahg9-Ed.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28b9-Zph/uxz0RGyQhmQEMiXonZv0LHs\"",
		"mtime": "2026-12-30T08:22:28.185Z",
		"size": 10425,
		"path": "../public/assets/public-nuisance-litigation-Bahg9-Ed.js"
	},
	"/assets/recovery-suits-Dxz7NI0M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"208c-f42rFDj+2XYTlWdyxem70KxRqLk\"",
		"mtime": "2026-12-30T08:22:28.185Z",
		"size": 8332,
		"path": "../public/assets/recovery-suits-Dxz7NI0M.js"
	},
	"/assets/restitution-of-conjugal-rights-CaDhOOQJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fc5-6nRNOQNlf3e/FTUpNZs+5jPh9GA\"",
		"mtime": "2026-12-30T08:22:28.186Z",
		"size": 8133,
		"path": "../public/assets/restitution-of-conjugal-rights-CaDhOOQJ.js"
	},
	"/assets/Reveal-BtxNxLhg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cd-fdfaQuZNBkCz30T2VI3bC2uSYP8\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 717,
		"path": "../public/assets/Reveal-BtxNxLhg.js"
	},
	"/assets/routes-BCoakRJU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b58-YOOnXBUME0MZFNiAj14nxEyLl0w\"",
		"mtime": "2026-12-30T08:22:28.186Z",
		"size": 7e3,
		"path": "../public/assets/routes-BCoakRJU.js"
	},
	"/assets/rwa-election-matters-NMqdyGHT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e7e-lfwYY36BH1rTHxQeTeXZudhkMWY\"",
		"mtime": "2026-12-30T08:22:28.186Z",
		"size": 11902,
		"path": "../public/assets/rwa-election-matters-NMqdyGHT.js"
	},
	"/assets/SiteFooter-BYo6kH6R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e25-M8Ap7FO+6uLnPfPvEn/KushOUME\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 15909,
		"path": "../public/assets/SiteFooter-BYo6kH6R.js"
	},
	"/assets/Stagger-MhvK-tg3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ae-HAYZv1wlOdbp3/NFl/oqEOS+M3w\"",
		"mtime": "2026-12-30T08:22:28.169Z",
		"size": 430,
		"path": "../public/assets/Stagger-MhvK-tg3.js"
	},
	"/assets/succession-certificate-CA1lsMKo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1929-GgMXKotkk5GDQkfTw8wTwX6iEBc\"",
		"mtime": "2026-12-30T08:22:28.186Z",
		"size": 6441,
		"path": "../public/assets/succession-certificate-CA1lsMKo.js"
	},
	"/assets/styles-4yOkWQdK.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"173fb-cWo6pW+3G3VC0pIhxKOBhU+IRaA\"",
		"mtime": "2026-12-30T08:22:28.189Z",
		"size": 95227,
		"path": "../public/assets/styles-4yOkWQdK.css"
	},
	"/assets/white-collar-crimes-B_oSBR2D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2145-lGHOIZ4EkOEZ/X77ukaTaw3/jxA\"",
		"mtime": "2026-12-30T08:22:28.188Z",
		"size": 8517,
		"path": "../public/assets/white-collar-crimes-B_oSBR2D.js"
	},
	"/assets/trademark-registration-WXf1Mt5B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27f2-IGkzP+DeDnb95VihYtVDXwwLaew\"",
		"mtime": "2026-12-30T08:22:28.188Z",
		"size": 10226,
		"path": "../public/assets/trademark-registration-WXf1Mt5B.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_ViJLno = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_ViJLno
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
