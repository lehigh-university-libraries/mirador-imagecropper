import { ActionTypes as e, MiradorMenuButton as t, ScrollIndicatedDialogContent as n, cssNs as r, getContainerId as i, getCurrentCanvasWorld as a, getManifestTitle as o, getRequiredStatement as s, getRights as c, getViewer as l, getWindowConfig as u, getWindowViewType as d, miradorSlice as f, updateViewport as p, updateWindow as m } from "mirador";
import { createSvgIcon as h, createSvgIcon as g } from "@mui/material/utils";
import { jsx as _, jsxs as v } from "react/jsx-runtime";
import { useTranslation as y } from "react-i18next";
import b from "@mui/material/Alert";
import x from "@mui/material/Box";
import S from "@mui/material/Button";
import C from "@mui/material/ButtonGroup";
import w from "@mui/material/Dialog";
import T from "@mui/material/DialogActions";
import E from "@mui/material/DialogTitle";
import D from "@mui/material/FormControl";
import O from "@mui/material/FormControlLabel";
import k from "@mui/material/FormGroup";
import A from "@mui/material/FormLabel";
import j from "@mui/material/Link";
import M from "@mui/material/Radio";
import N from "@mui/material/RadioGroup";
import P from "@mui/material/Slider";
import { styled as F } from "@mui/material/styles";
import ee from "@mui/material/Switch";
import te from "@mui/material/TextField";
import ne from "@mui/material/Typography";
import * as I from "react";
import { PureComponent as L, createElement as re, memo as R, useCallback as z, useEffect as B, useMemo as ie, useState as V } from "react";
import ae from "@mui/material/CircularProgress";
import oe from "@mui/material/InputAdornment";
import H, { flushSync as U } from "react-dom";
import { Point as se } from "openseadragon";
//#region \0rolldown/runtime.js
var ce = Object.create, le = Object.defineProperty, ue = Object.getOwnPropertyDescriptor, de = Object.getOwnPropertyNames, fe = Object.getPrototypeOf, pe = Object.prototype.hasOwnProperty, W = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), me = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = de(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !pe.call(e, s) && s !== n && le(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = ue(t, s)) || r.enumerable
	});
	return e;
}, he = (e, t, n) => (n = e == null ? {} : ce(fe(e)), me(t || !e || !e.__esModule || !pe.call(e, "default") ? le(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), ge = g(/*#__PURE__*/ _("path", { d: "M17 15h2V7c0-1.1-.9-2-2-2H9v2h8zM7 17V1H5v4H1v2h4v10c0 1.1.9 2 2 2h10v4h2v-4h4v-2z" }), "Crop"), _e = /* @__PURE__ */ W(((e) => {
	var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
	function b(e) {
		if (typeof e == "object" && e) {
			var t = e.$$typeof;
			switch (t) {
				case n: switch (e = e.type, e) {
					case l:
					case u:
					case i:
					case o:
					case a:
					case f: return e;
					default: switch (e &&= e.$$typeof, e) {
						case c:
						case d:
						case h:
						case m:
						case s: return e;
						default: return t;
					}
				}
				case r: return t;
			}
		}
	}
	function x(e) {
		return b(e) === u;
	}
	e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
		return x(e) || b(e) === l;
	}, e.isConcurrentMode = x, e.isContextConsumer = function(e) {
		return b(e) === c;
	}, e.isContextProvider = function(e) {
		return b(e) === s;
	}, e.isElement = function(e) {
		return typeof e == "object" && !!e && e.$$typeof === n;
	}, e.isForwardRef = function(e) {
		return b(e) === d;
	}, e.isFragment = function(e) {
		return b(e) === i;
	}, e.isLazy = function(e) {
		return b(e) === h;
	}, e.isMemo = function(e) {
		return b(e) === m;
	}, e.isPortal = function(e) {
		return b(e) === r;
	}, e.isProfiler = function(e) {
		return b(e) === o;
	}, e.isStrictMode = function(e) {
		return b(e) === a;
	}, e.isSuspense = function(e) {
		return b(e) === f;
	}, e.isValidElementType = function(e) {
		return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
	}, e.typeOf = b;
})), ve = /* @__PURE__ */ W(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
		function b(e) {
			return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
		}
		function x(e) {
			if (typeof e == "object" && e) {
				var t = e.$$typeof;
				switch (t) {
					case n:
						var p = e.type;
						switch (p) {
							case l:
							case u:
							case i:
							case o:
							case a:
							case f: return p;
							default:
								var g = p && p.$$typeof;
								switch (g) {
									case c:
									case d:
									case h:
									case m:
									case s: return g;
									default: return t;
								}
						}
					case r: return t;
				}
			}
		}
		var S = l, C = u, w = c, T = s, E = n, D = d, O = i, k = h, A = m, j = r, M = o, N = a, P = f, F = !1;
		function ee(e) {
			return F || (F = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), te(e) || x(e) === l;
		}
		function te(e) {
			return x(e) === u;
		}
		function ne(e) {
			return x(e) === c;
		}
		function I(e) {
			return x(e) === s;
		}
		function L(e) {
			return typeof e == "object" && !!e && e.$$typeof === n;
		}
		function re(e) {
			return x(e) === d;
		}
		function R(e) {
			return x(e) === i;
		}
		function z(e) {
			return x(e) === h;
		}
		function B(e) {
			return x(e) === m;
		}
		function ie(e) {
			return x(e) === r;
		}
		function V(e) {
			return x(e) === o;
		}
		function ae(e) {
			return x(e) === a;
		}
		function oe(e) {
			return x(e) === f;
		}
		e.AsyncMode = S, e.ConcurrentMode = C, e.ContextConsumer = w, e.ContextProvider = T, e.Element = E, e.ForwardRef = D, e.Fragment = O, e.Lazy = k, e.Memo = A, e.Portal = j, e.Profiler = M, e.StrictMode = N, e.Suspense = P, e.isAsyncMode = ee, e.isConcurrentMode = te, e.isContextConsumer = ne, e.isContextProvider = I, e.isElement = L, e.isForwardRef = re, e.isFragment = R, e.isLazy = z, e.isMemo = B, e.isPortal = ie, e.isProfiler = V, e.isStrictMode = ae, e.isSuspense = oe, e.isValidElementType = b, e.typeOf = x;
	})();
})), ye = /* @__PURE__ */ W(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? _e() : ve();
})), be = /* @__PURE__ */ W(((e, t) => {
	var n = Object.getOwnPropertySymbols, r = Object.prototype.hasOwnProperty, i = Object.prototype.propertyIsEnumerable;
	function a(e) {
		if (e == null) throw TypeError("Object.assign cannot be called with null or undefined");
		return Object(e);
	}
	function o() {
		try {
			if (!Object.assign) return !1;
			var e = /* @__PURE__ */ new String("abc");
			if (e[5] = "de", Object.getOwnPropertyNames(e)[0] === "5") return !1;
			for (var t = {}, n = 0; n < 10; n++) t["_" + String.fromCharCode(n)] = n;
			if (Object.getOwnPropertyNames(t).map(function(e) {
				return t[e];
			}).join("") !== "0123456789") return !1;
			var r = {};
			return "abcdefghijklmnopqrst".split("").forEach(function(e) {
				r[e] = e;
			}), Object.keys(Object.assign({}, r)).join("") === "abcdefghijklmnopqrst";
		} catch {
			return !1;
		}
	}
	t.exports = o() ? Object.assign : function(e, t) {
		for (var o, s = a(e), c, l = 1; l < arguments.length; l++) {
			for (var u in o = Object(arguments[l]), o) r.call(o, u) && (s[u] = o[u]);
			if (n) {
				c = n(o);
				for (var d = 0; d < c.length; d++) i.call(o, c[d]) && (s[c[d]] = o[c[d]]);
			}
		}
		return s;
	};
})), xe = /* @__PURE__ */ W(((e, t) => {
	t.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
})), Se = /* @__PURE__ */ W(((e, t) => {
	t.exports = Function.call.bind(Object.prototype.hasOwnProperty);
})), Ce = /* @__PURE__ */ W(((e, t) => {
	var n = function() {};
	if (process.env.NODE_ENV !== "production") {
		var r = xe(), i = {}, a = Se();
		n = function(e) {
			var t = "Warning: " + e;
			typeof console < "u" && console.error(t);
			try {
				throw Error(t);
			} catch {}
		};
	}
	function o(e, t, o, s, c) {
		if (process.env.NODE_ENV !== "production") {
			for (var l in e) if (a(e, l)) {
				var u;
				try {
					if (typeof e[l] != "function") {
						var d = Error((s || "React class") + ": " + o + " type `" + l + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[l] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
						throw d.name = "Invariant Violation", d;
					}
					u = e[l](t, l, s, o, null, r);
				} catch (e) {
					u = e;
				}
				if (u && !(u instanceof Error) && n((s || "React class") + ": type specification of " + o + " `" + l + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof u + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."), u instanceof Error && !(u.message in i)) {
					i[u.message] = !0;
					var f = c ? c() : "";
					n("Failed " + o + " type: " + u.message + (f ?? ""));
				}
			}
		}
	}
	o.resetWarningCache = function() {
		process.env.NODE_ENV !== "production" && (i = {});
	}, t.exports = o;
})), we = /* @__PURE__ */ W(((e, t) => {
	var n = ye(), r = be(), i = xe(), a = Se(), o = Ce(), s = function() {};
	process.env.NODE_ENV !== "production" && (s = function(e) {
		var t = "Warning: " + e;
		typeof console < "u" && console.error(t);
		try {
			throw Error(t);
		} catch {}
	});
	function c() {
		return null;
	}
	t.exports = function(e, t) {
		var l = typeof Symbol == "function" && Symbol.iterator, u = "@@iterator";
		function d(e) {
			var t = e && (l && e[l] || e[u]);
			if (typeof t == "function") return t;
		}
		var f = "<<anonymous>>", p = {
			array: _("array"),
			bigint: _("bigint"),
			bool: _("boolean"),
			func: _("function"),
			number: _("number"),
			object: _("object"),
			string: _("string"),
			symbol: _("symbol"),
			any: v(),
			arrayOf: y,
			element: b(),
			elementType: x(),
			instanceOf: S,
			node: E(),
			objectOf: w,
			oneOf: C,
			oneOfType: T,
			shape: O,
			exact: k
		};
		function m(e, t) {
			return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
		}
		function h(e, t) {
			this.message = e, this.data = t && typeof t == "object" ? t : {}, this.stack = "";
		}
		h.prototype = Error.prototype;
		function g(e) {
			if (process.env.NODE_ENV !== "production") var n = {}, r = 0;
			function a(a, o, c, l, u, d, p) {
				if (l ||= f, d ||= c, p !== i) {
					if (t) {
						var m = /* @__PURE__ */ Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types");
						throw m.name = "Invariant Violation", m;
					}
					if (process.env.NODE_ENV !== "production" && typeof console < "u") {
						var g = l + ":" + c;
						!n[g] && r < 3 && (s("You are manually calling a React.PropTypes validation function for the `" + d + "` prop on `" + l + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."), n[g] = !0, r++);
					}
				}
				return o[c] == null ? a ? o[c] === null ? new h("The " + u + " `" + d + "` is marked as required " + ("in `" + l + "`, but its value is `null`.")) : new h("The " + u + " `" + d + "` is marked as required in " + ("`" + l + "`, but its value is `undefined`.")) : null : e(o, c, l, u, d);
			}
			var o = a.bind(null, !1);
			return o.isRequired = a.bind(null, !0), o;
		}
		function _(e) {
			function t(t, n, r, i, a, o) {
				var s = t[n];
				if (M(s) !== e) {
					var c = N(s);
					return new h("Invalid " + i + " `" + a + "` of type " + ("`" + c + "` supplied to `" + r + "`, expected ") + ("`" + e + "`."), { expectedType: e });
				}
				return null;
			}
			return g(t);
		}
		function v() {
			return g(c);
		}
		function y(e) {
			function t(t, n, r, a, o) {
				if (typeof e != "function") return new h("Property `" + o + "` of component `" + r + "` has invalid PropType notation inside arrayOf.");
				var s = t[n];
				if (!Array.isArray(s)) {
					var c = M(s);
					return new h("Invalid " + a + " `" + o + "` of type " + ("`" + c + "` supplied to `" + r + "`, expected an array."));
				}
				for (var l = 0; l < s.length; l++) {
					var u = e(s, l, r, a, o + "[" + l + "]", i);
					if (u instanceof Error) return u;
				}
				return null;
			}
			return g(t);
		}
		function b() {
			function t(t, n, r, i, a) {
				var o = t[n];
				if (!e(o)) {
					var s = M(o);
					return new h("Invalid " + i + " `" + a + "` of type " + ("`" + s + "` supplied to `" + r + "`, expected a single ReactElement."));
				}
				return null;
			}
			return g(t);
		}
		function x() {
			function e(e, t, r, i, a) {
				var o = e[t];
				if (!n.isValidElementType(o)) {
					var s = M(o);
					return new h("Invalid " + i + " `" + a + "` of type " + ("`" + s + "` supplied to `" + r + "`, expected a single ReactElement type."));
				}
				return null;
			}
			return g(e);
		}
		function S(e) {
			function t(t, n, r, i, a) {
				if (!(t[n] instanceof e)) {
					var o = e.name || f, s = F(t[n]);
					return new h("Invalid " + i + " `" + a + "` of type " + ("`" + s + "` supplied to `" + r + "`, expected ") + ("instance of `" + o + "`."));
				}
				return null;
			}
			return g(t);
		}
		function C(e) {
			if (!Array.isArray(e)) return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? s("Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z]).") : s("Invalid argument supplied to oneOf, expected an array.")), c;
			function t(t, n, r, i, a) {
				for (var o = t[n], s = 0; s < e.length; s++) if (m(o, e[s])) return null;
				var c = JSON.stringify(e, function(e, t) {
					return N(t) === "symbol" ? String(t) : t;
				});
				return new h("Invalid " + i + " `" + a + "` of value `" + String(o) + "` " + ("supplied to `" + r + "`, expected one of " + c + "."));
			}
			return g(t);
		}
		function w(e) {
			function t(t, n, r, o, s) {
				if (typeof e != "function") return new h("Property `" + s + "` of component `" + r + "` has invalid PropType notation inside objectOf.");
				var c = t[n], l = M(c);
				if (l !== "object") return new h("Invalid " + o + " `" + s + "` of type " + ("`" + l + "` supplied to `" + r + "`, expected an object."));
				for (var u in c) if (a(c, u)) {
					var d = e(c, u, r, o, s + "." + u, i);
					if (d instanceof Error) return d;
				}
				return null;
			}
			return g(t);
		}
		function T(e) {
			if (!Array.isArray(e)) return process.env.NODE_ENV !== "production" && s("Invalid argument supplied to oneOfType, expected an instance of array."), c;
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				if (typeof n != "function") return s("Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + P(n) + " at index " + t + "."), c;
			}
			function r(t, n, r, o, s) {
				for (var c = [], l = 0; l < e.length; l++) {
					var u = e[l], d = u(t, n, r, o, s, i);
					if (d == null) return null;
					d.data && a(d.data, "expectedType") && c.push(d.data.expectedType);
				}
				var f = c.length > 0 ? ", expected one of type [" + c.join(", ") + "]" : "";
				return new h("Invalid " + o + " `" + s + "` supplied to " + ("`" + r + "`" + f + "."));
			}
			return g(r);
		}
		function E() {
			function e(e, t, n, r, i) {
				return A(e[t]) ? null : new h("Invalid " + r + " `" + i + "` supplied to " + ("`" + n + "`, expected a ReactNode."));
			}
			return g(e);
		}
		function D(e, t, n, r, i) {
			return new h((e || "React class") + ": " + t + " type `" + n + "." + r + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + i + "`.");
		}
		function O(e) {
			function t(t, n, r, a, o) {
				var s = t[n], c = M(s);
				if (c !== "object") return new h("Invalid " + a + " `" + o + "` of type `" + c + "` " + ("supplied to `" + r + "`, expected `object`."));
				for (var l in e) {
					var u = e[l];
					if (typeof u != "function") return D(r, a, o, l, N(u));
					var d = u(s, l, r, a, o + "." + l, i);
					if (d) return d;
				}
				return null;
			}
			return g(t);
		}
		function k(e) {
			function t(t, n, o, s, c) {
				var l = t[n], u = M(l);
				if (u !== "object") return new h("Invalid " + s + " `" + c + "` of type `" + u + "` " + ("supplied to `" + o + "`, expected `object`."));
				for (var d in r({}, t[n], e)) {
					var f = e[d];
					if (a(e, d) && typeof f != "function") return D(o, s, c, d, N(f));
					if (!f) return new h("Invalid " + s + " `" + c + "` key `" + d + "` supplied to `" + o + "`.\nBad object: " + JSON.stringify(t[n], null, "  ") + "\nValid keys: " + JSON.stringify(Object.keys(e), null, "  "));
					var p = f(l, d, o, s, c + "." + d, i);
					if (p) return p;
				}
				return null;
			}
			return g(t);
		}
		function A(t) {
			switch (typeof t) {
				case "number":
				case "string":
				case "undefined": return !0;
				case "boolean": return !t;
				case "object":
					if (Array.isArray(t)) return t.every(A);
					if (t === null || e(t)) return !0;
					var n = d(t);
					if (n) {
						var r = n.call(t), i;
						if (n !== t.entries) {
							for (; !(i = r.next()).done;) if (!A(i.value)) return !1;
						} else for (; !(i = r.next()).done;) {
							var a = i.value;
							if (a && !A(a[1])) return !1;
						}
					} else return !1;
					return !0;
				default: return !1;
			}
		}
		function j(e, t) {
			return e === "symbol" ? !0 : t ? t["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && t instanceof Symbol : !1;
		}
		function M(e) {
			var t = typeof e;
			return Array.isArray(e) ? "array" : e instanceof RegExp ? "object" : j(t, e) ? "symbol" : t;
		}
		function N(e) {
			if (e == null) return "" + e;
			var t = M(e);
			if (t === "object") {
				if (e instanceof Date) return "date";
				if (e instanceof RegExp) return "regexp";
			}
			return t;
		}
		function P(e) {
			var t = N(e);
			switch (t) {
				case "array":
				case "object": return "an " + t;
				case "boolean":
				case "date":
				case "regexp": return "a " + t;
				default: return t;
			}
		}
		function F(e) {
			return !e.constructor || !e.constructor.name ? f : e.constructor.name;
		}
		return p.checkPropTypes = o, p.resetWarningCache = o.resetWarningCache, p.PropTypes = p, p;
	};
})), Te = /* @__PURE__ */ W(((e, t) => {
	var n = xe();
	function r() {}
	function i() {}
	i.resetWarningCache = r, t.exports = function() {
		function e(e, t, r, i, a, o) {
			if (o !== n) {
				var s = /* @__PURE__ */ Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
				throw s.name = "Invariant Violation", s;
			}
		}
		e.isRequired = e;
		function t() {
			return e;
		}
		var a = {
			array: e,
			bigint: e,
			bool: e,
			func: e,
			number: e,
			object: e,
			string: e,
			symbol: e,
			any: e,
			arrayOf: t,
			element: e,
			elementType: e,
			instanceOf: t,
			node: e,
			objectOf: t,
			oneOf: t,
			oneOfType: t,
			shape: t,
			exact: t,
			checkPropTypes: i,
			resetWarningCache: r
		};
		return a.PropTypes = a, a;
	};
})), G = /* @__PURE__ */ he((/* @__PURE__ */ W(((e, t) => {
	if (process.env.NODE_ENV !== "production") {
		var n = ye();
		t.exports = we()(n.isElement, !0);
	} else t.exports = Te()();
})))()), Ee = (e) => {
	if (!e.length) return null;
	let t = e.shift();
	return e.reduce((e, t) => `${e}, ${t.values.join(", ")}`, t.values.join(", "));
}, De = (e, t) => {
	let n = new URL("/sharer/sharer.php", "https://www.facebook.com");
	return n.searchParams.set("title", e), n.searchParams.set("u", t), n.toString();
}, Oe = (e, t, n) => {
	let r = new URL("/pin/create/bookmarklet", "https://pinterest.com");
	return r.searchParams.set("description", e), r.searchParams.set("url", t), r.searchParams.set("media", n), r.toString();
}, ke = (e, t) => {
	let n = new URL("/intent/post", "https://x.com");
	return n.searchParams.set("text", e.length > 60 ? `${e.substring(0, 60)}...` : e), n.searchParams.set("url", t), n.searchParams.set("hashtags", "iiif"), n.toString();
}, Ae = (e, t, n, r, i) => {
	let a = n;
	switch (e && (a += ` (${e})`), r) {
		case "envelope": return `mailto:?subject=${a}&body=${a}: ${t}`;
		case "facebook": return De(a, t);
		case "pinterest": return Oe(a, t, i);
		case "whatsapp": return `whatsapp://send?text=${a}: ${t}`;
		case "x": return ke(a, t);
		default: return null;
	}
}, je = ["single", "book"], Me = (e) => je.includes(e), Ne = ({ config: e, updateConfig: n, viewType: r }) => {
	let { active: i, enabled: a } = e, { t: o } = y();
	return !a || !Me(r) ? null : /* @__PURE__ */ _(t, {
		"aria-expanded": i,
		"aria-haspopup": !0,
		"aria-label": o(i ? "imageCropper.deactivate" : "imageCropper.activate"),
		color: i ? "primary" : "default",
		onClick: () => n({
			...e,
			active: !i
		}),
		children: /* @__PURE__ */ _(ge, {})
	});
};
Ne.propTypes = {
	config: G.default.shape({
		active: G.default.bool.isRequired,
		enabled: G.default.bool.isRequired
	}).isRequired,
	updateConfig: G.default.func.isRequired,
	viewType: G.default.string.isRequired
};
//#endregion
//#region node_modules/mui-image/es/Image.js
var Pe = [
	"src",
	"style",
	"wrapperStyle",
	"iconWrapperStyle",
	"onLoad",
	"onError",
	"alt",
	"height",
	"width",
	"position",
	"fit",
	"showLoading",
	"errorIcon",
	"shift",
	"distance",
	"shiftDuration",
	"bgColor",
	"duration",
	"easing",
	"className",
	"wrapperClassName",
	"iconWrapperClassName"
];
function Fe() {
	return Fe = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Fe.apply(this, arguments);
}
function Ie(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], !(t.indexOf(i) >= 0) && (n[i] = e[i]);
	return n;
}
var Le = h(/*#__PURE__*/ I.createElement("path", { d: "M21 5v6.59l-2.29-2.3c-.39-.39-1.03-.39-1.42 0L14 12.59 10.71 9.3a.9959.9959 0 0 0-1.41 0L6 12.59 3 9.58V5c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2zm-3 6.42 3 3.01V19c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2v-6.58l2.29 2.29c.39.39 1.02.39 1.41 0l3.3-3.3 3.29 3.29c.39.39 1.02.39 1.41 0l3.3-3.28z" }), "BrokenImageIcon"), Re = F("img")({ "@keyframes materialize": {
	"0%": { filter: "saturate(20%) contrast(50%) brightness(120%)" },
	"75%": { filter: "saturate(60%) contrast(100%) brightness(100%)" },
	"100%": { filter: "saturate(100%) contrast(100%) brightness(100%)" }
} });
function ze(e) {
	var t, n = e.src, r = e.style, i = e.wrapperStyle, a = e.iconWrapperStyle, o = e.onLoad, s = e.onError, c = e.alt, l = c === void 0 ? "" : c, u = e.height, d = u === void 0 ? "100%" : u, f = e.width, p = f === void 0 ? "100%" : f, m = e.position, h = m === void 0 ? "relative" : m, g = e.fit, _ = g === void 0 ? "cover" : g, v = e.showLoading, y = v !== void 0 && v, b = e.errorIcon, x = b === void 0 || b, S = e.shift, C = S !== void 0 && S, w = e.distance, T = w === void 0 ? 100 : w, E = e.shiftDuration, D = E === void 0 ? null : E, O = e.bgColor, k = O === void 0 ? "inherit" : O, A = e.duration, j = A === void 0 ? 3e3 : A, M = e.easing, N = M === void 0 ? "cubic-bezier(0.7, 0, 0.6, 1)" : M, P = e.className, F = P === void 0 ? "" : P, ee = e.wrapperClassName, te = ee === void 0 ? "" : ee, ne = e.iconWrapperClassName, L = ne === void 0 ? "" : ne, re = Ie(e, Pe), R = I.useState(!1), z = R[0], B = R[1], ie = I.useState(!1), V = ie[0], oe = ie[1];
	function H() {
		B(!0), oe(!1), o && o();
	}
	function U() {
		oe(!0), B(!1), s && s();
	}
	var se = (t = {}, t[C] = z ? 0 : T, t), ce = {
		root: Fe({
			width: p,
			height: d,
			display: "flex",
			justifyContent: "center",
			alignItems: "center",
			backgroundColor: k
		}, i),
		image: Fe({
			position: h,
			width: "100%",
			height: "100%",
			objectFit: _,
			transitionProperty: (C ? C + ", " : "") + "opacity",
			transitionDuration: (C ? (D || j * .3) + "ms, " : "") + j / 2 + "ms",
			transitionTimingFunction: N,
			opacity: +!!z,
			animation: z ? "materialize " + j + "ms 1 " + N : ""
		}, !!C && se, r),
		icons: Fe({
			width: "100%",
			marginLeft: "-100%",
			display: "flex",
			justifyContent: "center",
			alignItems: "center",
			opacity: +!z
		}, a)
	}, le = typeof x != "boolean" && x || /*#__PURE__*/ I.createElement(Le, { style: {
		fontSize: 56,
		color: "#bdbdbd"
	} }), ue = typeof y != "boolean" && y || /*#__PURE__*/ I.createElement(ae, {
		size: 56,
		thickness: 6
	});
	return /*#__PURE__*/ I.createElement("div", {
		style: ce.root,
		className: "mui-image-wrapper " + te
	}, /*#__PURE__*/ I.createElement(Re, Fe({
		src: n,
		alt: l,
		style: ce.image,
		className: "mui-image-img " + F,
		onLoad: H,
		onError: U
	}, re)), (!!y || !!x) && /*#__PURE__*/ I.createElement("div", {
		style: ce.icons,
		className: "mui-image-iconWrapper " + L
	}, !!x && V && le, !!y && !V && !z && ue));
}
ze.propTypes = process.env.NODE_ENV === "production" ? {} : {
	src: G.default.string.isRequired,
	alt: G.default.string,
	height: G.default.oneOfType([G.default.number, G.default.string]),
	width: G.default.oneOfType([G.default.number, G.default.string]),
	style: G.default.object,
	className: G.default.string,
	showLoading: G.default.oneOfType([G.default.bool, G.default.node]),
	errorIcon: G.default.oneOfType([G.default.bool, G.default.node]),
	shift: G.default.oneOf([
		!1,
		null,
		"top",
		"bottom",
		"left",
		"right"
	]),
	distance: G.default.oneOfType([G.default.number, G.default.string]),
	shiftDuration: G.default.number,
	bgColor: G.default.string,
	wrapperStyle: G.default.object,
	iconWrapperStyle: G.default.object,
	wrapperClassName: G.default.string,
	iconWrapperClassName: G.default.string,
	duration: G.default.number,
	easing: G.default.string,
	onLoad: G.default.func,
	onError: G.default.func,
	position: G.default.oneOf([
		"static",
		"relative",
		"absolute",
		"fixed",
		"sticky",
		"inherit",
		"initial",
		"revert",
		"unset"
	]),
	fit: G.default.oneOf([
		"contain",
		"cover",
		"fill",
		"none",
		"scale-down",
		"inherit",
		"initial",
		"revert",
		"unset"
	])
};
//#endregion
//#region node_modules/mui-image/es/index.js
var Be = ze, Ve = g(/*#__PURE__*/ _("path", { d: "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm-1 4 6 6v10c0 1.1-.9 2-2 2H7.99C6.89 23 6 22.1 6 21l.01-14c0-1.1.89-2 1.99-2zm-1 7h5.5L14 6.5z" }), "FileCopy"), He = ({ onCopy: e, supported: n }) => {
	let { t: r } = y();
	return n ? /* @__PURE__ */ _(oe, {
		position: "end",
		children: /* @__PURE__ */ _(t, {
			"aria-label": r("imageCropper.copyToClipboard"),
			edge: "end",
			onClick: e,
			children: /* @__PURE__ */ _(Ve, { fontSize: "small" })
		})
	}) : null;
};
He.propTypes = {
	onCopy: G.default.func.isRequired,
	supported: G.default.bool.isRequired
};
//#endregion
//#region src/components/dialog/RightsInformation.jsx
var Ue = ({ rights: e }) => {
	let { t } = y();
	return e.length ? /* @__PURE__ */ v(b, {
		severity: "warning",
		sx: { mt: 2 },
		children: [/* @__PURE__ */ v("span", { children: [t("imageCropper.noteRights", { count: e.length }), ": "] }), e.length === 1 ? /* @__PURE__ */ _(j, {
			href: e[0],
			rel: "noopener",
			target: "_blank",
			children: e[0]
		}) : /* @__PURE__ */ _("ul", { children: e.map((e) => /* @__PURE__ */ _("li", { children: /* @__PURE__ */ _(j, {
			href: e,
			rel: "noopener",
			target: "_blank",
			children: e
		}) }, e)) })]
	}) : null;
};
Ue.propTypes = { rights: G.default.arrayOf(G.default.string).isRequired };
//#endregion
//#region node_modules/@mui/icons-material/esm/Facebook.js
var We = g(/*#__PURE__*/ _("path", { d: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m13 2h-2.5A3.5 3.5 0 0 0 12 8.5V11h-2v3h2v7h3v-7h3v-3h-3V9a1 1 0 0 1 1-1h2V5z" }), "Facebook"), Ge = {
	envelope: g(/*#__PURE__*/ _("path", { d: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z" }), "Mail"),
	facebook: We,
	pinterest: g(/*#__PURE__*/ _("path", { d: "M9.04 21.54c.96.29 1.93.46 2.96.46a10 10 0 0 0 10-10A10 10 0 0 0 12 2 10 10 0 0 0 2 12c0 4.25 2.67 7.9 6.44 9.34-.09-.78-.18-2.07 0-2.96l1.15-4.94s-.29-.58-.29-1.5c0-1.38.86-2.41 1.84-2.41.86 0 1.26.63 1.26 1.44 0 .86-.57 2.09-.86 3.27-.17.98.52 1.84 1.52 1.84 1.78 0 3.16-1.9 3.16-4.58 0-2.4-1.72-4.04-4.19-4.04-2.82 0-4.48 2.1-4.48 4.31 0 .86.28 1.73.74 2.3.09.06.09.14.06.29l-.29 1.09c0 .17-.11.23-.28.11-1.28-.56-2.02-2.38-2.02-3.85 0-3.16 2.24-6.03 6.56-6.03 3.44 0 6.12 2.47 6.12 5.75 0 3.44-2.13 6.2-5.18 6.2-.97 0-1.92-.52-2.26-1.13l-.67 2.37c-.23.86-.86 2.01-1.29 2.7v-.03z" }), "Pinterest"),
	whatsapp: g(/*#__PURE__*/ _("path", { d: "M16.75 13.96c.25.13.41.2.46.3.06.11.04.61-.21 1.18-.2.56-1.24 1.1-1.7 1.12-.46.02-.47.36-2.96-.73-2.49-1.09-3.99-3.75-4.11-3.92-.12-.17-.96-1.38-.92-2.61.05-1.22.69-1.8.95-2.04.24-.26.51-.29.68-.26h.47c.15 0 .36-.06.55.45l.69 1.87c.06.13.1.28.01.44l-.27.41-.39.42c-.12.12-.26.25-.12.5.12.26.62 1.09 1.32 1.78.91.88 1.71 1.17 1.95 1.3.24.14.39.12.54-.04l.81-.94c.19-.25.35-.19.58-.11l1.67.88M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10c-1.97 0-3.8-.57-5.35-1.55L2 22l1.55-4.65A9.969 9.969 0 0 1 2 12 10 10 0 0 1 12 2m0 2a8 8 0 0 0-8 8c0 1.72.54 3.31 1.46 4.61L4.5 19.5l2.89-.96A7.95 7.95 0 0 0 12 20a8 8 0 0 0 8-8 8 8 0 0 0-8-8z" }), "WhatsApp"),
	x: g(/*#__PURE__*/ _("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" }), "X")
}, Ke = ({ attribution: e, imageUrl: n, label: r, provider: i, thumbnailUrl: a, title: o }) => {
	let s = Ae(e, n, r, i, a), c = Ge[i];
	return /* @__PURE__ */ _(t, {
		"aria-label": o,
		href: s,
		rel: "noopener",
		target: "_blank",
		children: /* @__PURE__ */ _(c, {})
	});
};
Ke.propTypes = {
	attribution: G.default.string,
	imageUrl: G.default.string.isRequired,
	label: G.default.string.isRequired,
	provider: G.default.string.isRequired,
	thumbnailUrl: G.default.string.isRequired,
	title: G.default.string.isRequired
};
//#endregion
//#region src/components/CroppingDialog.jsx
var qe = ({ x: e, y: t, w: n, h: r }, i, a, o) => ({
	x: parseFloat((e / i * 100).toFixed(o)),
	y: parseFloat((t / a * 100).toFixed(o)),
	w: parseFloat((n / i * 100).toFixed(o)),
	h: parseFloat((r / a * 100).toFixed(o))
}), Je = "clipboard" in navigator, Ye = F(Be)(({ theme: e }) => ({
	marginBottom: e.spacing(1),
	marginTop: e.spacing(1)
})), Xe = ({ config: e, containerId: t, canvases: i, croppingRegion: { canvasId: a, imageCoordinates: o }, label: s = "", requiredStatement: c = [], rights: l = [], updateConfig: u, viewType: d }) => {
	let { active: f, dialogOpen: p, enabled: m, roundingPrecision: h, showRightsInformation: g } = e, [F, I] = V(!1), [L, re] = V(!1), [R, z] = V("default"), [B, ie] = V(0), [ae, oe] = V(100), { t: H } = y();
	if (!m || !f || !p || !Me(d) || !o) return null;
	let U = i.find((e) => e.id === a), se = U?.imageServiceIds?.[0];
	if (!se) return null;
	let ce = () => u({
		...e,
		dialogOpen: !1
	}), le = Ee(c), { x: ue, y: de, w: fe, h: pe } = qe(o, U.getWidth(), U.getHeight(), h), W = `pct:${ue},${de},${fe},${pe}`, me = L ? "!" : "", he = `${se}/${W}/pct:${ae}/${me}${B}/${R}.jpg`, ge = (e) => `${se}/${W}/${e},/${me}${B}/${R}.jpg`, _e = 1;
	return o.h > 0 && [0, 180].includes(B) ? _e = o.w / o.h : o.w > 0 && [90, 270].includes(B) && (_e = o.h / o.w), /* @__PURE__ */ v(w, {
		container: document.querySelector(`#${t} .${r("viewer")}`),
		fullWidth: !0,
		maxWidth: "sm",
		onClose: ce,
		open: p,
		scroll: "paper",
		children: [
			/* @__PURE__ */ _(E, {
				component: "h4",
				children: /* @__PURE__ */ _(x, {
					fontWeight: "fontWeightBold",
					children: H("imageCropper.shareLinkToSelectedRegion")
				})
			}),
			/* @__PURE__ */ v(n, {
				dividers: !0,
				children: [
					F && /* @__PURE__ */ _(b, {
						closeText: H("imageCropper.close"),
						onClose: () => I(!1),
						severity: "success",
						sx: { mb: 1 },
						children: H("imageCropper.copiedToClipboard")
					}),
					/* @__PURE__ */ _(te, {
						fullWidth: !0,
						InputProps: {
							endAdornment: /* @__PURE__ */ _(He, {
								onCopy: () => {
									navigator.clipboard.writeText(he), I(!0), setTimeout(() => I(!1), 3e3);
								},
								supported: Je
							}),
							readOnly: !0
						},
						size: "small",
						value: he,
						variant: "outlined"
					}),
					/* @__PURE__ */ _(ne, {
						sx: {
							mb: 1,
							mt: 1
						},
						variant: "h5",
						children: H("imageCropper.options")
					}),
					/* @__PURE__ */ v(D, {
						component: "fieldset",
						fullWidth: !0,
						children: [/* @__PURE__ */ v(A, {
							component: "legend",
							sx: {
								display: "flex",
								justifyContent: "space-between",
								width: "100%"
							},
							children: [
								H("imageCropper.size"),
								" ",
								/* @__PURE__ */ v("span", { children: [ae, "%"] })
							]
						}), /* @__PURE__ */ _(P, {
							min: 1,
							onChange: (e, t) => oe(t),
							value: ae
						})]
					}),
					/* @__PURE__ */ v(D, {
						component: "fieldset",
						children: [/* @__PURE__ */ _(A, {
							component: "legend",
							children: H("imageCropper.rotation")
						}), /* @__PURE__ */ _(N, {
							"aria-label": H("imageCropper.rotation"),
							name: "rotation",
							onChange: (e) => ie(parseInt(e.target.value, 10)),
							row: !0,
							value: B,
							children: [
								0,
								90,
								180,
								270
							].map((e) => /* @__PURE__ */ _(O, {
								control: /* @__PURE__ */ _(M, {}),
								label: `${e}°`,
								value: e
							}, `${e}°`))
						})]
					}),
					/* @__PURE__ */ v(D, {
						component: "fieldset",
						fullWidth: !0,
						children: [/* @__PURE__ */ _(A, {
							component: "legend",
							children: H("imageCropper.reflection")
						}), /* @__PURE__ */ _(k, {
							row: !0,
							children: /* @__PURE__ */ _(O, {
								control: /* @__PURE__ */ _(ee, {
									checked: L,
									color: "primary",
									onChange: (e) => re(e.target.checked)
								}),
								label: H("imageCropper.mirror")
							})
						})]
					}),
					/* @__PURE__ */ v(D, {
						component: "fieldset",
						children: [/* @__PURE__ */ _(A, {
							component: "legend",
							children: H("imageCropper.quality.label")
						}), /* @__PURE__ */ _(N, {
							"aria-label": H("imageCropper.quality.label"),
							name: "quality",
							onChange: (e) => z(e.target.value),
							row: !0,
							value: R,
							children: [
								"default",
								"color",
								"gray",
								"bitonal"
							].map((e) => /* @__PURE__ */ _(O, {
								control: /* @__PURE__ */ _(M, {}),
								label: H(`imageCropper.quality.${e}`),
								value: e
							}, e))
						})]
					}),
					/* @__PURE__ */ _(ne, {
						sx: { mb: 1 },
						variant: "h5",
						children: H("imageCropper.preview.label")
					}),
					/* @__PURE__ */ _(j, {
						href: he,
						rel: "noopener",
						sx: (e) => ({ fontFamily: e.typography.fontFamily ?? "sans-serif" }),
						target: "_blank",
						children: H("imageCropper.preview.link")
					}),
					/* @__PURE__ */ _(Ye, {
						aspectRatio: _e,
						color: "transparent",
						src: ge(500)
					}),
					g && /* @__PURE__ */ _(Ue, { rights: l })
				]
			}),
			/* @__PURE__ */ v(T, {
				sx: {
					flexWrap: "wrap",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ _(C, {
					sx: { flexWrap: "wrap" },
					children: [
						"envelope",
						"facebook",
						"pinterest",
						"x",
						"whatsapp"
					].map((e) => /* @__PURE__ */ _(Ke, {
						attribution: le,
						imageUrl: he,
						label: s,
						provider: e,
						thumbnailUrl: ge(250),
						title: H(`imageCropper.share.${e}`)
					}, e))
				}), /* @__PURE__ */ _(S, {
					color: "primary",
					onClick: ce,
					children: H("imageCropper.close")
				})]
			})
		]
	});
};
Xe.propTypes = {
	config: G.default.shape({
		active: G.default.bool.isRequired,
		dialogOpen: G.default.bool.isRequired,
		enabled: G.default.bool.isRequired,
		roundingPrecision: G.default.number.isRequired,
		showRightsInformation: G.default.bool.isRequired
	}).isRequired,
	containerId: G.default.string.isRequired,
	canvases: G.default.arrayOf(G.default.shape({
		getHeight: G.default.func.isRequired,
		getWidth: G.default.func.isRequired,
		id: G.default.string.isRequired,
		imageServiceIds: G.default.arrayOf(G.default.string).isRequired
	})).isRequired,
	croppingRegion: G.default.shape({
		canvasId: G.default.string,
		imageCoordinates: G.default.shape({
			x: G.default.number,
			y: G.default.number,
			w: G.default.number,
			h: G.default.number
		})
	}).isRequired,
	label: G.default.string,
	requiredStatement: G.default.arrayOf(G.default.shape({ values: G.default.arrayOf(G.default.string) })),
	rights: G.default.arrayOf(G.default.string),
	updateConfig: G.default.func.isRequired,
	viewType: G.default.string.isRequired
};
//#endregion
//#region node_modules/@mui/icons-material/esm/Share.js
var Ze = g(/*#__PURE__*/ _("path", { d: "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92" }), "Share");
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function Qe(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Qe(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function $e() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Qe(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/react-draggable/build/cjs/chunk-ACOTSM7X.mjs
function et(e, t) {
	for (let n = 0, r = e.length; n < r; n++) if (t.apply(t, [
		e[n],
		n,
		e
	])) return e[n];
}
function tt(e) {
	return typeof e == "function" || Object.prototype.toString.call(e) === "[object Function]";
}
function nt(e) {
	return typeof e == "number" && !isNaN(e);
}
function K(e) {
	return parseInt(e, 10);
}
function rt(e, t, n) {
	if (e[t]) return /* @__PURE__ */ Error(`Invalid prop ${t} passed to ${n} - do not set this, set it on the child.`);
}
var it = [
	"Moz",
	"Webkit",
	"O",
	"ms"
];
function at(e = "transform") {
	if (typeof window > "u") return "";
	let t = window.document?.documentElement?.style;
	if (!t || e in t) return "";
	for (let n = 0; n < it.length; n++) if (ot(e, it[n]) in t) return it[n];
	return "";
}
function ot(e, t) {
	return t ? `${t}${st(e)}` : e;
}
function st(e) {
	let t = "", n = !0;
	for (let r = 0; r < e.length; r++) n ? (t += e[r].toUpperCase(), n = !1) : e[r] === "-" ? n = !0 : t += e[r];
	return t;
}
var ct = at(), lt = "";
function ut(e, t) {
	lt ||= et([
		"matches",
		"webkitMatchesSelector",
		"mozMatchesSelector",
		"msMatchesSelector",
		"oMatchesSelector"
	], function(t) {
		return tt(e[t]);
	}) ?? "";
	let n = e[lt];
	return tt(n) ? !!n.call(e, t) : !1;
}
function dt(e, t, n) {
	let r = e;
	do {
		if (ut(r, t)) return !0;
		if (r === n) return !1;
		r = r.parentNode;
	} while (r);
	return !1;
}
function ft(e, t, n, r) {
	if (!e) return;
	let i = {
		capture: !0,
		...r
	}, a = n;
	e.addEventListener ? e.addEventListener(t, a, i) : e.attachEvent ? e.attachEvent("on" + t, a) : e["on" + t] = a;
}
function q(e, t, n, r) {
	if (!e) return;
	let i = {
		capture: !0,
		...r
	}, a = n;
	e.removeEventListener ? e.removeEventListener(t, a, i) : e.detachEvent ? e.detachEvent("on" + t, a) : e["on" + t] = null;
}
function pt(e) {
	let t = e.clientHeight, n = e.ownerDocument.defaultView.getComputedStyle(e);
	return t += K(n.borderTopWidth), t += K(n.borderBottomWidth), t;
}
function mt(e) {
	let t = e.clientWidth, n = e.ownerDocument.defaultView.getComputedStyle(e);
	return t += K(n.borderLeftWidth), t += K(n.borderRightWidth), t;
}
function ht(e) {
	let t = e.clientHeight, n = e.ownerDocument.defaultView.getComputedStyle(e);
	return t -= K(n.paddingTop), t -= K(n.paddingBottom), t;
}
function gt(e) {
	let t = e.clientWidth, n = e.ownerDocument.defaultView.getComputedStyle(e);
	return t -= K(n.paddingLeft), t -= K(n.paddingRight), t;
}
function _t(e, t, n) {
	let r = t === t.ownerDocument.body ? {
		left: 0,
		top: 0
	} : t.getBoundingClientRect();
	return {
		x: (e.clientX + t.scrollLeft - r.left) / n,
		y: (e.clientY + t.scrollTop - r.top) / n
	};
}
function vt(e, t) {
	let n = bt(e, t, "px");
	return { [ot("transform", ct)]: n };
}
function yt(e, t) {
	return bt(e, t, "");
}
function bt({ x: e, y: t }, n, r) {
	let i = `translate(${e}${r},${t}${r})`;
	return n && (i = `translate(${`${typeof n.x == "string" ? n.x : n.x + r}`}, ${`${typeof n.y == "string" ? n.y : n.y + r}`})` + i), i;
}
function xt(e, t) {
	return e.targetTouches && et(e.targetTouches, (e) => t === e.identifier) || e.changedTouches && et(e.changedTouches, (e) => t === e.identifier);
}
function St(e) {
	if (e.targetTouches && e.targetTouches[0]) return e.targetTouches[0].identifier;
	if (e.changedTouches && e.changedTouches[0]) return e.changedTouches[0].identifier;
}
function Ct() {
	return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
function wt(e, t) {
	if (!e) return;
	let n = e.getElementById("react-draggable-style-el");
	if (!n) {
		n = e.createElement("style"), n.type = "text/css", n.id = "react-draggable-style-el";
		let r = t ?? Ct();
		r && n.setAttribute("nonce", r), n.innerHTML = ".react-draggable-transparent-selection *::-moz-selection {all: inherit;}\n", n.innerHTML += ".react-draggable-transparent-selection *::selection {all: inherit;}\n", e.getElementsByTagName("head")[0].appendChild(n);
	}
	e.body && Dt(e.body, "react-draggable-transparent-selection");
}
function Tt(e) {
	window.requestAnimationFrame ? window.requestAnimationFrame(() => {
		Et(e);
	}) : Et(e);
}
function Et(e) {
	if (e) try {
		e.body && Ot(e.body, "react-draggable-transparent-selection");
		let t = e.selection;
		if (t) t.empty();
		else {
			let t = (e.defaultView || window).getSelection();
			t && t.type !== "Caret" && t.removeAllRanges();
		}
	} catch {}
}
function Dt(e, t) {
	e.classList ? e.classList.add(t) : e.className.match(RegExp(`(?:^|\\s)${t}(?!\\S)`)) || (e.className += ` ${t}`);
}
function Ot(e, t) {
	e.classList ? e.classList.remove(t) : e.className = e.className.replace(RegExp(`(?:^|\\s)${t}(?!\\S)`, "g"), "");
}
function kt(e, t, n) {
	if (!e.props.bounds) return [t, n];
	let { bounds: r } = e.props;
	r = typeof r == "string" ? r : It(r);
	let i = Lt(e);
	if (typeof r == "string") {
		let { ownerDocument: e } = i, t = e.defaultView;
		if (!t) throw Error("Cannot resolve the owner window of the draggable node.");
		let n;
		if (n = r === "parent" ? i.parentNode : i.getRootNode().querySelector(r), !(n instanceof t.HTMLElement)) throw Error("Bounds selector \"" + r + "\" could not find an element.");
		let a = n, o = t.getComputedStyle(i), s = t.getComputedStyle(a);
		r = {
			left: -i.offsetLeft + K(s.paddingLeft) + K(o.marginLeft),
			top: -i.offsetTop + K(s.paddingTop) + K(o.marginTop),
			right: gt(a) - mt(i) - i.offsetLeft + K(s.paddingRight) - K(o.marginRight),
			bottom: ht(a) - pt(i) - i.offsetTop + K(s.paddingBottom) - K(o.marginBottom)
		};
	}
	return nt(r.right) && (t = Math.min(t, r.right)), nt(r.bottom) && (n = Math.min(n, r.bottom)), nt(r.left) && (t = Math.max(t, r.left)), nt(r.top) && (n = Math.max(n, r.top)), [t, n];
}
function At(e, t, n) {
	return [Math.round(t / e[0]) * e[0], Math.round(n / e[1]) * e[1]];
}
function jt(e) {
	return e.props.axis === "both" || e.props.axis === "x";
}
function Mt(e) {
	return e.props.axis === "both" || e.props.axis === "y";
}
function Nt(e, t, n) {
	let r = typeof t == "number" ? xt(e, t) : null;
	if (typeof t == "number" && !r) return null;
	let i = Lt(n), a = n.props.offsetParent || i.offsetParent || i.ownerDocument.body;
	return _t(r || e, a, n.props.scale);
}
function Pt(e, t, n) {
	let r = !nt(e.lastX), i = Lt(e);
	return r ? {
		node: i,
		deltaX: 0,
		deltaY: 0,
		lastX: t,
		lastY: n,
		x: t,
		y: n
	} : {
		node: i,
		deltaX: t - e.lastX,
		deltaY: n - e.lastY,
		lastX: e.lastX,
		lastY: e.lastY,
		x: t,
		y: n
	};
}
function Ft(e, t) {
	let n = e.props.scale;
	return {
		node: t.node,
		x: e.state.x + t.deltaX / n,
		y: e.state.y + t.deltaY / n,
		deltaX: t.deltaX / n,
		deltaY: t.deltaY / n,
		lastX: e.state.x,
		lastY: e.state.y
	};
}
function It(e) {
	return {
		left: e.left,
		top: e.top,
		right: e.right,
		bottom: e.bottom
	};
}
function Lt(e) {
	let t = e.findDOMNode();
	if (!t) throw Error("<DraggableCore>: Unmounted during event!");
	return t;
}
var J = {
	touch: {
		start: "touchstart",
		move: "touchmove",
		stop: "touchend"
	},
	mouse: {
		start: "mousedown",
		move: "mousemove",
		stop: "mouseup"
	}
}, Y = J.mouse, Rt = class extends I.Component {
	constructor() {
		super(...arguments), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, this.touchIdentifier = null, this.mounted = !1, this.handleDragStart = (e) => {
			if (this.props.onMouseDown(e), !this.props.allowAnyClick && (typeof e.button == "number" && e.button !== 0 || e.ctrlKey)) return !1;
			let t = this.findDOMNode();
			if (!t || !t.ownerDocument || !t.ownerDocument.body) throw Error("<DraggableCore> not mounted on DragStart!");
			let { ownerDocument: n } = t;
			if (this.props.disabled || !(e.target instanceof n.defaultView.Node) || this.props.handle && !dt(e.target, this.props.handle, t) || this.props.cancel && dt(e.target, this.props.cancel, t)) return;
			e.type === "touchstart" && !this.props.allowMobileScroll && e.preventDefault();
			let r = St(e);
			this.touchIdentifier = r;
			let i = Nt(e, r, this);
			if (i == null) return;
			let { x: a, y: o } = i, s = Pt(this, a, o);
			this.props.onStart, this.props.onStart(e, s) !== !1 && this.mounted !== !1 && (this.props.enableUserSelectHack && wt(n, this.props.nonce), this.dragging = !0, this.lastX = a, this.lastY = o, ft(n, Y.move, this.handleDrag), ft(n, Y.stop, this.handleDragStop));
		}, this.handleDrag = (e) => {
			let t = Nt(e, this.touchIdentifier, this);
			if (t == null) return;
			let { x: n, y: r } = t;
			if (Array.isArray(this.props.grid)) {
				let e = n - this.lastX, t = r - this.lastY;
				if ([e, t] = At(this.props.grid, e, t), !e && !t) return;
				n = this.lastX + e, r = this.lastY + t;
			}
			let i = Pt(this, n, r);
			if (this.props.onDrag(e, i) === !1 || this.mounted === !1) {
				try {
					this.handleDragStop(new MouseEvent("mouseup"));
				} catch {
					let e = document.createEvent("MouseEvents");
					e.initMouseEvent("mouseup", !0, !0, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), this.handleDragStop(e);
				}
				return;
			}
			this.lastX = n, this.lastY = r;
		}, this.handleDragStop = (e) => {
			if (!this.dragging) return;
			let t = Nt(e, this.touchIdentifier, this);
			if (t == null) return;
			let { x: n, y: r } = t;
			if (Array.isArray(this.props.grid)) {
				let e = n - this.lastX || 0, t = r - this.lastY || 0;
				[e, t] = At(this.props.grid, e, t), n = this.lastX + e, r = this.lastY + t;
			}
			let i = Pt(this, n, r);
			if (this.props.onStop(e, i) === !1 || this.mounted === !1) return !1;
			let a = this.findDOMNode();
			a && this.props.enableUserSelectHack && Tt(a.ownerDocument), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, a && (q(a.ownerDocument, Y.move, this.handleDrag), q(a.ownerDocument, Y.stop, this.handleDragStop));
		}, this.onMouseDown = (e) => (Y = J.mouse, this.handleDragStart(e)), this.onMouseUp = (e) => (Y = J.mouse, this.handleDragStop(e)), this.onTouchStart = (e) => (Y = J.touch, this.handleDragStart(e)), this.onTouchEnd = (e) => (Y = J.touch, this.handleDragStop(e));
	}
	componentDidMount() {
		this.mounted = !0;
		let e = this.findDOMNode();
		e && ft(e, J.touch.start, this.onTouchStart, { passive: !1 });
	}
	componentWillUnmount() {
		this.mounted = !1;
		let e = this.findDOMNode();
		if (e) {
			let { ownerDocument: t } = e;
			q(t, J.mouse.move, this.handleDrag), q(t, J.touch.move, this.handleDrag), q(t, J.mouse.stop, this.handleDragStop), q(t, J.touch.stop, this.handleDragStop), q(e, J.touch.start, this.onTouchStart, { passive: !1 }), this.props.enableUserSelectHack && Tt(t);
		}
	}
	findDOMNode() {
		if (this.props?.nodeRef) return this.props.nodeRef.current;
		let e = H;
		return typeof e.findDOMNode == "function" ? e.findDOMNode(this) : null;
	}
	render() {
		return I.cloneElement(I.Children.only(this.props.children), {
			onMouseDown: this.onMouseDown,
			onMouseUp: this.onMouseUp,
			onTouchEnd: this.onTouchEnd
		});
	}
};
Rt.displayName = "DraggableCore", Rt.propTypes = {
	allowAnyClick: G.default.bool,
	allowMobileScroll: G.default.bool,
	children: G.default.node.isRequired,
	disabled: G.default.bool,
	enableUserSelectHack: G.default.bool,
	offsetParent: function(e, t) {
		if (e[t] && e[t].nodeType !== 1) throw Error("Draggable's offsetParent must be a DOM Node.");
	},
	grid: G.default.arrayOf(G.default.number),
	handle: G.default.string,
	cancel: G.default.string,
	nodeRef: G.default.object,
	nonce: G.default.string,
	onStart: G.default.func,
	onDrag: G.default.func,
	onStop: G.default.func,
	onMouseDown: G.default.func,
	scale: G.default.number,
	className: rt,
	style: rt,
	transform: rt
}, Rt.defaultProps = {
	allowAnyClick: !1,
	allowMobileScroll: !1,
	disabled: !1,
	enableUserSelectHack: !0,
	onStart: function() {},
	onDrag: function() {},
	onStop: function() {},
	onMouseDown: function() {},
	scale: 1
};
var zt = class extends I.Component {
	constructor(e) {
		super(e), this.onDragStart = (e, t) => {
			if (this.props.onStart(e, Ft(this, t)) === !1) return !1;
			this.setState({
				dragging: !0,
				dragged: !0
			});
		}, this.onDrag = (e, t) => {
			if (!this.state.dragging) return !1;
			let n = Ft(this, t), r = {
				x: n.x,
				y: n.y,
				slackX: 0,
				slackY: 0
			};
			if (this.props.bounds) {
				let { x: e, y: t } = r;
				r.x += this.state.slackX, r.y += this.state.slackY;
				let [i, a] = kt(this, r.x, r.y);
				r.x = i, r.y = a, r.slackX = this.state.slackX + (e - r.x), r.slackY = this.state.slackY + (t - r.y), n.x = r.x, n.y = r.y, n.deltaX = r.x - this.state.x, n.deltaY = r.y - this.state.y;
			}
			if (this.props.onDrag(e, n) === !1) return !1;
			this.setState(r);
		}, this.onDragStop = (e, t) => {
			if (!this.state.dragging || this.props.onStop(e, Ft(this, t)) === !1) return !1;
			let n = {
				dragging: !1,
				slackX: 0,
				slackY: 0
			};
			if (this.props.position) {
				let { x: e, y: t } = this.props.position;
				n.x = e, n.y = t;
			}
			this.setState(n);
		}, this.state = {
			dragging: !1,
			dragged: !1,
			x: e.position ? e.position.x : e.defaultPosition.x,
			y: e.position ? e.position.y : e.defaultPosition.y,
			prevPropsPosition: { ...e.position },
			slackX: 0,
			slackY: 0,
			isElementSVG: !1
		}, e.position && !(e.onDrag || e.onStop) && console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.");
	}
	static getDerivedStateFromProps({ position: e }, { prevPropsPosition: t }) {
		return e && (!t || e.x !== t.x || e.y !== t.y) ? {
			x: e.x,
			y: e.y,
			prevPropsPosition: { ...e }
		} : null;
	}
	componentDidMount() {
		window.SVGElement !== void 0 && this.findDOMNode() instanceof window.SVGElement && this.setState({ isElementSVG: !0 });
	}
	componentWillUnmount() {
		this.state.dragging && this.setState({ dragging: !1 });
	}
	findDOMNode() {
		if (this.props?.nodeRef) return this.props.nodeRef.current;
		let e = H;
		return typeof e.findDOMNode == "function" ? e.findDOMNode(this) : null;
	}
	render() {
		let { axis: e, bounds: t, children: n, defaultPosition: r, defaultClassName: i, defaultClassNameDragging: a, defaultClassNameDragged: o, position: s, positionOffset: c, scale: l, ...u } = this.props, d = {}, f = null, p = !s || this.state.dragging, m = s || r, h = {
			x: jt(this) && p ? this.state.x : m.x,
			y: Mt(this) && p ? this.state.y : m.y
		};
		this.state.isElementSVG ? f = yt(h, c) : d = vt(h, c);
		let g = I.Children.only(n), _ = $e(g.props.className || "", i, {
			[a]: this.state.dragging,
			[o]: this.state.dragged
		});
		return /* @__PURE__ */ I.createElement(Rt, {
			...u,
			onStart: this.onDragStart,
			onDrag: this.onDrag,
			onStop: this.onDragStop
		}, I.cloneElement(g, {
			className: _,
			style: {
				...g.props.style,
				...d
			},
			transform: f
		}));
	}
};
zt.displayName = "Draggable", zt.propTypes = {
	...Rt.propTypes,
	axis: G.default.oneOf([
		"both",
		"x",
		"y",
		"none"
	]),
	bounds: G.default.oneOfType([
		G.default.shape({
			left: G.default.number,
			right: G.default.number,
			top: G.default.number,
			bottom: G.default.number
		}),
		G.default.string,
		G.default.oneOf([!1])
	]),
	defaultClassName: G.default.string,
	defaultClassNameDragging: G.default.string,
	defaultClassNameDragged: G.default.string,
	defaultPosition: G.default.shape({
		x: G.default.number,
		y: G.default.number
	}),
	positionOffset: G.default.shape({
		x: G.default.oneOfType([G.default.number, G.default.string]),
		y: G.default.oneOfType([G.default.number, G.default.string])
	}),
	position: G.default.shape({
		x: G.default.number,
		y: G.default.number
	}),
	className: rt,
	style: rt,
	transform: rt
}, zt.defaultProps = {
	...Rt.defaultProps,
	axis: "both",
	bounds: !1,
	defaultClassName: "react-draggable",
	defaultClassNameDragging: "react-draggable-dragging",
	defaultClassNameDragged: "react-draggable-dragged",
	defaultPosition: {
		x: 0,
		y: 0
	},
	scale: 1
};
//#endregion
//#region node_modules/react-draggable/build/cjs/cjs.mjs
var Bt = zt, X = function() {
	return X = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, X.apply(this, arguments);
}, Vt = {
	width: "100%",
	height: "10px",
	top: "0px",
	left: "0px",
	cursor: "row-resize"
}, Ht = {
	width: "10px",
	height: "100%",
	top: "0px",
	left: "0px",
	cursor: "col-resize"
}, Ut = {
	width: "20px",
	height: "20px",
	position: "absolute",
	zIndex: 1
}, Wt = {
	top: X(X({}, Vt), { top: "-5px" }),
	right: X(X({}, Ht), {
		left: void 0,
		right: "-5px"
	}),
	bottom: X(X({}, Vt), {
		top: void 0,
		bottom: "-5px"
	}),
	left: X(X({}, Ht), { left: "-5px" }),
	topRight: X(X({}, Ut), {
		right: "-10px",
		top: "-10px",
		cursor: "ne-resize"
	}),
	bottomRight: X(X({}, Ut), {
		right: "-10px",
		bottom: "-10px",
		cursor: "se-resize"
	}),
	bottomLeft: X(X({}, Ut), {
		left: "-10px",
		bottom: "-10px",
		cursor: "sw-resize"
	}),
	topLeft: X(X({}, Ut), {
		left: "-10px",
		top: "-10px",
		cursor: "nw-resize"
	})
}, Gt = R(function(e) {
	var t = e.onResizeStart, n = e.direction, r = e.children, i = e.replaceStyles, a = e.className, o = z(function(e) {
		t(e, n);
	}, [t, n]), s = z(function(e) {
		t(e, n);
	}, [t, n]), c = ie(function() {
		return X(X({
			position: "absolute",
			userSelect: "none"
		}, Wt[n]), i ?? {});
	}, [i, n]);
	return _("div", {
		className: a || void 0,
		style: c,
		onMouseDown: o,
		onTouchStart: s,
		children: r
	});
}), Kt = (function() {
	var e = function(t, n) {
		return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
			e.__proto__ = t;
		} || function(e, t) {
			for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
		}, e(t, n);
	};
	return function(t, n) {
		if (typeof n != "function" && n !== null) throw TypeError("Class extends value " + String(n) + " is not a constructor or null");
		e(t, n);
		function r() {
			this.constructor = t;
		}
		t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
	};
})(), Z = function() {
	return Z = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, Z.apply(this, arguments);
}, qt = {
	width: "auto",
	height: "auto"
}, Jt = function(e, t, n) {
	return Math.max(Math.min(e, n), t);
}, Yt = function(e, t, n) {
	var r = Math.round(e / t);
	return r * t + n * (r - 1);
}, Xt = function(e, t) {
	return new RegExp(e, "i").test(t);
}, Zt = function(e) {
	return !!(e.touches && e.touches.length);
}, Qt = function(e) {
	return !(!e.clientX && e.clientX !== 0 || !e.clientY && e.clientY !== 0);
}, $t = function(e, t, n) {
	n === void 0 && (n = 0);
	var r = t.reduce(function(n, r, i) {
		return Math.abs(r - e) < Math.abs(t[n] - e) ? i : n;
	}, 0), i = Math.abs(t[r] - e);
	return n === 0 || i < n ? t[r] : e;
}, en = function(e) {
	return e = e.toString(), e === "auto" || e.endsWith("px") || e.endsWith("%") || e.endsWith("vh") || e.endsWith("vw") || e.endsWith("vmax") || e.endsWith("vmin") ? e : `${e}px`;
}, tn = function(e, t, n, r) {
	if (e && typeof e == "string") {
		if (e.endsWith("px")) return Number(e.replace("px", ""));
		if (e.endsWith("%")) {
			var i = Number(e.replace("%", "")) / 100;
			return t * i;
		}
		if (e.endsWith("vw")) {
			var i = Number(e.replace("vw", "")) / 100;
			return n * i;
		}
		if (e.endsWith("vh")) {
			var i = Number(e.replace("vh", "")) / 100;
			return r * i;
		}
	}
	return e;
}, nn = function(e, t, n, r, i, a, o) {
	return r = tn(r, e.width, t, n), i = tn(i, e.height, t, n), a = tn(a, e.width, t, n), o = tn(o, e.height, t, n), {
		maxWidth: r === void 0 ? void 0 : Number(r),
		maxHeight: i === void 0 ? void 0 : Number(i),
		minWidth: a === void 0 ? void 0 : Number(a),
		minHeight: o === void 0 ? void 0 : Number(o)
	};
}, rn = function(e) {
	return Array.isArray(e) ? e : [e, e];
}, an = /* @__PURE__ */ "as.ref.style.className.grid.gridGap.snap.bounds.boundsByDirection.size.defaultSize.minWidth.minHeight.maxWidth.maxHeight.lockAspectRatio.lockAspectRatioExtraWidth.lockAspectRatioExtraHeight.enable.handleStyles.handleClasses.handleWrapperStyle.handleWrapperClass.children.onResizeStart.onResize.onResizeStop.handleComponent.scale.resizeRatio.snapGap".split("."), on = "__resizable_base__", sn = function(e) {
	Kt(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.ratio = 1, n.resizable = null, n.parentLeft = 0, n.parentTop = 0, n.resizableLeft = 0, n.resizableRight = 0, n.resizableTop = 0, n.resizableBottom = 0, n.targetLeft = 0, n.targetTop = 0, n.delta = {
			width: 0,
			height: 0
		}, n.appendBase = function() {
			if (!n.resizable || !n.window) return null;
			var e = n.parentNode;
			if (!e) return null;
			var t = n.window.document.createElement("div");
			return t.style.width = "100%", t.style.height = "100%", t.style.position = "absolute", t.style.transform = "scale(0, 0)", t.style.left = "0", t.style.flex = "0 0 100%", t.classList ? t.classList.add(on) : t.className += on, e.appendChild(t), t;
		}, n.removeBase = function(e) {
			var t = n.parentNode;
			t && t.removeChild(e);
		}, n.state = {
			isResizing: !1,
			width: n.propsSize?.width ?? "auto",
			height: n.propsSize?.height ?? "auto",
			direction: "right",
			original: {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			},
			backgroundStyle: {
				height: "100%",
				width: "100%",
				backgroundColor: "rgba(0,0,0,0)",
				cursor: "auto",
				opacity: 0,
				position: "fixed",
				zIndex: 9999,
				top: "0",
				left: "0",
				bottom: "0",
				right: "0"
			},
			flexBasis: void 0
		}, n.onResizeStart = n.onResizeStart.bind(n), n.onMouseMove = n.onMouseMove.bind(n), n.onMouseUp = n.onMouseUp.bind(n), n;
	}
	return Object.defineProperty(t.prototype, "parentNode", {
		get: function() {
			return this.resizable ? this.resizable.parentNode : null;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "window", {
		get: function() {
			return !this.resizable || !this.resizable.ownerDocument ? null : this.resizable.ownerDocument.defaultView;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "propsSize", {
		get: function() {
			return this.props.size || this.props.defaultSize || qt;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "size", {
		get: function() {
			var e = 0, t = 0;
			if (this.resizable && this.window) {
				var n = this.resizable.offsetWidth, r = this.resizable.offsetHeight, i = this.resizable.style.position;
				i !== "relative" && (this.resizable.style.position = "relative"), e = this.resizable.style.width === "auto" ? n : this.resizable.offsetWidth, t = this.resizable.style.height === "auto" ? r : this.resizable.offsetHeight, this.resizable.style.position = i;
			}
			return {
				width: e,
				height: t
			};
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(t.prototype, "sizeStyle", {
		get: function() {
			var e = this, t = this.props.size, n = function(t) {
				if (e.state[t] === void 0 || e.state[t] === "auto") return "auto";
				if (e.propsSize && e.propsSize[t] && e.propsSize[t]?.toString().endsWith("%")) {
					if (e.state[t].toString().endsWith("%")) return e.state[t].toString();
					var n = e.getParentSize();
					return `${Number(e.state[t].toString().replace("px", "")) / n[t] * 100}%`;
				}
				return en(e.state[t]);
			};
			return {
				width: t && t.width !== void 0 && !this.state.isResizing ? en(t.width) : n("width"),
				height: t && t.height !== void 0 && !this.state.isResizing ? en(t.height) : n("height")
			};
		},
		enumerable: !1,
		configurable: !0
	}), t.prototype.getParentSize = function() {
		if (!this.parentNode) return this.window ? {
			width: this.window.innerWidth,
			height: this.window.innerHeight
		} : {
			width: 0,
			height: 0
		};
		var e = this.appendBase();
		if (!e) return {
			width: 0,
			height: 0
		};
		var t = !1, n = this.parentNode.style.flexWrap;
		n !== "wrap" && (t = !0, this.parentNode.style.flexWrap = "wrap"), e.style.position = "relative", e.style.minWidth = "100%", e.style.minHeight = "100%";
		var r = {
			width: e.offsetWidth,
			height: e.offsetHeight
		};
		return t && (this.parentNode.style.flexWrap = n), this.removeBase(e), r;
	}, t.prototype.bindEvents = function() {
		this.window && (this.window.addEventListener("mouseup", this.onMouseUp), this.window.addEventListener("mousemove", this.onMouseMove), this.window.addEventListener("mouseleave", this.onMouseUp), this.window.addEventListener("touchmove", this.onMouseMove, {
			capture: !0,
			passive: !1
		}), this.window.addEventListener("touchend", this.onMouseUp));
	}, t.prototype.unbindEvents = function() {
		this.window && (this.window.removeEventListener("mouseup", this.onMouseUp), this.window.removeEventListener("mousemove", this.onMouseMove), this.window.removeEventListener("mouseleave", this.onMouseUp), this.window.removeEventListener("touchmove", this.onMouseMove, !0), this.window.removeEventListener("touchend", this.onMouseUp));
	}, t.prototype.componentDidMount = function() {
		if (this.resizable && this.window) {
			var e = this.window.getComputedStyle(this.resizable);
			this.setState({
				width: this.state.width || this.size.width,
				height: this.state.height || this.size.height,
				flexBasis: e.flexBasis === "auto" ? void 0 : e.flexBasis
			});
		}
	}, t.prototype.componentWillUnmount = function() {
		this.window && this.unbindEvents();
	}, t.prototype.createSizeForCssProperty = function(e, t) {
		var n = this.propsSize && this.propsSize[t];
		return this.state[t] === "auto" && this.state.original[t] === e && (n === void 0 || n === "auto") ? "auto" : e;
	}, t.prototype.calculateNewMaxFromBoundary = function(e, t) {
		var n = this.props.boundsByDirection, r = this.state.direction, i = n && Xt("left", r), a = n && Xt("top", r), o, s;
		if (this.props.bounds === "parent") {
			var c = this.parentNode;
			c && (o = i ? this.resizableRight - this.parentLeft : c.offsetWidth + (this.parentLeft - this.resizableLeft), s = a ? this.resizableBottom - this.parentTop : c.offsetHeight + (this.parentTop - this.resizableTop));
		} else this.props.bounds === "window" ? this.window && (o = i ? this.resizableRight : this.window.innerWidth - this.resizableLeft, s = a ? this.resizableBottom : this.window.innerHeight - this.resizableTop) : this.props.bounds && (o = i ? this.resizableRight - this.targetLeft : this.props.bounds.offsetWidth + (this.targetLeft - this.resizableLeft), s = a ? this.resizableBottom - this.targetTop : this.props.bounds.offsetHeight + (this.targetTop - this.resizableTop));
		return o && Number.isFinite(o) && (e = e && e < o ? e : o), s && Number.isFinite(s) && (t = t && t < s ? t : s), {
			maxWidth: e,
			maxHeight: t
		};
	}, t.prototype.calculateNewSizeFromDirection = function(e, t) {
		var n = this.props.scale || 1, r = rn(this.props.resizeRatio || 1), i = r[0], a = r[1], o = this.state, s = o.direction, c = o.original, l = this.props, u = l.lockAspectRatio, d = l.lockAspectRatioExtraHeight, f = l.lockAspectRatioExtraWidth, p = c.width, m = c.height, h = d || 0, g = f || 0;
		return Xt("right", s) && (p = c.width + (e - c.x) * i / n, u && (m = (p - g) / this.ratio + h)), Xt("left", s) && (p = c.width - (e - c.x) * i / n, u && (m = (p - g) / this.ratio + h)), Xt("bottom", s) && (m = c.height + (t - c.y) * a / n, u && (p = (m - h) * this.ratio + g)), Xt("top", s) && (m = c.height - (t - c.y) * a / n, u && (p = (m - h) * this.ratio + g)), {
			newWidth: p,
			newHeight: m
		};
	}, t.prototype.calculateNewSizeFromAspectRatio = function(e, t, n, r) {
		var i = this.props, a = i.lockAspectRatio, o = i.lockAspectRatioExtraHeight, s = i.lockAspectRatioExtraWidth, c = r.width === void 0 ? 10 : r.width, l = n.width === void 0 || n.width < 0 ? e : n.width, u = r.height === void 0 ? 10 : r.height, d = n.height === void 0 || n.height < 0 ? t : n.height, f = o || 0, p = s || 0;
		if (a) {
			var m = (u - f) * this.ratio + p, h = (d - f) * this.ratio + p, g = (c - p) / this.ratio + f, _ = (l - p) / this.ratio + f, v = Math.max(c, m), y = Math.min(l, h), b = Math.max(u, g), x = Math.min(d, _);
			e = Jt(e, v, y), t = Jt(t, b, x);
		} else e = Jt(e, c, l), t = Jt(t, u, d);
		return {
			newWidth: e,
			newHeight: t
		};
	}, t.prototype.setBoundingClientRect = function() {
		var e = 1 / (this.props.scale || 1);
		if (this.props.bounds === "parent") {
			var t = this.parentNode;
			if (t) {
				var n = t.getBoundingClientRect();
				this.parentLeft = n.left * e, this.parentTop = n.top * e;
			}
		}
		if (this.props.bounds && typeof this.props.bounds != "string") {
			var r = this.props.bounds.getBoundingClientRect();
			this.targetLeft = r.left * e, this.targetTop = r.top * e;
		}
		if (this.resizable) {
			var i = this.resizable.getBoundingClientRect(), a = i.left, o = i.top, s = i.right, c = i.bottom;
			this.resizableLeft = a * e, this.resizableRight = s * e, this.resizableTop = o * e, this.resizableBottom = c * e;
		}
	}, t.prototype.onResizeStart = function(e, t) {
		if (this.resizable && this.window) {
			var n = 0, r = 0;
			if (e.nativeEvent && Qt(e.nativeEvent) ? (n = e.nativeEvent.clientX, r = e.nativeEvent.clientY) : e.nativeEvent && Zt(e.nativeEvent) && (n = e.nativeEvent.touches[0].clientX, r = e.nativeEvent.touches[0].clientY), !(this.props.onResizeStart && this.resizable && this.props.onResizeStart(e, t, this.resizable) === !1)) {
				this.props.size && (this.props.size.height !== void 0 && this.props.size.height !== this.state.height && this.setState({ height: this.props.size.height }), this.props.size.width !== void 0 && this.props.size.width !== this.state.width && this.setState({ width: this.props.size.width })), this.ratio = typeof this.props.lockAspectRatio == "number" ? this.props.lockAspectRatio : this.size.width / this.size.height;
				var i, a = this.window.getComputedStyle(this.resizable);
				if (a.flexBasis !== "auto") {
					var o = this.parentNode;
					if (o) {
						var s = this.window.getComputedStyle(o).flexDirection;
						this.flexDir = s.startsWith("row") ? "row" : "column", i = a.flexBasis;
					}
				}
				this.setBoundingClientRect(), this.bindEvents();
				var c = {
					original: {
						x: n,
						y: r,
						width: this.size.width,
						height: this.size.height
					},
					isResizing: !0,
					backgroundStyle: Z(Z({}, this.state.backgroundStyle), { cursor: this.window.getComputedStyle(e.target).cursor || "auto" }),
					direction: t,
					flexBasis: i
				};
				this.setState(c);
			}
		}
	}, t.prototype.onMouseMove = function(e) {
		var t = this;
		if (this.state.isResizing && this.resizable && this.window) {
			if (this.window.TouchEvent && Zt(e)) try {
				e.preventDefault(), e.stopPropagation();
			} catch {}
			var n = this.props, r = n.maxWidth, i = n.maxHeight, a = n.minWidth, o = n.minHeight, s = Zt(e) ? e.touches[0].clientX : e.clientX, c = Zt(e) ? e.touches[0].clientY : e.clientY, l = this.state, u = l.direction, d = l.original, f = l.width, p = l.height, m = this.getParentSize(), h = nn(m, this.window.innerWidth, this.window.innerHeight, r, i, a, o);
			r = h.maxWidth, i = h.maxHeight, a = h.minWidth, o = h.minHeight;
			var g = this.calculateNewSizeFromDirection(s, c), _ = g.newHeight, v = g.newWidth, y = this.calculateNewMaxFromBoundary(r, i);
			this.props.snap && this.props.snap.x && (v = $t(v, this.props.snap.x, this.props.snapGap)), this.props.snap && this.props.snap.y && (_ = $t(_, this.props.snap.y, this.props.snapGap));
			var b = this.calculateNewSizeFromAspectRatio(v, _, {
				width: y.maxWidth,
				height: y.maxHeight
			}, {
				width: a,
				height: o
			});
			if (v = b.newWidth, _ = b.newHeight, this.props.grid) {
				var x = Yt(v, this.props.grid[0], this.props.gridGap ? this.props.gridGap[0] : 0), S = Yt(_, this.props.grid[1], this.props.gridGap ? this.props.gridGap[1] : 0), C = this.props.snapGap || 0, w = C === 0 || Math.abs(x - v) <= C ? x : v, T = C === 0 || Math.abs(S - _) <= C ? S : _;
				v = w, _ = T;
			}
			var E = {
				width: v - d.width,
				height: _ - d.height
			};
			if (this.delta = E, f && typeof f == "string") {
				if (f.endsWith("%")) {
					var D = v / m.width * 100;
					v = `${D}%`;
				} else if (f.endsWith("vw")) {
					var O = v / this.window.innerWidth * 100;
					v = `${O}vw`;
				} else if (f.endsWith("vh")) {
					var k = v / this.window.innerHeight * 100;
					v = `${k}vh`;
				}
			}
			if (p && typeof p == "string") {
				if (p.endsWith("%")) {
					var D = _ / m.height * 100;
					_ = `${D}%`;
				} else if (p.endsWith("vw")) {
					var O = _ / this.window.innerWidth * 100;
					_ = `${O}vw`;
				} else if (p.endsWith("vh")) {
					var k = _ / this.window.innerHeight * 100;
					_ = `${k}vh`;
				}
			}
			var A = {
				width: this.createSizeForCssProperty(v, "width"),
				height: this.createSizeForCssProperty(_, "height")
			};
			this.flexDir === "row" ? A.flexBasis = A.width : this.flexDir === "column" && (A.flexBasis = A.height);
			var j = this.state.width !== A.width, M = this.state.height !== A.height, N = this.state.flexBasis !== A.flexBasis, P = j || M || N;
			P && U(function() {
				t.setState(A);
			}), this.props.onResize && P && this.props.onResize(e, u, this.resizable, E);
		}
	}, t.prototype.onMouseUp = function(e) {
		var t = this.state, n = t.isResizing, r = t.direction;
		t.original, n && this.resizable && (this.props.onResizeStop && this.props.onResizeStop(e, r, this.resizable, this.delta), this.props.size && this.setState({
			width: this.props.size.width ?? "auto",
			height: this.props.size.height ?? "auto"
		}), this.unbindEvents(), this.setState({
			isResizing: !1,
			backgroundStyle: Z(Z({}, this.state.backgroundStyle), { cursor: "auto" })
		}));
	}, t.prototype.updateSize = function(e) {
		this.setState({
			width: e.width ?? "auto",
			height: e.height ?? "auto"
		});
	}, t.prototype.renderResizer = function() {
		var e = this, t = this.props, n = t.enable, r = t.handleStyles, i = t.handleClasses, a = t.handleWrapperStyle, o = t.handleWrapperClass, s = t.handleComponent;
		if (!n) return null;
		var c = Object.keys(n).map(function(t) {
			return n[t] === !1 ? null : _(Gt, {
				direction: t,
				onResizeStart: e.onResizeStart,
				replaceStyles: r && r[t],
				className: i && i[t],
				children: s && s[t] ? s[t] : null
			}, t);
		});
		return _("div", {
			className: o,
			style: a,
			children: c
		});
	}, t.prototype.render = function() {
		var e = this, t = Object.keys(this.props).reduce(function(t, n) {
			return an.indexOf(n) === -1 && (t[n] = e.props[n]), t;
		}, {}), n = Z(Z(Z({
			position: "relative",
			userSelect: this.state.isResizing ? "none" : "auto"
		}, this.props.style), this.sizeStyle), {
			maxWidth: this.props.maxWidth,
			maxHeight: this.props.maxHeight,
			minWidth: this.props.minWidth,
			minHeight: this.props.minHeight,
			boxSizing: "border-box",
			flexShrink: 0
		});
		this.state.flexBasis && (n.flexBasis = this.state.flexBasis);
		var r = this.props.as || "div";
		return v(r, Z({
			style: n,
			className: this.props.className
		}, t, {
			ref: function(t) {
				t && (e.resizable = t);
			},
			children: [
				this.state.isResizing && _("div", { style: this.state.backgroundStyle }),
				this.props.children,
				this.renderResizer()
			]
		}));
	}, t.defaultProps = {
		as: "div",
		onResizeStart: function() {},
		onResize: function() {},
		onResizeStop: function() {},
		enable: {
			top: !0,
			right: !0,
			bottom: !0,
			left: !0,
			topRight: !0,
			bottomRight: !0,
			bottomLeft: !0,
			topLeft: !0
		},
		style: {},
		grid: [1, 1],
		gridGap: [0, 0],
		lockAspectRatio: !1,
		lockAspectRatioExtraWidth: 0,
		lockAspectRatioExtraHeight: 0,
		scale: 1,
		resizeRatio: 1,
		snapGap: 0
	}, t;
}(L), cn = function(e, t) {
	return cn = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}, cn(e, t);
};
function ln(e, t) {
	cn(e, t);
	function n() {
		this.constructor = e;
	}
	e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var Q = function() {
	return Q = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, Q.apply(this, arguments);
};
function un(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
var dn = {
	width: "auto",
	height: "auto",
	display: "inline-block",
	position: "absolute",
	top: 0,
	left: 0
}, fn = function(e) {
	return {
		bottom: e,
		bottomLeft: e,
		bottomRight: e,
		left: e,
		right: e,
		top: e,
		topLeft: e,
		topRight: e
	};
}, pn = function(e) {
	ln(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.resizingPosition = {
			x: 0,
			y: 0
		}, n.offsetFromParent = {
			left: 0,
			top: 0
		}, n.resizableElement = { current: null }, n.originalPosition = {
			x: 0,
			y: 0
		}, n.state = {
			resizing: !1,
			bounds: {
				top: 0,
				right: 0,
				bottom: 0,
				left: 0
			},
			maxWidth: t.maxWidth,
			maxHeight: t.maxHeight
		}, n.onResizeStart = n.onResizeStart.bind(n), n.onResize = n.onResize.bind(n), n.onResizeStop = n.onResizeStop.bind(n), n.onDragStart = n.onDragStart.bind(n), n.onDrag = n.onDrag.bind(n), n.onDragStop = n.onDragStop.bind(n), n.getMaxSizesFromProps = n.getMaxSizesFromProps.bind(n), n;
	}
	return t.prototype.componentDidMount = function() {
		this.updateOffsetFromParent();
		var e = this.offsetFromParent, t = e.left, n = e.top, r = this.getDraggablePosition(), i = r.x, a = r.y;
		this.draggable.setState({
			x: i - t,
			y: a - n
		}), this.forceUpdate();
	}, t.prototype.getDraggablePosition = function() {
		var e = this.draggable.state;
		return {
			x: e.x,
			y: e.y
		};
	}, t.prototype.getParent = function() {
		return this.resizable && this.resizable.parentNode;
	}, t.prototype.getParentSize = function() {
		return this.resizable.getParentSize();
	}, t.prototype.getMaxSizesFromProps = function() {
		return {
			maxWidth: this.props.maxWidth === void 0 ? 2 ** 53 - 1 : this.props.maxWidth,
			maxHeight: this.props.maxHeight === void 0 ? 2 ** 53 - 1 : this.props.maxHeight
		};
	}, t.prototype.getSelfElement = function() {
		return this.resizable && this.resizable.resizable;
	}, t.prototype.getOffsetHeight = function(e) {
		var t = this.props.scale;
		switch (this.props.bounds) {
			case "window": return window.innerHeight / t;
			case "body": return document.body.offsetHeight / t;
			default: return e.offsetHeight;
		}
	}, t.prototype.getOffsetWidth = function(e) {
		var t = this.props.scale;
		switch (this.props.bounds) {
			case "window": return window.innerWidth / t;
			case "body": return document.body.offsetWidth / t;
			default: return e.offsetWidth;
		}
	}, t.prototype.onDragStart = function(e, t) {
		if (this.props.onDragStart && this.props.onDragStart(e, t) === !1) return !1;
		var n = this.getDraggablePosition();
		if (this.originalPosition = n, this.props.bounds) {
			var r = this.getParent(), i = this.props.scale, a;
			if (this.props.bounds === "parent") a = r;
			else if (this.props.bounds === "body") {
				var o = r.getBoundingClientRect(), s = o.left, c = o.top, l = document.body.getBoundingClientRect(), u = -(s - r.offsetLeft * i - l.left) / i, d = -(c - r.offsetTop * i - l.top) / i, f = (document.body.offsetWidth - this.resizable.size.width * i) / i + u, p = (document.body.offsetHeight - this.resizable.size.height * i) / i + d;
				return this.setState({ bounds: {
					top: d,
					right: f,
					bottom: p,
					left: u
				} });
			} else if (this.props.bounds === "window") {
				if (!this.resizable) return;
				var m = r.getBoundingClientRect(), h = m.left, g = m.top, _ = -(h - r.offsetLeft * i) / i, v = -(g - r.offsetTop * i) / i, f = (window.innerWidth - this.resizable.size.width * i) / i + _, p = (window.innerHeight - this.resizable.size.height * i) / i + v;
				return this.setState({ bounds: {
					top: v,
					right: f,
					bottom: p,
					left: _
				} });
			} else typeof this.props.bounds == "string" ? a = document.querySelector(this.props.bounds) : this.props.bounds instanceof HTMLElement && (a = this.props.bounds);
			if (a instanceof HTMLElement && r instanceof HTMLElement) {
				var y = a.getBoundingClientRect(), b = y.left, x = y.top, S = r.getBoundingClientRect(), C = S.left, w = S.top, T = (b - C) / i, E = x - w;
				if (this.resizable) {
					this.updateOffsetFromParent();
					var D = this.offsetFromParent;
					this.setState({ bounds: {
						top: E - D.top,
						right: T + (a.offsetWidth - this.resizable.size.width) - D.left / i,
						bottom: E + (a.offsetHeight - this.resizable.size.height) - D.top,
						left: T - D.left / i
					} });
				}
			}
		}
	}, t.prototype.onDrag = function(e, t) {
		if (this.props.onDrag) {
			var n = this.offsetFromParent, r = n.left, i = n.top;
			if (!this.props.dragAxis || this.props.dragAxis === "both") return this.props.onDrag(e, Q(Q({}, t), {
				x: t.x + r,
				y: t.y + i
			}));
			if (this.props.dragAxis === "x") return this.props.onDrag(e, Q(Q({}, t), {
				x: t.x + r,
				y: this.originalPosition.y + i,
				deltaY: 0
			}));
			if (this.props.dragAxis === "y") return this.props.onDrag(e, Q(Q({}, t), {
				x: this.originalPosition.x + r,
				y: t.y + i,
				deltaX: 0
			}));
		}
	}, t.prototype.onDragStop = function(e, t) {
		if (this.props.onDragStop) {
			var n = this.offsetFromParent, r = n.left, i = n.top;
			if (!this.props.dragAxis || this.props.dragAxis === "both") return this.props.onDragStop(e, Q(Q({}, t), {
				x: t.x + r,
				y: t.y + i
			}));
			if (this.props.dragAxis === "x") return this.props.onDragStop(e, Q(Q({}, t), {
				x: t.x + r,
				y: this.originalPosition.y + i,
				deltaY: 0
			}));
			if (this.props.dragAxis === "y") return this.props.onDragStop(e, Q(Q({}, t), {
				x: this.originalPosition.x + r,
				y: t.y + i,
				deltaX: 0
			}));
		}
	}, t.prototype.onResizeStart = function(e, t, n) {
		if (this.props.onResizeStart && this.props.onResizeStart(e, t, n) === !1) return !1;
		e.stopPropagation(), this.setState({ resizing: !0 });
		var r = this.props.scale, i = this.offsetFromParent, a = this.getDraggablePosition();
		if (this.resizingPosition = {
			x: a.x + i.left,
			y: a.y + i.top
		}, this.originalPosition = a, this.props.bounds) {
			var o = this.getParent(), s = void 0;
			this.props.bounds === "parent" ? s = o : this.props.bounds === "body" ? s = document.body : this.props.bounds === "window" ? s = window : typeof this.props.bounds == "string" ? s = document.querySelector(this.props.bounds) : this.props.bounds instanceof HTMLElement && (s = this.props.bounds);
			var c = this.getSelfElement();
			if (c instanceof Element && (s instanceof HTMLElement || s === window) && o instanceof HTMLElement) {
				var l = this.getMaxSizesFromProps(), u = l.maxWidth, d = l.maxHeight, f = this.getParentSize();
				if (u && typeof u == "string") {
					if (u.endsWith("%")) {
						var p = Number(u.replace("%", "")) / 100;
						u = f.width * p;
					} else u.endsWith("px") && (u = Number(u.replace("px", "")));
				}
				if (d && typeof d == "string") {
					if (d.endsWith("%")) {
						var p = Number(d.replace("%", "")) / 100;
						d = f.height * p;
					} else d.endsWith("px") && (d = Number(d.replace("px", "")));
				}
				var m = c.getBoundingClientRect(), h = m.left, g = m.top, _ = this.props.bounds === "window" ? {
					left: 0,
					top: 0
				} : s.getBoundingClientRect(), v = _.left, y = _.top, b = this.getOffsetWidth(s), x = this.getOffsetHeight(s), S = t.toLowerCase().endsWith("left"), C = t.toLowerCase().endsWith("right"), w = t.startsWith("top"), T = t.startsWith("bottom");
				if ((S || w) && this.resizable) {
					var E = (h - v) / r + this.resizable.size.width;
					this.setState({ maxWidth: E > Number(u) ? u : E });
				}
				if (C || this.props.lockAspectRatio && !S && !w) {
					var E = b + (v - h) / r;
					this.setState({ maxWidth: E > Number(u) ? u : E });
				}
				if ((w || S) && this.resizable) {
					var E = (g - y) / r + this.resizable.size.height;
					this.setState({ maxHeight: E > Number(d) ? d : E });
				}
				if (T || this.props.lockAspectRatio && !w && !S) {
					var E = x + (y - g) / r;
					this.setState({ maxHeight: E > Number(d) ? d : E });
				}
			}
		} else this.setState({
			maxWidth: this.props.maxWidth,
			maxHeight: this.props.maxHeight
		});
	}, t.prototype.onResize = function(e, t, n, r) {
		var i = this, a = {
			x: this.originalPosition.x,
			y: this.originalPosition.y
		}, o = -r.width, s = -r.height;
		[
			"top",
			"left",
			"topLeft",
			"bottomLeft",
			"topRight"
		].includes(t) && (t === "bottomLeft" ? a.x += o : (t === "topRight" || (a.x += o), a.y += s));
		var c = this.draggable.state;
		(a.x !== c.x || a.y !== c.y) && U(function() {
			i.draggable.setState(a);
		}), this.updateOffsetFromParent();
		var l = this.offsetFromParent, u = this.getDraggablePosition().x + l.left, d = this.getDraggablePosition().y + l.top;
		this.resizingPosition = {
			x: u,
			y: d
		}, this.props.onResize && this.props.onResize(e, t, n, r, {
			x: u,
			y: d
		});
	}, t.prototype.onResizeStop = function(e, t, n, r) {
		this.setState({ resizing: !1 });
		var i = this.getMaxSizesFromProps(), a = i.maxWidth, o = i.maxHeight;
		this.setState({
			maxWidth: a,
			maxHeight: o
		}), this.props.onResizeStop && this.props.onResizeStop(e, t, n, r, this.resizingPosition);
	}, t.prototype.updateSize = function(e) {
		this.resizable && this.resizable.updateSize({
			width: e.width,
			height: e.height
		});
	}, t.prototype.updatePosition = function(e) {
		this.draggable.setState(e);
	}, t.prototype.updateOffsetFromParent = function() {
		var e = this.props.scale, t = this.getParent(), n = this.getSelfElement();
		if (!t || n === null) return {
			top: 0,
			left: 0
		};
		var r = t.getBoundingClientRect(), i = r.left, a = r.top, o = n.getBoundingClientRect(), s = this.getDraggablePosition(), c = t.scrollLeft, l = t.scrollTop;
		this.offsetFromParent = {
			left: o.left - i + c - s.x * e,
			top: o.top - a + l - s.y * e
		};
	}, t.prototype.render = function() {
		var e = this, t = this.props, n = t.disableDragging, r = t.style, i = t.dragHandleClassName, a = t.position, o = t.onMouseDown, s = t.onMouseUp, c = t.dragAxis, l = t.dragGrid, u = t.bounds, d = t.enableUserSelectHack, f = t.cancel, p = t.children;
		t.onResizeStart, t.onResize, t.onResizeStop, t.onDragStart, t.onDrag, t.onDragStop;
		var m = t.resizeHandleStyles, h = t.resizeHandleClasses, g = t.resizeHandleComponent, _ = t.enableResizing, v = t.resizeGrid, y = t.resizeHandleWrapperClass, b = t.resizeHandleWrapperStyle, x = t.scale, S = t.allowAnyClick, C = t.dragPositionOffset, w = un(t, /* @__PURE__ */ "disableDragging.style.dragHandleClassName.position.onMouseDown.onMouseUp.dragAxis.dragGrid.bounds.enableUserSelectHack.cancel.children.onResizeStart.onResize.onResizeStop.onDragStart.onDrag.onDragStop.resizeHandleStyles.resizeHandleClasses.resizeHandleComponent.enableResizing.resizeGrid.resizeHandleWrapperClass.resizeHandleWrapperStyle.scale.allowAnyClick.dragPositionOffset".split(".")), T = this.props.default ? Q({}, this.props.default) : void 0;
		delete w.default;
		var E = n || i ? { cursor: "auto" } : { cursor: "move" }, D = Q(Q(Q({}, dn), E), r), O = this.offsetFromParent, k = O.left, A = O.top, j;
		a && (j = {
			x: a.x - k,
			y: a.y - A
		});
		var M = this.state.resizing ? void 0 : j, N = this.state.resizing ? "both" : c;
		return re(Bt, {
			ref: function(t) {
				t && (e.draggable = t);
			},
			handle: i ? `.${i}` : void 0,
			defaultPosition: T,
			onMouseDown: o,
			onMouseUp: s,
			onStart: this.onDragStart,
			onDrag: this.onDrag,
			onStop: this.onDragStop,
			axis: N,
			disabled: n,
			grid: l,
			bounds: u ? this.state.bounds : void 0,
			position: M,
			enableUserSelectHack: d,
			cancel: f,
			scale: x,
			allowAnyClick: S,
			nodeRef: this.resizableElement,
			positionOffset: C
		}, re(sn, Q({}, w, {
			ref: function(t) {
				t && (e.resizable = t, e.resizableElement.current = t.resizable);
			},
			defaultSize: T,
			size: this.props.size,
			enable: typeof _ == "boolean" ? fn(_) : _,
			onResizeStart: this.onResizeStart,
			onResize: this.onResize,
			onResizeStop: this.onResizeStop,
			style: D,
			minWidth: this.props.minWidth,
			minHeight: this.props.minHeight,
			maxWidth: this.state.resizing ? this.state.maxWidth : this.props.maxWidth,
			maxHeight: this.state.resizing ? this.state.maxHeight : this.props.maxHeight,
			grid: v,
			handleWrapperClass: y,
			handleWrapperStyle: b,
			lockAspectRatio: this.props.lockAspectRatio,
			lockAspectRatioExtraWidth: this.props.lockAspectRatioExtraWidth,
			lockAspectRatioExtraHeight: this.props.lockAspectRatioExtraHeight,
			handleStyles: m,
			handleClasses: h,
			handleComponent: g,
			scale: this.props.scale
		}), p));
	}, t.defaultProps = {
		maxWidth: 2 ** 53 - 1,
		maxHeight: 2 ** 53 - 1,
		scale: 1,
		onResizeStart: function() {},
		onResize: function() {},
		onResizeStop: function() {},
		onDragStart: function() {},
		onDrag: function() {},
		onDragStop: function() {}
	}, t;
}(L), mn = (e, t, n) => e.pointFromPixel(new se(t, n), !0), hn = (e, t, n) => e.pixelFromPoint(new se(t, n), !0), gn = (e, [t, n, r, i]) => {
	let a = hn(e, t, n), o = hn(e, t + r, n + i);
	return {
		x: Math.ceil(a.x),
		y: Math.ceil(a.y),
		w: Math.floor(o.x - a.x),
		h: Math.floor(o.y - a.y)
	};
}, _n = (e, t) => gn(e, t.worldBounds()), vn = (e, t) => {
	let n = t.canvasAtPoint(e.getCenter(!0)) ?? t.canvases[0], { x: r, y: i, w: a, h: o } = gn(e, t.canvasToWorldCoordinates(n.id));
	return {
		x: Math.ceil(r + a / 4),
		y: Math.ceil(i + o / 4),
		w: Math.floor(a / 2),
		h: Math.floor(o / 2)
	};
}, yn = (e, { x: t, y: n, w: r, h: i }) => t >= e.x && n >= e.y && t + r <= e.x + e.w && n + i <= e.y + e.h, bn = (e, t, { x: n, y: r, w: i, h: a }) => {
	let o = mn(e, n, r), s = mn(e, n + i, r + a), c = null;
	if (t.canvases.forEach((e) => {
		let [n, r, i, a] = t.canvasToWorldCoordinates(e.id), l = Math.max(o.x, n), u = Math.max(o.y, r), d = Math.min(s.x, n + i), f = Math.min(s.y, r + a), p = Math.max(0, d - l) * Math.max(0, f - u);
		p > 0 && (!c || p > c.area) && (c = {
			area: p,
			bottom: f,
			canvas: e,
			ch: a,
			cw: i,
			cx: n,
			cy: r,
			left: l,
			right: d,
			top: u
		});
	}), !c) return null;
	let { bottom: l, canvas: u, ch: d, cw: f, cx: p, cy: m, left: h, right: g, top: _ } = c, v = u.getWidth() / f, y = u.getHeight() / d;
	return {
		canvasId: u.id,
		imageCoordinates: {
			x: Math.ceil((h - p) * v),
			y: Math.ceil((_ - m) * y),
			w: Math.floor((g - h) * v),
			h: Math.floor((l - _) * y)
		}
	};
}, xn = F("div")({
	background: "white",
	border: "2px solid gray",
	boxSizing: "border-box",
	height: "50%",
	left: "25%",
	position: "absolute",
	top: "25%",
	width: "50%"
}), Sn = F(pn)({
	border: "1px dashed black",
	boxShadow: "0 0 0 9999em rgba(0, 0, 0, 0.65)",
	position: "absolute",
	zIndex: "1"
}), Cn = F(t, { shouldForwardProp: (e) => e !== "buttonOutside" })(({ buttonOutside: e }) => ({
	backgroundColor: "rgba(255,255,255,0.8) !important",
	borderRadius: "25%",
	color: "rgba(0, 0, 0, 0.54) !important",
	left: "0",
	padding: "5px",
	top: "5px",
	...e ? {
		position: "absolute",
		transform: "translateX(calc(-100% - 5px))"
	} : { transform: "translateX(5px)" }
})), wn = ({ canvasWorld: e, config: t, croppingRegion: n, resetRotation: r, setCroppingRegion: i, updateConfig: a, viewer: o, viewerConfig: { rotation: s = 0 }, viewType: c, windowId: l }) => {
	let { active: u, dialogOpen: d, enabled: f } = t, p = [
		"x",
		"y",
		"w",
		"h"
	].every((e) => n[e] === 0), { t: m } = y(), h = o?.world?.getItemAt(0), g = e?.canvases?.length > 0;
	if (B(() => {
		h && g && p && i(vn(o.viewport, e));
	}, [
		e,
		h,
		g,
		p,
		i,
		o
	]), !f || !u || !o || !g || !Me(c)) return null;
	s !== 0 && r();
	let v = `${l}-share-region`;
	return /* @__PURE__ */ _(Sn, {
		bounds: "parent",
		cancel: `#${v}`,
		minHeight: 50,
		minWidth: 50,
		onDrag: (t, { x: r, y: a }) => {
			yn(_n(o.viewport, e), {
				...n,
				x: r,
				y: a
			}) && i({
				x: r,
				y: a
			});
		},
		onResize: (t, n, { offsetHeight: r, offsetWidth: a }, s, { x: c, y: l }) => {
			yn(_n(o.viewport, e), {
				x: c,
				y: l,
				w: a,
				h: r
			}) && i({
				x: c,
				y: l,
				w: a,
				h: r
			});
		},
		position: {
			x: n.x,
			y: n.y
		},
		resizeHandleComponent: {
			bottomLeft: /* @__PURE__ */ _(xn, {}),
			bottomRight: /* @__PURE__ */ _(xn, {}),
			topLeft: /* @__PURE__ */ _(xn, {}),
			topRight: /* @__PURE__ */ _(xn, {})
		},
		size: {
			height: n.h,
			width: n.w
		},
		children: /* @__PURE__ */ _(Cn, {
			"aria-expanded": d,
			"aria-label": m("imageCropper.shareLinkToSelectedRegion"),
			id: v,
			onClick: () => {
				let r = bn(o.viewport, e, n);
				r && (i(r), a({
					...t,
					dialogOpen: !0
				}));
			},
			buttonOutside: n.x > 40,
			children: /* @__PURE__ */ _(Ze, {})
		})
	});
};
wn.propTypes = {
	canvasWorld: G.default.shape({
		canvasAtPoint: G.default.func.isRequired,
		canvases: G.default.arrayOf(G.default.shape({
			getHeight: G.default.func.isRequired,
			getWidth: G.default.func.isRequired,
			id: G.default.string.isRequired
		})).isRequired,
		canvasToWorldCoordinates: G.default.func.isRequired,
		worldBounds: G.default.func.isRequired
	}),
	config: G.default.shape({
		active: G.default.bool.isRequired,
		dialogOpen: G.default.bool.isRequired,
		enabled: G.default.bool.isRequired
	}).isRequired,
	croppingRegion: G.default.shape({
		x: G.default.number,
		y: G.default.number,
		w: G.default.number,
		h: G.default.number
	}).isRequired,
	resetRotation: G.default.func.isRequired,
	setCroppingRegion: G.default.func.isRequired,
	updateConfig: G.default.func.isRequired,
	viewer: G.default.shape({
		viewport: G.default.shape({
			getCenter: G.default.func.isRequired,
			pixelFromPoint: G.default.func.isRequired,
			pointFromPixel: G.default.func.isRequired
		}).isRequired,
		world: G.default.shape({ getItemAt: G.default.func.isRequired }).isRequired
	}),
	viewerConfig: G.default.shape({ rotation: G.default.number }).isRequired,
	viewType: G.default.string.isRequired,
	windowId: G.default.string.isRequired
};
//#endregion
//#region src/locales.js
var Tn = {
	de: { imageCropper: {
		activate: "Auswahl eines Bildausschnitts aktivieren",
		close: "Schließen",
		copiedToClipboard: "Erfolgreich in die Zwischenablage kopiert",
		copyToClipboard: "In die Zwischenablage kopieren",
		deactivate: "Auswahl eines Bildausschnitts deaktivieren",
		mirror: "Bild spiegeln",
		noteRights: "Bitte beachten Sie den Rechtehinweis",
		noteRights_plural: "Bitte beachten Sie die Rechtehinweise",
		options: "Optionen",
		preview: {
			label: "Vorschau",
			link: "Mit oben ausgewählten Optionen anzeigen"
		},
		quality: {
			bitonal: "bitonal",
			color: "farbig",
			default: "Voreinstellung",
			gray: "in Graustufen",
			label: "Qualität"
		},
		reflection: "Spiegelung",
		rotation: "Rotation",
		share: {
			envelope: "Per Mail teilen",
			facebook: "Auf Facebook teilen",
			pinterest: "Auf Pinterest teilen",
			whatsapp: "Per WhatsApp teilen",
			x: "Auf X teilen"
		},
		shareLinkToSelectedRegion: "Link zum ausgewählten Ausschnitt teilen",
		size: "Größe"
	} },
	en: { imageCropper: {
		activate: "Activate selection of an image region",
		close: "Close",
		copiedToClipboard: "Copied successfully to the clipboard",
		copyToClipboard: "Copy to the clipboard",
		deactivate: "Deactivate selection of an image region",
		mirror: "Mirror image",
		noteRights: "Please note the rights statement",
		noteRights_plural: "Please note the rights statements",
		options: "Options",
		preview: {
			label: "Preview",
			link: "Show with options selected above"
		},
		quality: {
			bitonal: "bitonal",
			color: "colored",
			default: "preset",
			gray: "in grayscale",
			label: "Quality"
		},
		reflection: "Reflection",
		rotation: "Rotation",
		share: {
			envelope: "Share via mail",
			facebook: "Share on Facebook",
			pinterest: "Share on Pinterest",
			whatsapp: "Share via WhatsApp",
			x: "Share on X"
		},
		shareLinkToSelectedRegion: "Share link to the selected region",
		size: "Size"
	} }
}, En = { SET_CROPPING_REGION: "mirador-imagecropper/SET_CROPPING_REGION" }, Dn = (e, t) => ({
	region: t,
	type: En.SET_CROPPING_REGION,
	windowId: e
}), On = (e = {}, t = {}) => {
	switch (t.type) {
		case En.SET_CROPPING_REGION: return {
			...e,
			[t.windowId]: {
				...e[t.windowId],
				...t.region
			}
		};
		default: return e;
	}
}, kn = function(e) {
	return "@@redux-saga/" + e;
}, An = /*#__PURE__*/ kn("IO"), jn = /*#__PURE__*/ kn("MULTICAST"), Mn = function(e) {
	return e == null;
}, Nn = function(e) {
	return e != null;
}, $ = function(e) {
	return typeof e == "function";
}, Pn = function(e) {
	return typeof e == "string";
}, Fn = Array.isArray, In = function(e) {
	return e && (Pn(e) || zn(e) || $(e) || Fn(e) && e.every(In));
}, Ln = function(e) {
	return e && $(e.take) && $(e.close);
}, Rn = function(e) {
	return $(e) && e.hasOwnProperty("toString");
}, zn = function(e) {
	return !!e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype;
}, Bn = function(e) {
	return Ln(e) && e[jn];
}, Vn = function(e) {
	throw e;
}, Hn = function(e) {
	return {
		value: e,
		done: !0
	};
};
function Un(e, t, n) {
	t === void 0 && (t = Vn), n === void 0 && (n = "iterator");
	var r = {
		meta: { name: n },
		next: e,
		throw: t,
		return: Hn,
		isSagaIterator: !0
	};
	return typeof Symbol < "u" && (r[Symbol.iterator] = function() {
		return r;
	}), r;
}
var Wn = "TAKE", Gn = "FORK", Kn = function(e, t) {
	var n = {};
	return n[An] = !0, n.combinator = !1, n.type = e, n.payload = t, n;
};
function qn(e, t) {
	if (e === void 0 && (e = "*"), In(e)) return Nn(t) && console.warn("take(pattern) takes one argument but two were provided. Consider passing an array for listening to several action types"), Kn(Wn, { pattern: e });
	if (Bn(e) && Nn(t) && In(t)) return Kn(Wn, {
		channel: e,
		pattern: t
	});
	if (Ln(e)) return Nn(t) && console.warn("take(channel) takes one argument but two were provided. Second argument is ignored."), Kn(Wn, { channel: e });
}
function Jn(e, t) {
	return Mn(t) && (t = e, e = void 0), Kn("PUT", {
		channel: e,
		action: t
	});
}
function Yn(e, t) {
	var n = null, r;
	return $(e) ? r = e : (Fn(e) ? (n = e[0], r = e[1]) : (n = e.context, r = e.fn), n && Pn(r) && $(n[r]) && (r = n[r])), {
		context: n,
		fn: r,
		args: t
	};
}
function Xn(e) {
	return Kn(Gn, Yn(e, [...arguments].slice(1)));
}
//#endregion
//#region node_modules/@redux-saga/core/effects/dist/redux-saga-core-effects.esm.js
var Zn = function(e) {
	return {
		done: !0,
		value: e
	};
}, Qn = {};
function $n(e) {
	return Ln(e) ? "channel" : Rn(e) ? String(e) : $(e) ? e.name : String(e);
}
function er(e, t, n) {
	var r, i, a, o = t;
	function s(t, n) {
		if (o === Qn) return Zn(t);
		if (n && !i) throw o = Qn, n;
		r && r(t);
		var s = n ? e[i](n) : e[o]();
		return o = s.nextState, a = s.effect, r = s.stateUpdater, i = s.errorState, o === Qn ? Zn(t) : a;
	}
	return Un(s, function(e) {
		return s(null, e);
	}, n);
}
function tr(e, t) {
	var n = [...arguments].slice(2), r = {
		done: !1,
		value: qn(e)
	}, i = function(e) {
		return {
			done: !1,
			value: Xn.apply(void 0, [t].concat(n, [e]))
		};
	}, a, o = function(e) {
		return a = e;
	};
	return er({
		q1: function() {
			return {
				nextState: "q2",
				effect: r,
				stateUpdater: o
			};
		},
		q2: function() {
			return {
				nextState: "q1",
				effect: i(a)
			};
		}
	}, "q1", "takeEvery(" + $n(e) + ", " + t.name + ")");
}
function nr(e, t) {
	var n = [...arguments].slice(2);
	return Xn.apply(void 0, [
		tr,
		e,
		t
	].concat(n));
}
//#endregion
//#region node_modules/reselect/dist/reselect.mjs
var rr = 1e3, ir = (e, t) => {
	let n;
	try {
		throw Error();
	} catch (e) {
		({stack: n} = e);
	}
	console.warn(`A function memoized with weakMapMemoize${t ? ` (\`${t}\`)` : ""} has seen over ${e} distinct values for the same primitive argument position.
Results keyed by primitive arguments are held strongly and are only released by \`clearCache()\`, so this cache will keep growing for as long as the function keeps seeing new values.
If it is called with ever-changing primitives (ids, offsets, timestamps), pass the \`maxSize\` option to bound the cache, switch to \`lruMemoize\`, or call \`.clearCache()\` at a suitable point.
See https://reselect.js.org/api/development-only-checks#cachesizecheck for details.`, { stack: n });
}, ar = {
	inputStabilityCheck: "once",
	identityFunctionCheck: "once",
	cacheSizeCheck: "once"
}, or = class {
	constructor(e) {
		this.value = e;
	}
	deref() {
		return this.value;
	}
}, sr = typeof WeakRef > "u" ? or : WeakRef, cr = 0, lr = 1;
function ur() {
	return {
		s: cr,
		v: void 0,
		o: null,
		p: null
	};
}
function dr(e) {
	return e instanceof sr ? e.deref() : e;
}
function fr(e, t = {}) {
	let n = ur(), { resultEqualityCheck: r, maxSize: i } = t, a = i !== void 0;
	if (a && (!Number.isInteger(i) || i < 1)) throw TypeError(`maxSize must be a positive integer, received: ${i}`);
	let o = null, s = 0, c, l = 0, u = !1;
	function d() {
		s >= i && (o = n, n = ur(), s = 0);
	}
	function f() {
		let t = n, { length: i } = arguments;
		for (let n = 0, r = i; n < r; n++) {
			let r = arguments[n];
			if (typeof r == "function" || typeof r == "object" && r) {
				let e = t.o;
				e === null && (t.o = e = /* @__PURE__ */ new WeakMap());
				let n = e.get(r);
				n === void 0 ? (t = ur(), e.set(r, t)) : t = n;
			} else {
				let n = t.p;
				n === null && (t.p = n = /* @__PURE__ */ new Map());
				let i = n.get(r);
				if (i === void 0) {
					if (t = ur(), n.set(r, t), s++, process.env.NODE_ENV !== "production" && n.size > rr) {
						let { cacheSizeCheck: t } = ar;
						(t === "always" || t === "once" && !u) && (u = !0, ir(n.size, e.name));
					}
				} else t = i;
			}
		}
		if (t.s === lr) return t.v;
		if (o !== null) {
			let e = o;
			for (let t = 0, n = i; t < n; t++) {
				let n = arguments[t], r;
				if (typeof n == "function" || typeof n == "object" && n) {
					let t = e.o;
					r = t === null ? void 0 : t.get(n);
				} else {
					let t = e.p;
					r = t === null ? void 0 : t.get(n);
				}
				if (r === void 0) {
					e = null;
					break;
				}
				e = r;
			}
			if (e !== null && e.s === lr) {
				let n = t;
				return n.s = lr, n.v = e.v, d(), e.v;
			}
		}
		let f = t, p = e.apply(null, arguments);
		if (l++, r) {
			let e = dr(c);
			e != null && r(e, p) && (p = e, l !== 0 && l--), c = typeof p == "object" && p || typeof p == "function" ? /* @__PURE__ */ new sr(p) : p;
		}
		return f.s = lr, f.v = p, a && d(), p;
	}
	return f.clearCache = () => {
		n = ur(), o = null, s = 0, f.resetResultsCount(), process.env.NODE_ENV !== "production" && (u = !1);
	}, f.resultsCount = () => l, f.resetResultsCount = () => {
		l = 0;
	}, f;
}
var pr = (e, t, n) => {
	if (t.length === 1 && t[0] === n) {
		let t = !1;
		try {
			let n = {};
			e(n) === n && (t = !0);
		} catch {}
		if (t) {
			let e;
			try {
				throw Error();
			} catch (t) {
				({stack: e} = t);
			}
			console.warn("The result function returned its own inputs without modification. e.g\n`createSelector([state => state.todos], todos => todos)`\nThis could lead to inefficient memoization and unnecessary re-renders.\nEnsure transformation logic is in the result function, and extraction logic is in the input selectors.", { stack: e });
		}
	}
}, mr = (e) => {
	if (typeof e != "object" || !e || !("resultEqualityCheck" in e)) return e;
	let t = { ...e };
	return delete t.resultEqualityCheck, t;
}, hr = (e, t, n) => {
	let { memoize: r, memoizeOptions: i } = t, { inputSelectorResults: a, inputSelectorResultsCopy: o } = e, s = [], { length: c } = i;
	for (let e = 0; e < c; e++) s.push(mr(i[e]));
	let l = r(() => ({}), ...s);
	if (l.apply(null, a) !== l.apply(null, o)) {
		let e;
		try {
			throw Error();
		} catch (t) {
			({stack: e} = t);
		}
		console.warn("An input selector returned a different result when passed same arguments.\nThis means your output selector will likely run more frequently than intended.\nAvoid returning a new reference inside your input selector, e.g.\n`createSelector([state => state.todos.map(todo => todo.id)], todoIds => todoIds.length)`", {
			arguments: n,
			firstInputs: a,
			secondInputs: o,
			stack: e
		});
	}
};
function gr(e, t = `expected a function, instead received ${typeof e}`) {
	if (typeof e != "function") throw TypeError(t);
}
function _r(e, t = "expected all items to be functions, instead received the following types: ") {
	if (!e.every((e) => typeof e == "function")) {
		let n = e.map((e) => typeof e == "function" ? `function ${e.name || "unnamed"}()` : typeof e).join(", ");
		throw TypeError(`${t}[${n}]`);
	}
}
var vr = (e) => Array.isArray(e) ? e : [e];
function yr(e) {
	let t = Array.isArray(e[0]) ? e[0] : e;
	return _r(t, "createSelector expects all input-selectors to be functions, but received the following types: "), t;
}
function br(e, t) {
	let n = [], { length: r } = e;
	for (let i = 0; i < r; i++) n.push(e[i].apply(null, t));
	return n;
}
function xr(e, ...t) {
	let n = typeof e == "function" ? {
		memoize: e,
		memoizeOptions: t
	} : e, r = (...e) => {
		let t = 0, r = 0, i, a = {}, o = e.pop();
		typeof o == "object" && (a = o, o = e.pop()), gr(o, `createSelector expects an output function after the inputs, but received: [${typeof o}]`);
		let s = {
			...n,
			...a
		}, { memoize: c, memoizeOptions: l = [], argsMemoize: u = fr, argsMemoizeOptions: d = [] } = s, f = vr(l), p = vr(d), m = yr(e), h = c(function() {
			return t++, o.apply(null, arguments);
		}, ...f), g = !0, _ = u(function() {
			r++;
			let { length: e } = m, t = Array(e);
			for (let n = 0; n < e; n++) t[n] = m[n].apply(null, arguments);
			if (i = h.apply(null, t), process.env.NODE_ENV !== "production") {
				let { devModeChecks: e } = s, n = e !== void 0 && Object.prototype.hasOwnProperty.call(e, "identityFunctionCheck") ? e.identityFunctionCheck : ar.identityFunctionCheck, r = e !== void 0 && Object.prototype.hasOwnProperty.call(e, "inputStabilityCheck") ? e.inputStabilityCheck : ar.inputStabilityCheck;
				(n === "always" || n === "once" && g) && pr(o, t, i), (r === "always" || r === "once" && g) && hr({
					inputSelectorResults: t,
					inputSelectorResultsCopy: br(m, arguments)
				}, {
					memoize: c,
					memoizeOptions: f
				}, arguments), g &&= !1;
			}
			return i;
		}, ...p);
		return Object.assign(_, {
			resultFunc: o,
			memoizedResultFunc: h,
			dependencies: m,
			dependencyRecomputations: () => r,
			resetDependencyRecomputations: () => {
				r = 0;
			},
			lastResult: () => i,
			recomputations: () => t,
			resetRecomputations: () => {
				t = 0;
			},
			memoize: c,
			argsMemoize: u
		});
	};
	return Object.assign(r, { withTypes: () => r }), r;
}
var Sr = /* @__PURE__ */ xr(fr), Cr = {
	active: !1,
	dialogOpen: !1,
	enabled: !0,
	roundingPrecision: 5,
	showRightsInformation: !0
}, wr = {
	x: 0,
	y: 0,
	w: 0,
	h: 0
}, Tr = (e, { windowId: t }) => (f(e).croppingRegions ?? {})[t] ?? wr, Er = Sr([u], ({ imageCropper: e = {} }) => {
	let { roundingPrecision: t } = e;
	return (typeof t != "number" || t < 0 || t > 20) && (t = 5), {
		...Cr,
		...e,
		roundingPrecision: t
	};
});
//#endregion
//#region src/state/sagas.js
function* Dr({ windowId: e }) {
	yield Jn(Dn(e, wr));
}
function* Or() {
	yield nr(e.SET_CANVAS, Dr);
}
//#endregion
//#region src/index.js
var kr = (e, t) => l(e, { windowId: t }) ?? {}, Ar = [
	{
		component: Ne,
		config: { translations: Tn },
		mapDispatchToProps: (e, { windowId: t }) => ({ updateConfig: (n) => e(m(t, { imageCropper: n })) }),
		mapStateToProps: (e, { windowId: t }) => ({
			config: Er(e, { windowId: t }),
			viewType: d(e, { windowId: t })
		}),
		mode: "add",
		target: "WindowTopBarPluginArea"
	},
	{
		component: Xe,
		config: { translations: Tn },
		mapDispatchToProps: (e, { windowId: t }) => ({ updateConfig: (n) => e(m(t, { imageCropper: n })) }),
		mapStateToProps: (e, { windowId: t }) => ({
			canvases: a(e, { windowId: t }).canvases,
			config: Er(e, { windowId: t }),
			containerId: i(e),
			croppingRegion: Tr(e, { windowId: t }),
			label: o(e, { windowId: t }),
			requiredStatement: s(e, { windowId: t }),
			rights: c(e, { windowId: t }),
			viewType: d(e, { windowId: t })
		}),
		mode: "add",
		target: "Window"
	},
	{
		component: wn,
		config: { translations: Tn },
		mapDispatchToProps: (e, { windowId: t }) => ({
			resetRotation: () => {
				e(p(t, { rotation: 0 }));
			},
			setCroppingRegion: (n) => {
				e(Dn(t, n));
			},
			updateConfig: (n) => e(m(t, { imageCropper: n }))
		}),
		mapStateToProps: (e, { windowId: t }) => ({
			canvasWorld: a(e, { windowId: t }),
			config: Er(e, { windowId: t }),
			croppingRegion: Tr(e, { windowId: t }),
			viewerConfig: kr(e, t),
			viewType: d(e, { windowId: t }),
			windowId: t
		}),
		mode: "add",
		reducers: { croppingRegions: On },
		saga: Or,
		target: "OpenSeadragonViewer"
	}
];
//#endregion
export { Ar as default };
