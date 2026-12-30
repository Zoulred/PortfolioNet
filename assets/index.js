const __vite__mapDeps = (i, m=__vite__mapDeps, d=(m.f || (m.f = ["assets/Game-CkE05_2A.js", "assets/three-CkX9JRrp.js", "assets/Game-Crhfh1ny.css"]))) => i.map(i => d[i]);
(function() {
    const x = document.createElement("link").relList;
    if (x && x.supports && x.supports("modulepreload"))
        return;
    for (const D of document.querySelectorAll('link[rel="modulepreload"]'))
        h(D);
    new MutationObserver(D => {
        for (const O of D)
            if (O.type === "childList")
                for (const H of O.addedNodes)
                    H.tagName === "LINK" && H.rel === "modulepreload" && h(H)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function N(D) {
        const O = {};
        return D.integrity && (O.integrity = D.integrity),
        D.referrerPolicy && (O.referrerPolicy = D.referrerPolicy),
        D.crossOrigin === "use-credentials" ? O.credentials = "include" : D.crossOrigin === "anonymous" ? O.credentials = "omit" : O.credentials = "same-origin",
        O
    }
    function h(D) {
        if (D.ep)
            return;
        D.ep = !0;
        const O = N(D);
        fetch(D.href, O)
    }
}
)();
function Hm(f) {
    return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f
}
var Co = {
    exports: {}
}
  , ou = {};
var sh;
function wm() {
    if (sh)
        return ou;
    sh = 1;
    var f = Symbol.for("react.transitional.element")
      , x = Symbol.for("react.fragment");
    function N(h, D, O) {
        var H = null;
        if (O !== void 0 && (H = "" + O),
        D.key !== void 0 && (H = "" + D.key),
        "key" in D) {
            O = {};
            for (var K in D)
                K !== "key" && (O[K] = D[K])
        } else
            O = D;
        return D = O.ref,
        {
            $$typeof: f,
            type: h,
            key: H,
            ref: D !== void 0 ? D : null,
            props: O
        }
    }
    return ou.Fragment = x,
    ou.jsx = N,
    ou.jsxs = N,
    ou
}
var dh;
function Bm() {
    return dh || (dh = 1,
    Co.exports = wm()),
    Co.exports
}
var o = Bm()
  , Mo = {
    exports: {}
}
  , W = {};
var hh;
function Lm() {
    if (hh)
        return W;
    hh = 1;
    var f = Symbol.for("react.transitional.element")
      , x = Symbol.for("react.portal")
      , N = Symbol.for("react.fragment")
      , h = Symbol.for("react.strict_mode")
      , D = Symbol.for("react.profiler")
      , O = Symbol.for("react.consumer")
      , H = Symbol.for("react.context")
      , K = Symbol.for("react.forward_ref")
      , Q = Symbol.for("react.suspense")
      , V = Symbol.for("react.memo")
      , A = Symbol.for("react.lazy")
      , b = Symbol.for("react.activity")
      , M = Symbol.for("react.view_transition")
      , I = Symbol.iterator;
    function Ct(d) {
        return d === null || typeof d != "object" ? null : (d = I && d[I] || d["@@iterator"],
        typeof d == "function" ? d : null)
    }
    var Nt = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , F = Object.assign
      , yt = {};
    function Mt(d, z, q) {
        this.props = d,
        this.context = z,
        this.refs = yt,
        this.updater = q || Nt
    }
    Mt.prototype.isReactComponent = {},
    Mt.prototype.setState = function(d, z) {
        if (typeof d != "object" && typeof d != "function" && d != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, d, z, "setState")
    }
    ,
    Mt.prototype.forceUpdate = function(d) {
        this.updater.enqueueForceUpdate(this, d, "forceUpdate")
    }
    ;
    function fl() {}
    fl.prototype = Mt.prototype;
    function ol(d, z, q) {
        this.props = d,
        this.context = z,
        this.refs = yt,
        this.updater = q || Nt
    }
    var nt = ol.prototype = new fl;
    nt.constructor = ol,
    F(nt, Mt.prototype),
    nt.isPureReactComponent = !0;
    var P = Array.isArray;
    function w() {}
    var k = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , et = Object.prototype.hasOwnProperty;
    function Bt(d, z, q) {
        var Y = q.ref;
        return {
            $$typeof: f,
            type: d,
            key: z,
            ref: Y !== void 0 ? Y : null,
            props: q
        }
    }
    function Kt(d, z) {
        return Bt(d.type, z, d.props)
    }
    function al(d) {
        return typeof d == "object" && d !== null && d.$$typeof === f
    }
    function gl(d) {
        var z = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + d.replace(/[=:]/g, function(q) {
            return z[q]
        })
    }
    var jt = /\/+/g;
    function Et(d, z) {
        return typeof d == "object" && d !== null && d.key != null ? gl("" + d.key) : z.toString(36)
    }
    function j(d) {
        switch (d.status) {
        case "fulfilled":
            return d.value;
        case "rejected":
            throw d.reason;
        default:
            switch (typeof d.status == "string" ? d.then(w, w) : (d.status = "pending",
            d.then(function(z) {
                d.status === "pending" && (d.status = "fulfilled",
                d.value = z)
            }, function(z) {
                d.status === "pending" && (d.status = "rejected",
                d.reason = z)
            })),
            d.status) {
            case "fulfilled":
                return d.value;
            case "rejected":
                throw d.reason
            }
        }
        throw d
    }
    function G(d, z, q, Y, rt) {
        var dt = typeof d;
        (dt === "undefined" || dt === "boolean") && (d = null);
        var mt = !1;
        if (d === null)
            mt = !0;
        else
            switch (dt) {
            case "bigint":
            case "string":
            case "number":
                mt = !0;
                break;
            case "object":
                switch (d.$$typeof) {
                case f:
                case x:
                    mt = !0;
                    break;
                case A:
                    return mt = d._init,
                    G(mt(d._payload), z, q, Y, rt)
                }
            }
        if (mt)
            return rt = rt(d),
            mt = Y === "" ? "." + Et(d, 0) : Y,
            P(rt) ? (q = "",
            mt != null && (q = mt.replace(jt, "$&/") + "/"),
            G(rt, z, q, "", function(ie) {
                return ie
            })) : rt != null && (al(rt) && (rt = Kt(rt, q + (rt.key == null || d && d.key === rt.key ? "" : ("" + rt.key).replace(jt, "$&/") + "/") + mt)),
            z.push(rt)),
            1;
        mt = 0;
        var B = Y === "" ? "." : Y + ":";
        if (P(d))
            for (var J = 0; J < d.length; J++)
                Y = d[J],
                dt = B + Et(Y, J),
                mt += G(Y, z, q, dt, rt);
        else if (J = Ct(d),
        typeof J == "function")
            for (d = J.call(d),
            J = 0; !(Y = d.next()).done; )
                Y = Y.value,
                dt = B + Et(Y, J++),
                mt += G(Y, z, q, dt, rt);
        else if (dt === "object") {
            if (typeof d.then == "function")
                return G(j(d), z, q, Y, rt);
            throw z = String(d),
            Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.")
        }
        return mt
    }
    function X(d, z, q) {
        if (d == null)
            return d;
        var Y = []
          , rt = 0;
        return G(d, Y, "", "", function(dt) {
            return z.call(q, dt, rt++)
        }),
        Y
    }
    function pt(d) {
        if (d._status === -1) {
            var z = d._result
              , q = z();
            q.then(function(Y) {
                (d._status === 0 || d._status === -1) && (d._status = 1,
                d._result = Y,
                q.status === void 0 && (q.status = "fulfilled",
                q.value = Y))
            }, function(Y) {
                (d._status === 0 || d._status === -1) && (d._status = 2,
                d._result = Y,
                q.status === void 0 && (q.status = "rejected",
                q.reason = Y))
            }),
            d._status === -1 && (d._status = 0,
            d._result = q)
        }
        if (d._status === 1)
            return d._result.default;
        throw d._result
    }
    var st = typeof reportError == "function" ? reportError : function(d) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var z = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
                error: d
            });
            if (!window.dispatchEvent(z))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", d);
            return
        }
        console.error(d)
    }
    ;
    function pl(d) {
        var z = k.T
          , q = {};
        q.types = z !== null ? z.types : null,
        k.T = q;
        try {
            var Y = d()
              , rt = k.S;
            rt !== null && rt(q, Y),
            typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(w, st)
        } catch (dt) {
            st(dt)
        } finally {
            z !== null && q.types !== null && (z.types = q.types),
            k.T = z
        }
    }
    function ql(d) {
        var z = k.T;
        if (z !== null) {
            var q = z.types;
            q === null ? z.types = [d] : q.indexOf(d) === -1 && q.push(d)
        } else
            pl(ql.bind(null, d))
    }
    var ue = {
        map: X,
        forEach: function(d, z, q) {
            X(d, function() {
                z.apply(this, arguments)
            }, q)
        },
        count: function(d) {
            var z = 0;
            return X(d, function() {
                z++
            }),
            z
        },
        toArray: function(d) {
            return X(d, function(z) {
                return z
            }) || []
        },
        only: function(d) {
            if (!al(d))
                throw Error("React.Children.only expected to receive a single React element child.");
            return d
        }
    };
    return W.Activity = b,
    W.Children = ue,
    W.Component = Mt,
    W.Fragment = N,
    W.Profiler = D,
    W.PureComponent = ol,
    W.StrictMode = h,
    W.Suspense = Q,
    W.ViewTransition = M,
    W.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k,
    W.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(d) {
            return k.H.useMemoCache(d)
        }
    },
    W.addTransitionType = ql,
    W.cache = function(d) {
        return function() {
            return d.apply(null, arguments)
        }
    }
    ,
    W.cacheSignal = function() {
        return null
    }
    ,
    W.cloneElement = function(d, z, q) {
        if (d == null)
            throw Error("The argument must be a React element, but you passed " + d + ".");
        var Y = F({}, d.props)
          , rt = d.key;
        if (z != null)
            for (dt in z.key !== void 0 && (rt = "" + z.key),
            z)
                !et.call(z, dt) || dt === "key" || dt === "__self" || dt === "__source" || dt === "ref" && z.ref === void 0 || (Y[dt] = z[dt]);
        var dt = arguments.length - 2;
        if (dt === 1)
            Y.children = q;
        else if (1 < dt) {
            for (var mt = Array(dt), B = 0; B < dt; B++)
                mt[B] = arguments[B + 2];
            Y.children = mt
        }
        return Bt(d.type, rt, Y)
    }
    ,
    W.createContext = function(d) {
        return d = {
            $$typeof: H,
            _currentValue: d,
            _currentValue2: d,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        d.Provider = d,
        d.Consumer = {
            $$typeof: O,
            _context: d
        },
        d
    }
    ,
    W.createElement = function(d, z, q) {
        var Y, rt = {}, dt = null;
        if (z != null)
            for (Y in z.key !== void 0 && (dt = "" + z.key),
            z)
                et.call(z, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (rt[Y] = z[Y]);
        var mt = arguments.length - 2;
        if (mt === 1)
            rt.children = q;
        else if (1 < mt) {
            for (var B = Array(mt), J = 0; J < mt; J++)
                B[J] = arguments[J + 2];
            rt.children = B
        }
        if (d && d.defaultProps)
            for (Y in mt = d.defaultProps,
            mt)
                rt[Y] === void 0 && (rt[Y] = mt[Y]);
        return Bt(d, dt, rt)
    }
    ,
    W.createRef = function() {
        return {
            current: null
        }
    }
    ,
    W.forwardRef = function(d) {
        return {
            $$typeof: K,
            render: d
        }
    }
    ,
    W.isValidElement = al,
    W.lazy = function(d) {
        return {
            $$typeof: A,
            _payload: {
                _status: -1,
                _result: d
            },
            _init: pt
        }
    }
    ,
    W.memo = function(d, z) {
        return {
            $$typeof: V,
            type: d,
            compare: z === void 0 ? null : z
        }
    }
    ,
    W.startTransition = pl,
    W.unstable_useCacheRefresh = function() {
        return k.H.useCacheRefresh()
    }
    ,
    W.use = function(d) {
        return k.H.use(d)
    }
    ,
    W.useActionState = function(d, z, q) {
        return k.H.useActionState(d, z, q)
    }
    ,
    W.useCallback = function(d, z) {
        return k.H.useCallback(d, z)
    }
    ,
    W.useContext = function(d) {
        return k.H.useContext(d)
    }
    ,
    W.useDebugValue = function() {}
    ,
    W.useDeferredValue = function(d, z) {
        return k.H.useDeferredValue(d, z)
    }
    ,
    W.useEffect = function(d, z) {
        return k.H.useEffect(d, z)
    }
    ,
    W.useEffectEvent = function(d) {
        return k.H.useEffectEvent(d)
    }
    ,
    W.useId = function() {
        return k.H.useId()
    }
    ,
    W.useImperativeHandle = function(d, z, q) {
        return k.H.useImperativeHandle(d, z, q)
    }
    ,
    W.useInsertionEffect = function(d, z) {
        return k.H.useInsertionEffect(d, z)
    }
    ,
    W.useLayoutEffect = function(d, z) {
        return k.H.useLayoutEffect(d, z)
    }
    ,
    W.useMemo = function(d, z) {
        return k.H.useMemo(d, z)
    }
    ,
    W.useOptimistic = function(d, z) {
        return k.H.useOptimistic(d, z)
    }
    ,
    W.useReducer = function(d, z, q) {
        return k.H.useReducer(d, z, q)
    }
    ,
    W.useRef = function(d) {
        return k.H.useRef(d)
    }
    ,
    W.useState = function(d) {
        return k.H.useState(d)
    }
    ,
    W.useSyncExternalStore = function(d, z, q) {
        return k.H.useSyncExternalStore(d, z, q)
    }
    ,
    W.useTransition = function() {
        return k.H.useTransition()
    }
    ,
    W.version = "19.3.1",
    W
}
var mh;
function qo() {
    return mh || (mh = 1,
    Mo.exports = Lm()),
    Mo.exports
}
var $ = qo();
const Ta = Hm($);
var Do = {
    exports: {}
}
  , ru = {}
  , Ro = {
    exports: {}
}
  , Uo = {};
var vh;
function qm() {
    return vh || (vh = 1,
    (function(f) {
        function x(j, G) {
            var X = j.length;
            j.push(G);
            t: for (; 0 < X; ) {
                var pt = X - 1 >>> 1
                  , st = j[pt];
                if (0 < D(st, G))
                    j[pt] = G,
                    j[X] = st,
                    X = pt;
                else
                    break t
            }
        }
        function N(j) {
            return j.length === 0 ? null : j[0]
        }
        function h(j) {
            if (j.length === 0)
                return null;
            var G = j[0]
              , X = j.pop();
            if (X !== G) {
                j[0] = X;
                t: for (var pt = 0, st = j.length, pl = st >>> 1; pt < pl; ) {
                    var ql = 2 * (pt + 1) - 1
                      , ue = j[ql]
                      , d = ql + 1
                      , z = j[d];
                    if (0 > D(ue, X))
                        d < st && 0 > D(z, ue) ? (j[pt] = z,
                        j[d] = X,
                        pt = d) : (j[pt] = ue,
                        j[ql] = X,
                        pt = ql);
                    else if (d < st && 0 > D(z, X))
                        j[pt] = z,
                        j[d] = X,
                        pt = d;
                    else
                        break t
                }
            }
            return G
        }
        function D(j, G) {
            var X = j.sortIndex - G.sortIndex;
            return X !== 0 ? X : j.id - G.id
        }
        if (f.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var O = performance;
            f.unstable_now = function() {
                return O.now()
            }
        } else {
            var H = Date
              , K = H.now();
            f.unstable_now = function() {
                return H.now() - K
            }
        }
        var Q = []
          , V = []
          , A = 1
          , b = null
          , M = 3
          , I = !1
          , Ct = !1
          , Nt = !1
          , F = !1
          , yt = typeof setTimeout == "function" ? setTimeout : null
          , Mt = typeof clearTimeout == "function" ? clearTimeout : null
          , fl = typeof setImmediate < "u" ? setImmediate : null;
        function ol(j) {
            for (var G = N(V); G !== null; ) {
                if (G.callback === null)
                    h(V);
                else if (G.startTime <= j)
                    h(V),
                    G.sortIndex = G.expirationTime,
                    x(Q, G);
                else
                    break;
                G = N(V)
            }
        }
        function nt(j) {
            if (Nt = !1,
            ol(j),
            !Ct)
                if (N(Q) !== null)
                    Ct = !0,
                    P || (P = !0,
                    al());
                else {
                    var G = N(V);
                    G !== null && Et(nt, G.startTime - j)
                }
        }
        var P = !1
          , w = -1
          , k = 5
          , et = -1;
        function Bt() {
            return F ? !0 : !(f.unstable_now() - et < k)
        }
        function Kt() {
            if (F = !1,
            P) {
                var j = f.unstable_now();
                et = j;
                var G = !0;
                try {
                    t: {
                        Ct = !1,
                        Nt && (Nt = !1,
                        Mt(w),
                        w = -1),
                        I = !0;
                        var X = M;
                        try {
                            l: {
                                for (ol(j),
                                b = N(Q); b !== null && !(b.expirationTime > j && Bt()); ) {
                                    var pt = b.callback;
                                    if (typeof pt == "function") {
                                        b.callback = null,
                                        M = b.priorityLevel;
                                        var st = pt(b.expirationTime <= j);
                                        if (j = f.unstable_now(),
                                        typeof st == "function") {
                                            b.callback = st,
                                            ol(j),
                                            G = !0;
                                            break l
                                        }
                                        b === N(Q) && h(Q),
                                        ol(j)
                                    } else
                                        h(Q);
                                    b = N(Q)
                                }
                                if (b !== null)
                                    G = !0;
                                else {
                                    var pl = N(V);
                                    pl !== null && Et(nt, pl.startTime - j),
                                    G = !1
                                }
                            }
                            break t
                        } finally {
                            b = null,
                            M = X,
                            I = !1
                        }
                        G = void 0
                    }
                } finally {
                    G ? al() : P = !1
                }
            }
        }
        var al;
        if (typeof fl == "function")
            al = function() {
                fl(Kt)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var gl = new MessageChannel
              , jt = gl.port2;
            gl.port1.onmessage = Kt,
            al = function() {
                jt.postMessage(null)
            }
        } else
            al = function() {
                yt(Kt, 0)
            }
            ;
        function Et(j, G) {
            w = yt(function() {
                j(f.unstable_now())
            }, G)
        }
        f.unstable_IdlePriority = 5,
        f.unstable_ImmediatePriority = 1,
        f.unstable_LowPriority = 4,
        f.unstable_NormalPriority = 3,
        f.unstable_Profiling = null,
        f.unstable_UserBlockingPriority = 2,
        f.unstable_cancelCallback = function(j) {
            j.callback = null
        }
        ,
        f.unstable_forceFrameRate = function(j) {
            0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : k = 0 < j ? Math.floor(1e3 / j) : 5
        }
        ,
        f.unstable_getCurrentPriorityLevel = function() {
            return M
        }
        ,
        f.unstable_next = function(j) {
            switch (M) {
            case 1:
            case 2:
            case 3:
                var G = 3;
                break;
            default:
                G = M
            }
            var X = M;
            M = G;
            try {
                return j()
            } finally {
                M = X
            }
        }
        ,
        f.unstable_requestPaint = function() {
            F = !0
        }
        ,
        f.unstable_runWithPriority = function(j, G) {
            switch (j) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                j = 3
            }
            var X = M;
            M = j;
            try {
                return G()
            } finally {
                M = X
            }
        }
        ,
        f.unstable_scheduleCallback = function(j, G, X) {
            var pt = f.unstable_now();
            switch (typeof X == "object" && X !== null ? (X = X.delay,
            X = typeof X == "number" && 0 < X ? pt + X : pt) : X = pt,
            j) {
            case 1:
                var st = -1;
                break;
            case 2:
                st = 250;
                break;
            case 5:
                st = 1073741823;
                break;
            case 4:
                st = 1e4;
                break;
            default:
                st = 5e3
            }
            return st = X + st,
            j = {
                id: A++,
                callback: G,
                priorityLevel: j,
                startTime: X,
                expirationTime: st,
                sortIndex: -1
            },
            X > pt ? (j.sortIndex = X,
            x(V, j),
            N(Q) === null && j === N(V) && (Nt ? (Mt(w),
            w = -1) : Nt = !0,
            Et(nt, X - pt))) : (j.sortIndex = st,
            x(Q, j),
            Ct || I || (Ct = !0,
            P || (P = !0,
            al()))),
            j
        }
        ,
        f.unstable_shouldYield = Bt,
        f.unstable_wrapCallback = function(j) {
            var G = M;
            return function() {
                var X = M;
                M = G;
                try {
                    return j.apply(this, arguments)
                } finally {
                    M = X
                }
            }
        }
    }
    )(Uo)),
    Uo
}
var yh;
function Ym() {
    return yh || (yh = 1,
    Ro.exports = qm()),
    Ro.exports
}
var Ho = {
    exports: {}
}
  , ll = {};
var gh;
function Gm() {
    if (gh)
        return ll;
    gh = 1;
    var f = qo();
    function x(A) {
        var b = "https://react.dev/errors/" + A;
        if (1 < arguments.length) {
            b += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var M = 2; M < arguments.length; M++)
                b += "&args[]=" + encodeURIComponent(arguments[M])
        }
        return "Minified React error #" + A + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function N() {}
    var h = {
        d: {
            f: N,
            r: function() {
                throw Error(x(522))
            },
            D: N,
            C: N,
            L: N,
            m: N,
            X: N,
            S: N,
            M: N
        },
        p: 0,
        findDOMNode: null
    }
      , D = Symbol.for("react.portal")
      , O = Symbol.for("react.recoverable")
      , H = Symbol.for("react.optimistic_key");
    function K(A, b, M) {
        var I = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: D,
            key: I == null ? null : I === H ? H : "" + I,
            children: A,
            containerInfo: b,
            implementation: M
        }
    }
    var Q = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function V(A, b) {
        if (A === "font")
            return "";
        if (typeof b == "string")
            return b === "use-credentials" ? b : ""
    }
    return ll.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h,
    ll.browser = function(A) {
        return {
            $$typeof: O,
            _reason: A
        }
    }
    ,
    ll.createPortal = function(A, b) {
        var M = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
            throw Error(x(299));
        return K(A, b, null, M)
    }
    ,
    ll.flushSync = function(A) {
        var b = Q.T
          , M = h.p;
        try {
            if (Q.T = null,
            h.p = 2,
            A)
                return A()
        } finally {
            Q.T = b,
            h.p = M,
            h.d.f()
        }
    }
    ,
    ll.preconnect = function(A, b) {
        typeof A == "string" && (b ? (b = b.crossOrigin,
        b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null,
        h.d.C(A, b))
    }
    ,
    ll.prefetchDNS = function(A) {
        typeof A == "string" && h.d.D(A)
    }
    ,
    ll.preinit = function(A, b) {
        if (typeof A == "string" && b && typeof b.as == "string") {
            var M = b.as
              , I = V(M, b.crossOrigin)
              , Ct = typeof b.integrity == "string" ? b.integrity : void 0
              , Nt = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
            M === "style" ? h.d.S(A, typeof b.precedence == "string" ? b.precedence : void 0, {
                crossOrigin: I,
                integrity: Ct,
                fetchPriority: Nt
            }) : M === "script" && h.d.X(A, {
                crossOrigin: I,
                integrity: Ct,
                fetchPriority: Nt,
                nonce: typeof b.nonce == "string" ? b.nonce : void 0
            })
        }
    }
    ,
    ll.preinitModule = function(A, b) {
        if (typeof A == "string")
            if (typeof b == "object" && b !== null) {
                if (b.as == null || b.as === "script") {
                    var M = V(b.as, b.crossOrigin);
                    h.d.M(A, {
                        crossOrigin: M,
                        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
                        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
                        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
                    })
                }
            } else
                b == null && h.d.M(A)
    }
    ,
    ll.preload = function(A, b) {
        if (typeof A == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
            var M = b.as
              , I = V(M, b.crossOrigin);
            h.d.L(A, M, {
                crossOrigin: I,
                integrity: typeof b.integrity == "string" ? b.integrity : void 0,
                nonce: typeof b.nonce == "string" ? b.nonce : void 0,
                type: typeof b.type == "string" ? b.type : void 0,
                fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
                referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
                imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
                imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
                media: typeof b.media == "string" ? b.media : void 0
            })
        }
    }
    ,
    ll.preloadModule = function(A, b) {
        if (typeof A == "string")
            if (b) {
                var M = V(b.as, b.crossOrigin);
                h.d.m(A, {
                    as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
                    crossOrigin: M,
                    integrity: typeof b.integrity == "string" ? b.integrity : void 0,
                    nonce: typeof b.nonce == "string" ? b.nonce : void 0,
                    fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
                })
            } else
                h.d.m(A)
    }
    ,
    ll.requestFormReset = function(A) {
        h.d.r(A)
    }
    ,
    ll.unstable_batchedUpdates = function(A, b) {
        return A(b)
    }
    ,
    ll.useFormState = function(A, b, M) {
        return Q.H.useFormState(A, b, M)
    }
    ,
    ll.useFormStatus = function() {
        return Q.H.useHostTransitionStatus()
    }
    ,
    ll.version = "19.3.1",
    ll
}
var ph;
function Qm() {
    if (ph)
        return Ho.exports;
    ph = 1;
    function f() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)
            } catch (x) {
                console.error(x)
            }
    }
    return f(),
    Ho.exports = Gm(),
    Ho.exports
}
var Sh;
function km() {
    if (Sh)
        return ru;
    Sh = 1;
    var f = Ym()
      , x = qo()
      , N = Qm();
    function h(t) {
        var l = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            l += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var e = 2; e < arguments.length; e++)
                l += "&args[]=" + encodeURIComponent(arguments[e])
        }
        return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function D(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }
    function O(t) {
        for (var l = t, e = l; e && !e.alternate; )
            l = e,
            (l.flags & 4098) !== 0 && (t = l.return),
            e = l.return;
        for (; l.return; )
            l = l.return;
        return l.tag === 3 ? t : null
    }
    function H(t) {
        if (t.tag === 13) {
            var l = t.memoizedState;
            if (l === null && (t = t.alternate,
            t !== null && (l = t.memoizedState)),
            l !== null)
                return l.dehydrated
        }
        return null
    }
    function K(t) {
        if (t.tag === 31) {
            var l = t.memoizedState;
            if (l === null && (t = t.alternate,
            t !== null && (l = t.memoizedState)),
            l !== null)
                return l.dehydrated
        }
        return null
    }
    function Q(t) {
        if (O(t) !== t)
            throw Error(h(188))
    }
    function V(t) {
        var l = t.alternate;
        if (!l) {
            if (l = O(t),
            l === null)
                throw Error(h(188));
            return l !== t ? null : t
        }
        for (var e = t, a = l; ; ) {
            var n = e.return;
            if (n === null)
                break;
            var u = n.alternate;
            if (u === null) {
                if (a = n.return,
                a !== null) {
                    e = a;
                    continue
                }
                break
            }
            if (n.child === u.child) {
                for (u = n.child; u; ) {
                    if (u === e)
                        return Q(n),
                        t;
                    if (u === a)
                        return Q(n),
                        l;
                    u = u.sibling
                }
                throw Error(h(188))
            }
            if (e.return !== a.return)
                e = n,
                a = u;
            else {
                for (var i = !1, c = n.child; c; ) {
                    if (c === e) {
                        i = !0,
                        e = n,
                        a = u;
                        break
                    }
                    if (c === a) {
                        i = !0,
                        a = n,
                        e = u;
                        break
                    }
                    c = c.sibling
                }
                if (!i) {
                    for (c = u.child; c; ) {
                        if (c === e) {
                            i = !0,
                            e = u,
                            a = n;
                            break
                        }
                        if (c === a) {
                            i = !0,
                            a = u,
                            e = n;
                            break
                        }
                        c = c.sibling
                    }
                    if (!i)
                        throw Error(h(189))
                }
            }
            if (e.alternate !== a)
                throw Error(h(190))
        }
        if (e.tag !== 3)
            throw Error(h(188));
        return e.stateNode.current === e ? t : l
    }
    function A(t) {
        var l = t.tag;
        if (l === 5 || l === 26 || l === 27 || l === 6)
            return t;
        for (t = t.child; t !== null; ) {
            if (l = A(t),
            l !== null)
                return l;
            t = t.sibling
        }
        return null
    }
    function b(t, l, e, a, n, u) {
        for (; t !== null; ) {
            if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (l || t.tag !== 5 && t.tag !== 27) && b(t.child, l, e, a, n, u))
                return !0;
            t = t.sibling
        }
        return !1
    }
    function M(t) {
        for (t = t.return; t !== null; ) {
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
                return t;
            t = t.return
        }
        return null
    }
    function I(t) {
        var l = !1;
        for (t = t.return; t !== null && (t.tag === 4 && (l = !0),
        !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
            t = t.return;
        return l
    }
    function Ct(t) {
        var l = [null, null]
          , e = M(t);
        return e === null || Nt(l, t, e.child, {
            foundSelf: !1
        }),
        l
    }
    function Nt(t, l, e, a) {
        for (; e !== null; ) {
            if (e === l)
                a.foundSelf = !0;
            else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
                if (a.foundSelf)
                    return t[1] = e,
                    !0;
                t[0] = e
            } else if ((e.tag !== 22 || e.memoizedState === null) && Nt(t, l, e.child, a))
                return !0;
            e = e.sibling
        }
        return !1
    }
    function F(t) {
        switch (t.tag) {
        case 5:
        case 27:
        case 6:
            return t.stateNode;
        case 3:
            return t.stateNode.containerInfo;
        default:
            throw Error(h(559))
        }
    }
    var yt = null
      , Mt = null;
    function fl(t, l, e) {
        return t === e ? !0 : t === l ? (yt = t,
        !0) : !1
    }
    function ol(t, l, e) {
        return t === e ? (Mt = t,
        !1) : t === l ? (Mt !== null && (yt = t),
        !0) : !1
    }
    function nt(t) {
        if (t === null)
            return null;
        do
            t = t === null ? null : t.return;
        while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
        return t || null
    }
    function P(t, l, e) {
        for (var a = 0, n = t; n; n = e(n))
            a++;
        n = 0;
        for (var u = l; u; u = e(u))
            n++;
        for (; 0 < a - n; )
            t = e(t),
            a--;
        for (; 0 < n - a; )
            l = e(l),
            n--;
        for (; a--; ) {
            if (t === l || l !== null && t === l.alternate)
                return t;
            t = e(t),
            l = e(l)
        }
        return null
    }
    var w = Object.assign
      , k = Symbol.for("react.element")
      , et = Symbol.for("react.transitional.element")
      , Bt = Symbol.for("react.portal")
      , Kt = Symbol.for("react.fragment")
      , al = Symbol.for("react.strict_mode")
      , gl = Symbol.for("react.profiler")
      , jt = Symbol.for("react.consumer")
      , Et = Symbol.for("react.context")
      , j = Symbol.for("react.forward_ref")
      , G = Symbol.for("react.suspense")
      , X = Symbol.for("react.suspense_list")
      , pt = Symbol.for("react.memo")
      , st = Symbol.for("react.lazy")
      , pl = Symbol.for("react.activity")
      , ql = Symbol.for("react.legacy_hidden")
      , ue = Symbol.for("react.memo_cache_sentinel")
      , d = Symbol.for("react.view_transition")
      , z = Symbol.for("react.recoverable")
      , q = Symbol.iterator;
    function Y(t) {
        return t === null || typeof t != "object" ? null : (t = q && t[q] || t["@@iterator"],
        typeof t == "function" ? t : null)
    }
    var rt = Symbol.for("react.client.reference");
    function dt(t) {
        if (t == null)
            return null;
        if (typeof t == "function")
            return t.$$typeof === rt ? null : t.displayName || t.name || null;
        if (typeof t == "string")
            return t;
        switch (t) {
        case Kt:
            return "Fragment";
        case gl:
            return "Profiler";
        case al:
            return "StrictMode";
        case G:
            return "Suspense";
        case X:
            return "SuspenseList";
        case pl:
            return "Activity";
        case d:
            return "ViewTransition"
        }
        if (typeof t == "object")
            switch (t.$$typeof) {
            case Bt:
                return "Portal";
            case Et:
                return t.displayName || "Context";
            case jt:
                return (t._context.displayName || "Context") + ".Consumer";
            case j:
                var l = t.render;
                return t = t.displayName,
                t || (t = l.displayName || l.name || "",
                t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"),
                t;
            case pt:
                return l = t.displayName || null,
                l !== null ? l : dt(t.type) || "Memo";
            case st:
                l = t._payload,
                t = t._init;
                try {
                    return dt(t(l))
                } catch {}
            }
        return null
    }
    var mt = Array.isArray
      , B = x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , J = N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , ie = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , Ki = []
      , Ea = -1;
    function Zl(t) {
        return {
            current: t
        }
    }
    function Jt(t) {
        0 > Ea || (t.current = Ki[Ea],
        Ki[Ea] = null,
        Ea--)
    }
    function Ot(t, l) {
        Ea++,
        Ki[Ea] = t.current,
        t.current = l
    }
    var Kl = Zl(null)
      , vn = Zl(null)
      , Ee = Zl(null)
      , du = Zl(null);
    function hu(t, l) {
        switch (Ot(Ee, l),
        Ot(vn, t),
        Ot(Kl, null),
        l.nodeType) {
        case 9:
        case 11:
            t = (t = l.documentElement) && (t = t.namespaceURI) ? b0(t) : 0;
            break;
        default:
            if (t = l.tagName,
            l = l.namespaceURI)
                l = b0(l),
                t = T0(l, t);
            else
                switch (t) {
                case "svg":
                    t = 1;
                    break;
                case "math":
                    t = 2;
                    break;
                default:
                    t = 0
                }
        }
        Jt(Kl),
        Ot(Kl, t)
    }
    function xa() {
        Jt(Kl),
        Jt(vn),
        Jt(Ee)
    }
    function Ji(t) {
        var l = t.memoizedState;
        l !== null && (sn._currentValue = l.memoizedState,
        Ot(du, t)),
        l = Kl.current;
        var e = T0(l, t.type);
        l !== e && (Ot(vn, t),
        Ot(Kl, e))
    }
    function mu(t) {
        vn.current === t && (Jt(Kl),
        Jt(vn)),
        du.current === t && (Jt(du),
        sn._currentValue = ie)
    }
    var Wi, Go;
    function xe(t) {
        if (Wi === void 0)
            try {
                throw Error()
            } catch (e) {
                var l = e.stack.trim().match(/\n( *(at )?)/);
                Wi = l && l[1] || "",
                Go = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + Wi + t + Go
    }
    var Fi = !1;
    function $i(t, l) {
        if (!t || Fi)
            return "";
        Fi = !0;
        var e = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var a = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (l) {
                            var E = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(E.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(E, [])
                                } catch (_) {
                                    var m = _
                                }
                                Reflect.construct(t, [], E)
                            } else {
                                try {
                                    E.call()
                                } catch (_) {
                                    m = _
                                }
                                E = !1;
                                try {
                                    var p = Object.getOwnPropertyDescriptor(t.prototype, "props");
                                    Object.defineProperty(t.prototype, "props", {
                                        configurable: !0,
                                        set: function() {
                                            throw Error()
                                        }
                                    }),
                                    E = !0,
                                    new t
                                } finally {
                                    E && (p !== void 0 ? Object.defineProperty(t.prototype, "props", p) : delete t.prototype.props)
                                }
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (_) {
                                m = _
                            }
                            (E = t()) && typeof E.catch == "function" && E.catch(function() {})
                        }
                    } catch (_) {
                        if (_ && m && typeof _.stack == "string")
                            return [_.stack, m.stack]
                    }
                    return [null, null]
                }
            };
            a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var n = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
            n && n.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var u = a.DetermineComponentFrameRoot()
              , i = u[0]
              , c = u[1];
            if (i && c) {
                var r = i.split(`
`)
                  , y = c.split(`
`);
                for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
                    a++;
                for (; n < y.length && !y[n].includes("DetermineComponentFrameRoot"); )
                    n++;
                if (a === r.length || n === y.length)
                    for (a = r.length - 1,
                    n = y.length - 1; 1 <= a && 0 <= n && r[a] !== y[n]; )
                        n--;
                for (; 1 <= a && 0 <= n; a--,
                n--)
                    if (r[a] !== y[n]) {
                        if (a !== 1 || n !== 1)
                            do
                                if (a--,
                                n--,
                                0 > n || r[a] !== y[n]) {
                                    var S = `
` + r[a].replace(" at new ", " at ");
                                    return t.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", t.displayName)),
                                    S
                                }
                            while (1 <= a && 0 <= n);
                        break
                    }
            }
        } finally {
            Fi = !1,
            Error.prepareStackTrace = e
        }
        return (e = t ? t.displayName || t.name : "") ? xe(e) : ""
    }
    function qh(t, l) {
        switch (t.tag) {
        case 26:
        case 27:
        case 5:
            return xe(t.type);
        case 16:
            return xe("Lazy");
        case 13:
            return t.child !== l && l !== null ? xe("Suspense Fallback") : xe("Suspense");
        case 19:
            return xe("SuspenseList");
        case 0:
        case 15:
            return $i(t.type, !1);
        case 11:
            return $i(t.type.render, !1);
        case 1:
            return $i(t.type, !0);
        case 31:
            return xe("Activity");
        case 30:
            return xe("ViewTransition");
        default:
            return ""
        }
    }
    function Qo(t) {
        try {
            var l = ""
              , e = null;
            do
                l += qh(t, e),
                e = t,
                t = t.return;
            while (t);
            return l
        } catch (a) {
            return `
Error generating stack: ` + a.message + `
` + a.stack
        }
    }
    var Ii = Object.prototype.hasOwnProperty
      , Pi = f.unstable_scheduleCallback
      , tc = f.unstable_cancelCallback
      , Yh = f.unstable_shouldYield
      , Gh = f.unstable_requestPaint
      , Sl = f.unstable_now
      , Qh = f.unstable_getCurrentPriorityLevel
      , ko = f.unstable_ImmediatePriority
      , Vo = f.unstable_UserBlockingPriority
      , vu = f.unstable_NormalPriority
      , kh = f.unstable_LowPriority
      , Xo = f.unstable_IdlePriority
      , Vh = f.log
      , Xh = f.unstable_setDisableYieldValue
      , yn = null
      , bl = null;
    function ze(t) {
        if (typeof Vh == "function" && Xh(t),
        bl && typeof bl.setStrictMode == "function")
            try {
                bl.setStrictMode(yn, t)
            } catch {}
    }
    var Tl = Math.clz32 ? Math.clz32 : Jh
      , Zh = Math.log
      , Kh = Math.LN2;
    function Jh(t) {
        return t >>>= 0,
        t === 0 ? 32 : 31 - (Zh(t) / Kh | 0) | 0
    }
    var yu = 256
      , gu = 262144
      , pu = 4194304;
    function Ie(t) {
        var l = t & 42;
        if (l !== 0)
            return l;
        switch (t & -t) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
            return t & -t;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return t & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return t
        }
    }
    function Su(t, l, e) {
        var a = t.pendingLanes;
        if (a === 0)
            return 0;
        var n = 0
          , u = t.suspendedLanes
          , i = t.pingedLanes;
        t = t.warmLanes;
        var c = a & 134217727;
        return c !== 0 ? (a = c & ~u,
        a !== 0 ? n = Ie(a) : (i &= c,
        i !== 0 ? n = Ie(i) : e || (e = c & ~t,
        e !== 0 && (n = Ie(e))))) : (c = a & ~u,
        c !== 0 ? n = Ie(c) : i !== 0 ? n = Ie(i) : e || (e = a & ~t,
        e !== 0 && (n = Ie(e)))),
        n === 0 ? 0 : l !== 0 && l !== n && (l & u) === 0 && (u = n & -n,
        e = l & -l,
        u >= e || u === 32 && (e & 4194048) !== 0) ? l : n
    }
    function gn(t, l) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0
    }
    function Zo(t, l) {
        (l & 8) !== 0 && (l |= l & 32);
        var e = t.entangledLanes;
        if (e !== 0)
            for (t = t.entanglements,
            e &= l; 0 < e; ) {
                var a = 31 - Tl(e)
                  , n = 1 << a;
                l |= t[a],
                e &= ~n
            }
        return l
    }
    function Wh(t, l) {
        switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return l + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return l + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function Ko() {
        var t = pu;
        return pu <<= 1,
        (pu & 62914560) === 0 && (pu = 4194304),
        t
    }
    function lc(t) {
        for (var l = [], e = 0; 31 > e; e++)
            l.push(t);
        return l
    }
    function pn(t, l) {
        t.pendingLanes |= l,
        l !== 268435456 && (t.suspendedLanes = 0,
        t.pingedLanes = 0,
        t.warmLanes = 0)
    }
    function Fh(t, l, e, a, n, u) {
        var i = t.pendingLanes;
        t.pendingLanes = e,
        t.suspendedLanes = 0,
        t.pingedLanes = 0,
        t.warmLanes = 0,
        t.expiredLanes &= e,
        t.entangledLanes &= e,
        t.errorRecoveryDisabledLanes &= e,
        t.shellSuspendCounter = 0;
        var c = t.entanglements
          , r = t.expirationTimes
          , y = t.hiddenUpdates;
        for (e = i & ~e; 0 < e; ) {
            var S = 31 - Tl(e)
              , E = 1 << S;
            c[S] = 0,
            r[S] = -1;
            var m = y[S];
            if (m !== null)
                for (y[S] = null,
                S = 0; S < m.length; S++) {
                    var p = m[S];
                    p !== null && (p.lane &= -536870913)
                }
            e &= ~E
        }
        a !== 0 && Jo(t, a, 0),
        u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~l))
    }
    function Jo(t, l, e) {
        t.pendingLanes |= l,
        t.suspendedLanes &= ~l;
        var a = 31 - Tl(l);
        t.entangledLanes |= l,
        t.entanglements[a] = t.entanglements[a] | 1073741824 | e & 261930
    }
    function Wo(t, l) {
        var e = t.entangledLanes |= l;
        for (t = t.entanglements; e; ) {
            var a = 31 - Tl(e)
              , n = 1 << a;
            n & l | t[a] & l && (t[a] |= l),
            e &= ~n
        }
    }
    function Fo(t, l) {
        var e = l & -l;
        return e = (e & 42) !== 0 ? 1 : ec(e),
        (e & (t.suspendedLanes | l)) !== 0 ? 0 : e
    }
    function ec(t) {
        switch (t) {
        case 2:
            t = 1;
            break;
        case 8:
            t = 4;
            break;
        case 32:
            t = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            t = 128;
            break;
        case 268435456:
            t = 134217728;
            break;
        default:
            t = 0
        }
        return t
    }
    function ac(t) {
        return t &= -t,
        2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function $o() {
        var t = J.p;
        return t !== 0 ? t : (t = window.event,
        t === void 0 ? 32 : nh(t.type))
    }
    function Io(t, l) {
        var e = J.p;
        try {
            return J.p = t,
            l()
        } finally {
            J.p = e
        }
    }
    var ce = Math.random().toString(36).slice(2)
      , Wt = "__reactFiber$" + ce
      , rl = "__reactProps$" + ce
      , za = "__reactContainer$" + ce
      , Po = "__reactEvents$" + ce
      , $h = "__reactListeners$" + ce
      , Ih = "__reactHandles$" + ce
      , tr = "__reactResources$" + ce
      , Sn = "__reactMarker$" + ce
      , bu = "__reactLoad$" + ce;
    function Tu(t) {
        delete t[Wt],
        delete t[rl],
        delete t[$h],
        delete t[Ih]
    }
    function Pe(t) {
        var l;
        if (l = t[Wt])
            return l;
        for (var e = t.parentNode; e; ) {
            if (l = e[za] || e[Wt]) {
                if (e = l.alternate,
                l.child !== null || e !== null && e.child !== null)
                    for (t = L0(t); t !== null; ) {
                        if (e = t[Wt])
                            return e;
                        t = L0(t)
                    }
                return l
            }
            t = e,
            e = t.parentNode
        }
        return null
    }
    function Na(t) {
        if (t = t[Wt] || t[za]) {
            var l = t.tag;
            if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
                return t
        }
        return null
    }
    function bn(t) {
        var l = t.tag;
        if (l === 5 || l === 26 || l === 27 || l === 6)
            return t.stateNode;
        throw Error(h(33))
    }
    function Oa(t) {
        var l = t[tr];
        return l || (l = t[tr] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        l
    }
    function kt(t) {
        t[Sn] = !0
    }
    function lr(t) {
        t[bu] = void 0
    }
    var er = new Set
      , ar = {};
    function ta(t, l) {
        _a(t, l),
        _a(t + "Capture", l)
    }
    function _a(t, l) {
        for (ar[t] = l,
        t = 0; t < l.length; t++)
            er.add(l[t])
    }
    var Ph = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , nr = {}
      , ur = {};
    function t1(t) {
        return Ii.call(ur, t) ? !0 : Ii.call(nr, t) ? !1 : Ph.test(t) ? ur[t] = !0 : (nr[t] = !0,
        !1)
    }
    var ht = !1;
    function ir() {
        var t = ht;
        return ht = !1,
        t
    }
    function Eu(t, l, e) {
        if (t1(l))
            if (e === null)
                t.removeAttribute(l);
            else {
                switch (typeof e) {
                case "undefined":
                case "function":
                case "symbol":
                    t.removeAttribute(l);
                    return;
                case "boolean":
                    var a = l.toLowerCase().slice(0, 5);
                    if (a !== "data-" && a !== "aria-") {
                        t.removeAttribute(l);
                        return
                    }
                }
                t.setAttribute(l, e)
            }
    }
    function xu(t, l, e) {
        if (e === null)
            t.removeAttribute(l);
        else {
            switch (typeof e) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                t.removeAttribute(l);
                return
            }
            t.setAttribute(l, e)
        }
    }
    function fe(t, l, e, a) {
        if (a === null)
            t.removeAttribute(e);
        else {
            switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                t.removeAttribute(e);
                return
            }
            t.setAttributeNS(l, e, a)
        }
    }
    function El(t) {
        switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return t;
        case "object":
            return t;
        default:
            return ""
        }
    }
    function cr(t) {
        var l = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio")
    }
    function l1(t, l, e) {
        var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, l);
        if (!t.hasOwnProperty(l) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
            var n = a.get
              , u = a.set;
            return Object.defineProperty(t, l, {
                configurable: !0,
                get: function() {
                    return n.call(this)
                },
                set: function(i) {
                    e = "" + i,
                    u.call(this, i)
                }
            }),
            Object.defineProperty(t, l, {
                enumerable: a.enumerable
            }),
            {
                getValue: function() {
                    return e
                },
                setValue: function(i) {
                    e = "" + i
                },
                stopTracking: function() {
                    t._valueTracker = null,
                    delete t[l]
                }
            }
        }
    }
    function nc(t) {
        if (!t._valueTracker) {
            var l = cr(t) ? "checked" : "value";
            t._valueTracker = l1(t, l, "" + t[l])
        }
    }
    function fr(t) {
        if (!t)
            return !1;
        var l = t._valueTracker;
        if (!l)
            return !0;
        var e = l.getValue()
          , a = "";
        return t && (a = cr(t) ? t.checked ? "true" : "false" : t.value),
        t = a,
        t !== e ? (l.setValue(t),
        !0) : !1
    }
    var e1 = /[\n"\\]/g;
    function Cl(t) {
        return t.replace(e1, function(l) {
            return "\\" + l.charCodeAt(0).toString(16) + " "
        })
    }
    function uc(t, l, e, a, n, u, i, c) {
        t.name = "",
        i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"),
        l != null ? i === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + El(l)) : t.value !== "" + El(l) && (t.value = "" + El(l)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"),
        l != null ? i === "number" && t.value == l ? ic(t, El(t.value)) : ic(t, El(l)) : e != null ? ic(t, El(e)) : a != null && t.removeAttribute("value"),
        n == null && u != null && (t.defaultChecked = !!u),
        n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"),
        c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + El(c) : t.removeAttribute("name")
    }
    function or(t, l, e, a, n, u, i, c) {
        if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u),
        l != null || e != null) {
            if (!(u !== "submit" && u !== "reset" || l != null)) {
                nc(t);
                return
            }
            e = e != null ? "" + El(e) : "",
            l = l != null ? "" + El(l) : e,
            c || l === t.value || (t.value = l),
            t.defaultValue = l
        }
        a = a ?? n,
        a = typeof a != "function" && typeof a != "symbol" && !!a,
        t.checked = c ? t.checked : !!a,
        t.defaultChecked = !!a,
        i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i),
        nc(t)
    }
    function ic(t, l) {
        t.defaultValue !== "" + l && (t.defaultValue = "" + l)
    }
    function Aa(t, l, e, a) {
        if (t = t.options,
        l) {
            l = {};
            for (var n = 0; n < e.length; n++)
                l["$" + e[n]] = !0;
            for (e = 0; e < t.length; e++)
                n = l.hasOwnProperty("$" + t[e].value),
                t[e].selected !== n && (t[e].selected = n),
                n && a && (t[e].defaultSelected = !0)
        } else {
            for (e = "" + El(e),
            l = null,
            n = 0; n < t.length; n++) {
                if (t[n].value === e) {
                    t[n].selected = !0,
                    a && (t[n].defaultSelected = !0);
                    return
                }
                l !== null || t[n].disabled || (l = t[n])
            }
            l !== null && (l.selected = !0)
        }
    }
    function rr(t, l, e) {
        if (l != null && (l = "" + El(l),
        l !== t.value && (t.value = l),
        e == null)) {
            t.defaultValue !== l && (t.defaultValue = l);
            return
        }
        t.defaultValue = e != null ? "" + El(e) : ""
    }
    function sr(t, l, e, a) {
        if (l == null) {
            if (a != null) {
                if (e != null)
                    throw Error(h(92));
                if (mt(a)) {
                    if (1 < a.length)
                        throw Error(h(93));
                    a = a[0]
                }
                e = a
            }
            e == null && (e = ""),
            l = e
        }
        e = El(l),
        t.defaultValue = e,
        a = t.textContent,
        a === e && a !== "" && a !== null && (t.value = a),
        nc(t)
    }
    function ja(t, l) {
        if (l) {
            var e = t.firstChild;
            if (e && e === t.lastChild && e.nodeType === 3) {
                e.nodeValue = l;
                return
            }
        }
        t.textContent = l
    }
    var a1 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function dr(t, l, e) {
        var a = l.indexOf("--") === 0;
        e == null || typeof e == "boolean" || e === "" ? a ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : a ? t.setProperty(l, e) : typeof e != "number" || e === 0 || a1.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px"
    }
    function hr(t, l, e) {
        if (l != null && typeof l != "object")
            throw Error(h(62));
        if (t = t.style,
        e != null) {
            for (var a in e)
                !e.hasOwnProperty(a) || l != null && l.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "",
                ht = !0);
            for (var n in l)
                a = l[n],
                l.hasOwnProperty(n) && e[n] !== a && (dr(t, n, a),
                ht = !0)
        } else
            for (var u in l)
                l.hasOwnProperty(u) && dr(t, u, l[u])
    }
    function cc(t) {
        if (t.indexOf("-") === -1)
            return !1;
        switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var n1 = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , u1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function zu(t) {
        return u1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }
    function Jl() {}
    var fc = null;
    function oc(t) {
        return t = t.target || t.srcElement || window,
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
    }
    var Ca = null
      , Ma = null;
    function mr(t) {
        var l = Na(t);
        if (l && (t = l.stateNode)) {
            var e = t[rl] || null;
            t: switch (t = l.stateNode,
            l.type) {
            case "input":
                if (uc(t, e.value, e.defaultValue, e.defaultValue, e.checked, e.defaultChecked, e.type, e.name),
                l = e.name,
                e.type === "radio" && l != null) {
                    for (e = t; e.parentNode; )
                        e = e.parentNode;
                    for (e = e.querySelectorAll('input[name="' + Cl("" + l) + '"][type="radio"]'),
                    l = 0; l < e.length; l++) {
                        var a = e[l];
                        if (a !== t && a.form === t.form) {
                            var n = a[rl] || null;
                            if (!n)
                                throw Error(h(90));
                            uc(a, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name)
                        }
                    }
                    for (l = 0; l < e.length; l++)
                        a = e[l],
                        a.form === t.form && fr(a)
                }
                break t;
            case "textarea":
                rr(t, e.value, e.defaultValue);
                break t;
            case "select":
                l = e.value,
                l != null && Aa(t, !!e.multiple, l, !1)
            }
        }
    }
    var rc = !1;
    function vr(t, l, e) {
        if (rc)
            return t(l, e);
        rc = !0;
        try {
            var a = t(l);
            return a
        } finally {
            if (rc = !1,
            (Ca !== null || Ma !== null) && (zi(),
            Ca && (l = Ca,
            t = Ma,
            Ma = Ca = null,
            mr(l),
            t)))
                for (l = 0; l < t.length; l++)
                    mr(t[l])
        }
    }
    function Tn(t, l) {
        var e = t.stateNode;
        if (e === null)
            return null;
        var a = e[rl] || null;
        if (a === null)
            return null;
        e = a[l];
        t: switch (l) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (a = !a.disabled) || (t = t.type,
            a = !(t === "button" || t === "input" || t === "select" || t === "textarea")),
            t = !a;
            break t;
        default:
            t = !1
        }
        if (t)
            return null;
        if (e && typeof e != "function")
            throw Error(h(231, l, typeof e));
        return e
    }
    var oe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , sc = !1;
    if (oe)
        try {
            var En = {};
            Object.defineProperty(En, "passive", {
                get: function() {
                    sc = !0
                }
            }),
            window.addEventListener("test", En, En),
            window.removeEventListener("test", En, En)
        } catch {
            sc = !1
        }
    var Ne = null
      , dc = null
      , Nu = null;
    function yr() {
        if (Nu)
            return Nu;
        var t, l = dc, e = l.length, a, n = "value" in Ne ? Ne.value : Ne.textContent, u = n.length;
        for (t = 0; t < e && l[t] === n[t]; t++)
            ;
        var i = e - t;
        for (a = 1; a <= i && l[e - a] === n[u - a]; a++)
            ;
        return Nu = n.slice(t, 1 < a ? 1 - a : void 0)
    }
    function Ou(t) {
        var l = t.keyCode;
        return "charCode" in t ? (t = t.charCode,
        t === 0 && l === 13 && (t = 13)) : t = l,
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
    }
    function _u() {
        return !0
    }
    function gr() {
        return !1
    }
    function nl(t) {
        function l(e, a, n, u, i) {
            this._reactName = e,
            this._targetInst = n,
            this.type = a,
            this.nativeEvent = u,
            this.target = i,
            this.currentTarget = null;
            for (var c in t)
                t.hasOwnProperty(c) && (e = t[c],
                this[c] = e ? e(u) : u[c]);
            return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? _u : gr,
            this.isPropagationStopped = gr,
            this
        }
        return w(l.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1),
                this.isDefaultPrevented = _u)
            },
            stopPropagation: function() {
                var e = this.nativeEvent;
                e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
                this.isPropagationStopped = _u)
            },
            persist: function() {},
            isPersistent: _u
        }),
        l
    }
    var Oe = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(t) {
            return t.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, Au = nl(Oe), xn = w({}, Oe, {
        view: 0,
        detail: 0
    }), i1 = nl(xn), hc, mc, zn, ju = w({}, xn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: yc,
        button: 0,
        buttons: 0,
        relatedTarget: function(t) {
            return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
        },
        movementX: function(t) {
            return "movementX" in t ? t.movementX : (t !== zn && (zn && t.type === "mousemove" ? (hc = t.screenX - zn.screenX,
            mc = t.screenY - zn.screenY) : mc = hc = 0,
            zn = t),
            hc)
        },
        movementY: function(t) {
            return "movementY" in t ? t.movementY : mc
        }
    }), pr = nl(ju), c1 = w({}, ju, {
        dataTransfer: 0
    }), f1 = nl(c1), o1 = w({}, xn, {
        relatedTarget: 0
    }), vc = nl(o1), r1 = w({}, Oe, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), s1 = nl(r1), d1 = w({}, Oe, {
        clipboardData: function(t) {
            return "clipboardData" in t ? t.clipboardData : window.clipboardData
        }
    }), h1 = nl(d1), m1 = w({}, Oe, {
        data: 0
    }), Sr = nl(m1), v1 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, y1 = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, g1 = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function p1(t) {
        var l = this.nativeEvent;
        return l.getModifierState ? l.getModifierState(t) : (t = g1[t]) ? !!l[t] : !1
    }
    function yc() {
        return p1
    }
    var S1 = w({}, xn, {
        key: function(t) {
            if (t.key) {
                var l = v1[t.key] || t.key;
                if (l !== "Unidentified")
                    return l
            }
            return t.type === "keypress" ? (t = Ou(t),
            t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? y1[t.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: yc,
        charCode: function(t) {
            return t.type === "keypress" ? Ou(t) : 0
        },
        keyCode: function(t) {
            return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        },
        which: function(t) {
            return t.type === "keypress" ? Ou(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        }
    })
      , b1 = nl(S1)
      , T1 = w({}, ju, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , br = nl(T1)
      , E1 = w({}, Oe, {
        submitter: 0
    })
      , x1 = nl(E1)
      , z1 = w({}, xn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: yc
    })
      , N1 = nl(z1)
      , O1 = w({}, Oe, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , _1 = nl(O1)
      , A1 = w({}, ju, {
        deltaX: function(t) {
            return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0
        },
        deltaY: function(t) {
            return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , j1 = nl(A1)
      , C1 = w({}, Oe, {
        newState: 0,
        oldState: 0,
        source: 0
    })
      , M1 = nl(C1)
      , D1 = [9, 13, 27, 32]
      , gc = oe && "CompositionEvent" in window
      , Nn = null;
    oe && "documentMode" in document && (Nn = document.documentMode);
    var R1 = oe && "TextEvent" in window && !Nn
      , Tr = oe && (!gc || Nn && 8 < Nn && 11 >= Nn)
      , Er = " "
      , xr = !1;
    function zr(t, l) {
        switch (t) {
        case "keyup":
            return D1.indexOf(l.keyCode) !== -1;
        case "keydown":
            return l.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function Nr(t) {
        return t = t.detail,
        typeof t == "object" && "data" in t ? t.data : null
    }
    var Da = !1;
    function U1(t, l) {
        switch (t) {
        case "compositionend":
            return Nr(l);
        case "keypress":
            return l.which !== 32 ? null : (xr = !0,
            Er);
        case "textInput":
            return t = l.data,
            t === Er && xr ? null : t;
        default:
            return null
        }
    }
    function H1(t, l) {
        if (Da)
            return t === "compositionend" || !gc && zr(t, l) ? (t = yr(),
            Nu = dc = Ne = null,
            Da = !1,
            t) : null;
        switch (t) {
        case "paste":
            return null;
        case "keypress":
            if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
                if (l.char && 1 < l.char.length)
                    return l.char;
                if (l.which)
                    return String.fromCharCode(l.which)
            }
            return null;
        case "compositionend":
            return Tr && l.locale !== "ko" ? null : l.data;
        default:
            return null
        }
    }
    var w1 = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function Or(t) {
        var l = t && t.nodeName && t.nodeName.toLowerCase();
        return l === "input" ? !!w1[t.type] : l === "textarea"
    }
    function _r(t, l, e, a) {
        Ca ? Ma ? Ma.push(a) : Ma = [a] : Ca = a,
        l = Ci(l, "onChange"),
        0 < l.length && (e = new Au("onChange","change",null,e,a),
        t.push({
            event: e,
            listeners: l
        }))
    }
    var On = null
      , _n = null;
    function B1(t) {
        m0(t, 0)
    }
    function Cu(t) {
        var l = bn(t);
        if (fr(l))
            return t
    }
    function Ar(t, l) {
        if (t === "change")
            return l
    }
    var jr = !1;
    if (oe) {
        var pc;
        if (oe) {
            var Sc = "oninput" in document;
            if (!Sc) {
                var Cr = document.createElement("div");
                Cr.setAttribute("oninput", "return;"),
                Sc = typeof Cr.oninput == "function"
            }
            pc = Sc
        } else
            pc = !1;
        jr = pc && (!document.documentMode || 9 < document.documentMode)
    }
    function Mr() {
        On && (On.detachEvent("onpropertychange", Dr),
        _n = On = null)
    }
    function Dr(t) {
        if (t.propertyName === "value" && Cu(_n)) {
            var l = [];
            _r(l, _n, t, oc(t)),
            vr(B1, l)
        }
    }
    function L1(t, l, e) {
        t === "focusin" ? (Mr(),
        On = l,
        _n = e,
        On.attachEvent("onpropertychange", Dr)) : t === "focusout" && Mr()
    }
    function q1(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown")
            return Cu(_n)
    }
    function Y1(t, l) {
        if (t === "click")
            return Cu(l)
    }
    function G1(t, l) {
        if (t === "input" || t === "change")
            return Cu(l)
    }
    function Q1(t, l) {
        return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l
    }
    var xl = typeof Object.is == "function" ? Object.is : Q1;
    function An(t, l) {
        if (xl(t, l))
            return !0;
        if (typeof t != "object" || t === null || typeof l != "object" || l === null)
            return !1;
        var e = Object.keys(t)
          , a = Object.keys(l);
        if (e.length !== a.length)
            return !1;
        for (a = 0; a < e.length; a++) {
            var n = e[a];
            if (!Ii.call(l, n) || !xl(t[n], l[n]))
                return !1
        }
        return !0
    }
    function bc(t) {
        if (t = t || (typeof document < "u" ? document : void 0),
        typeof t > "u")
            return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    function Rr(t) {
        for (; t && t.firstChild; )
            t = t.firstChild;
        return t
    }
    function Ur(t, l) {
        var e = Rr(t);
        t = 0;
        for (var a; e; ) {
            if (e.nodeType === 3) {
                if (a = t + e.textContent.length,
                t <= l && a >= l)
                    return {
                        node: e,
                        offset: l - t
                    };
                t = a
            }
            t: {
                for (; e; ) {
                    if (e.nextSibling) {
                        e = e.nextSibling;
                        break t
                    }
                    e = e.parentNode
                }
                e = void 0
            }
            e = Rr(e)
        }
    }
    function Hr(t, l) {
        return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? Hr(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1
    }
    function wr(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var l = bc(t.document); l instanceof t.HTMLIFrameElement; ) {
            try {
                var e = typeof l.contentWindow.location.href == "string"
            } catch {
                e = !1
            }
            if (e)
                t = l.contentWindow;
            else
                break;
            l = bc(t.document)
        }
        return l
    }
    function Tc(t) {
        var l = t && t.nodeName && t.nodeName.toLowerCase();
        return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true")
    }
    var k1 = oe && "documentMode" in document && 11 >= document.documentMode
      , Ra = null
      , Ec = null
      , jn = null
      , xc = !1;
    function Br(t, l, e) {
        var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
        xc || Ra == null || Ra !== bc(a) || (a = Ra,
        "selectionStart" in a && Tc(a) ? a = {
            start: a.selectionStart,
            end: a.selectionEnd
        } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(),
        a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset
        }),
        jn && An(jn, a) || (jn = a,
        a = Ci(Ec, "onSelect"),
        0 < a.length && (l = new Au("onSelect","select",null,l,e),
        t.push({
            event: l,
            listeners: a
        }),
        l.target = Ra)))
    }
    function la(t, l) {
        var e = {};
        return e[t.toLowerCase()] = l.toLowerCase(),
        e["Webkit" + t] = "webkit" + l,
        e["Moz" + t] = "moz" + l,
        e
    }
    var Ua = {
        animationend: la("Animation", "AnimationEnd"),
        animationiteration: la("Animation", "AnimationIteration"),
        animationstart: la("Animation", "AnimationStart"),
        transitionrun: la("Transition", "TransitionRun"),
        transitionstart: la("Transition", "TransitionStart"),
        transitioncancel: la("Transition", "TransitionCancel"),
        transitionend: la("Transition", "TransitionEnd")
    }
      , zc = {}
      , Lr = {};
    oe && (Lr = document.createElement("div").style,
    "AnimationEvent" in window || (delete Ua.animationend.animation,
    delete Ua.animationiteration.animation,
    delete Ua.animationstart.animation),
    "TransitionEvent" in window || delete Ua.transitionend.transition);
    function ea(t) {
        if (zc[t])
            return zc[t];
        if (!Ua[t])
            return t;
        var l = Ua[t], e;
        for (e in l)
            if (l.hasOwnProperty(e) && e in Lr)
                return zc[t] = l[e];
        return t
    }
    var qr = ea("animationend")
      , Yr = ea("animationiteration")
      , Gr = ea("animationstart")
      , V1 = ea("transitionrun")
      , X1 = ea("transitionstart")
      , Z1 = ea("transitioncancel")
      , Qr = ea("transitionend")
      , kr = new Map
      , Nc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    Nc.push("scrollEnd");
    function Yl(t, l) {
        kr.set(t, l),
        ta(l, [t])
    }
    var K1 = 0;
    function re(t, l) {
        if (t.name != null && t.name !== "auto")
            return t.name;
        if (l.autoName !== null)
            return l.autoName;
        t = Vl.identifierPrefix;
        var e = K1++;
        return t = "_" + t + "t_" + e.toString(32) + "_",
        l.autoName = t
    }
    function Vr(t) {
        if (t == null || typeof t == "string")
            return t;
        var l = null
          , e = tn;
        if (e !== null)
            for (var a = 0; a < e.length; a++) {
                var n = t[e[a]];
                if (n != null) {
                    if (n === "none")
                        return "none";
                    l = l == null ? n : l + (" " + n)
                }
            }
        return l ?? t.default
    }
    function se(t, l) {
        return t = Vr(t),
        l = Vr(l),
        l == null ? t === "auto" ? null : t : l === "auto" ? null : l
    }
    var Mu = typeof reportError == "function" ? reportError : function(t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var l = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                error: t
            });
            if (!window.dispatchEvent(l))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", t);
            return
        }
        console.error(t)
    }
      , Ml = []
      , Ha = 0
      , Oc = 0;
    function Du() {
        for (var t = Ha, l = Oc = Ha = 0; l < t; ) {
            var e = Ml[l];
            Ml[l++] = null;
            var a = Ml[l];
            Ml[l++] = null;
            var n = Ml[l];
            Ml[l++] = null;
            var u = Ml[l];
            if (Ml[l++] = null,
            a !== null && n !== null) {
                var i = a.pending;
                i === null ? n.next = n : (n.next = i.next,
                i.next = n),
                a.pending = n
            }
            u !== 0 && Xr(e, n, u)
        }
    }
    function Ru(t, l, e, a) {
        Ml[Ha++] = t,
        Ml[Ha++] = l,
        Ml[Ha++] = e,
        Ml[Ha++] = a,
        Oc |= a,
        t.lanes |= a,
        t = t.alternate,
        t !== null && (t.lanes |= a)
    }
    function _c(t, l, e, a) {
        return Ru(t, l, e, a),
        Uu(t)
    }
    function aa(t, l) {
        return Ru(t, null, null, l),
        Uu(t)
    }
    function Xr(t, l, e) {
        t.lanes |= e;
        var a = t.alternate;
        a !== null && (a.lanes |= e);
        for (var n = !1, u = t.return; u !== null; )
            u.childLanes |= e,
            a = u.alternate,
            a !== null && (a.childLanes |= e),
            u.tag === 22 && (t = u.stateNode,
            t === null || t._visibility & 1 || (n = !0)),
            t = u,
            u = u.return;
        return t.tag === 3 ? (u = t.stateNode,
        n && l !== null && (n = 31 - Tl(e),
        t = u.hiddenUpdates,
        a = t[n],
        a === null ? t[n] = [l] : a.push(l),
        l.lane = e | 536870912),
        u) : null
    }
    function Uu(t) {
        if (50 < $n)
            throw $n = 0,
            xi = null,
            Error(h(185));
        for (var l = t.return; l !== null; )
            t = l,
            l = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var wa = {};
    function J1(t, l, e, a) {
        this.tag = t,
        this.key = e,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = l,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = a,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function sl(t, l, e, a) {
        return new J1(t,l,e,a)
    }
    function Ac(t) {
        return t = t.prototype,
        !(!t || !t.isReactComponent)
    }
    function de(t, l) {
        var e = t.alternate;
        return e === null ? (e = sl(t.tag, l, t.key, t.mode),
        e.elementType = t.elementType,
        e.type = t.type,
        e.stateNode = t.stateNode,
        e.alternate = t,
        t.alternate = e) : (e.pendingProps = l,
        e.type = t.type,
        e.flags = 0,
        e.subtreeFlags = 0,
        e.deletions = null),
        e.flags = t.flags & 1206910976,
        e.childLanes = t.childLanes,
        e.lanes = t.lanes,
        e.child = t.child,
        e.memoizedProps = t.memoizedProps,
        e.memoizedState = t.memoizedState,
        e.updateQueue = t.updateQueue,
        l = t.dependencies,
        e.dependencies = l === null ? null : {
            lanes: l.lanes,
            firstContext: l.firstContext
        },
        e.sibling = t.sibling,
        e.index = t.index,
        e.ref = t.ref,
        e.refCleanup = t.refCleanup,
        e
    }
    function Zr(t, l) {
        t.flags &= 1206910978;
        var e = t.alternate;
        return e === null ? (t.childLanes = 0,
        t.lanes = l,
        t.child = null,
        t.subtreeFlags = 0,
        t.memoizedProps = null,
        t.memoizedState = null,
        t.updateQueue = null,
        t.dependencies = null,
        t.stateNode = null) : (t.childLanes = e.childLanes,
        t.lanes = e.lanes,
        t.child = e.child,
        t.subtreeFlags = 0,
        t.deletions = null,
        t.memoizedProps = e.memoizedProps,
        t.memoizedState = e.memoizedState,
        t.updateQueue = e.updateQueue,
        t.type = e.type,
        l = e.dependencies,
        t.dependencies = l === null ? null : {
            lanes: l.lanes,
            firstContext: l.firstContext
        }),
        t
    }
    function Hu(t, l, e, a, n, u) {
        var i = 0;
        if (a = t,
        typeof a == "function")
            Ac(a) && (i = 1);
        else if (typeof a == "string")
            i = Em(t, e, Kl.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else
            t: switch (a) {
            case pl:
                return t = sl(31, e, l, n),
                t.elementType = pl,
                t.lanes = u,
                t;
            case Kt:
                return na(e.children, n, u, l);
            case al:
                i = 8,
                n |= 24;
                break;
            case gl:
                return t = sl(12, e, l, n | 2),
                t.elementType = gl,
                t.lanes = u,
                t;
            case G:
                return t = sl(13, e, l, n),
                t.elementType = G,
                t.lanes = u,
                t;
            case X:
                return t = sl(19, e, l, n),
                t.elementType = X,
                t.lanes = u,
                t;
            case ql:
            case d:
                return t = n | 32,
                t = sl(30, e, l, t),
                t.elementType = d,
                t.lanes = u,
                t.stateNode = {
                    autoName: null,
                    paired: null,
                    clones: null,
                    ref: null
                },
                t;
            default:
                if (typeof a == "object" && a !== null)
                    switch (a.$$typeof) {
                    case Et:
                        i = 10;
                        break t;
                    case jt:
                        i = 9;
                        break t;
                    case j:
                        i = 11;
                        break t;
                    case pt:
                        i = 14;
                        break t;
                    case st:
                        i = 16,
                        a = null;
                        break t
                    }
                i = 29,
                e = Error(h(130, t === null ? "null" : typeof t, "")),
                a = null
            }
        return l = sl(i, e, l, n),
        l.elementType = t,
        l.type = a,
        l.lanes = u,
        l
    }
    function na(t, l, e, a) {
        return t = sl(7, t, a, l),
        t.lanes = e,
        t
    }
    function jc(t, l, e) {
        return t = sl(6, t, null, l),
        t.lanes = e,
        t
    }
    function Kr(t) {
        var l = sl(18, null, null, 0);
        return l.stateNode = t,
        l
    }
    function Cc(t, l, e) {
        return l = sl(4, t.children !== null ? t.children : [], t.key, l),
        l.lanes = e,
        l.stateNode = {
            containerInfo: t.containerInfo,
            pendingChildren: null,
            implementation: t.implementation
        },
        l
    }
    var Jr = new WeakMap;
    function Dl(t, l) {
        if (typeof t == "object" && t !== null) {
            var e = Jr.get(t);
            return e !== void 0 ? e : (l = {
                value: t,
                source: l,
                stack: Qo(l)
            },
            Jr.set(t, l),
            l)
        }
        return {
            value: t,
            source: l,
            stack: Qo(l)
        }
    }
    var Ba = []
      , La = 0
      , wu = null
      , Cn = 0
      , Rl = []
      , Ul = 0
      , _e = null
      , Wl = 1
      , Fl = "";
    function he(t, l) {
        Ba[La++] = Cn,
        Ba[La++] = wu,
        wu = t,
        Cn = l
    }
    function Wr(t, l, e) {
        Rl[Ul++] = Wl,
        Rl[Ul++] = Fl,
        Rl[Ul++] = _e,
        _e = t;
        var a = Wl;
        t = Fl;
        var n = 32 - Tl(a) - 1;
        a &= ~(1 << n),
        e += 1;
        var u = 32 - Tl(l) + n;
        if (30 < u) {
            var i = n - n % 5;
            u = (a & (1 << i) - 1).toString(32),
            a >>= i,
            n -= i,
            Wl = 1 << 32 - Tl(l) + n | e << n | a,
            Fl = u + t
        } else
            Wl = 1 << u | e << n | a,
            Fl = t
    }
    function Bu(t) {
        t.return !== null && (he(t, 1),
        Wr(t, 1, 0))
    }
    function Mc(t) {
        for (; t === wu; )
            wu = Ba[--La],
            Ba[La] = null,
            Cn = Ba[--La],
            Ba[La] = null;
        for (; t === _e; )
            _e = Rl[--Ul],
            Rl[Ul] = null,
            Fl = Rl[--Ul],
            Rl[Ul] = null,
            Wl = Rl[--Ul],
            Rl[Ul] = null
    }
    function Fr(t, l) {
        Rl[Ul++] = Wl,
        Rl[Ul++] = Fl,
        Rl[Ul++] = _e,
        Wl = l.id,
        Fl = l.overflow,
        _e = t
    }
    var Vt = null
      , _t = null
      , at = !1
      , Ae = null
      , Hl = !1
      , Dc = Error(h(519));
    function je(t) {
        var l = Error(h(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw Mn(Dl(l, t)),
        Dc
    }
    function $r(t) {
        var l = t.stateNode
          , e = t.type
          , a = t.memoizedProps;
        switch (l[Wt] = t,
        l[rl] = a,
        e) {
        case "dialog":
            it("cancel", l),
            it("close", l);
            break;
        case "iframe":
        case "object":
        case "embed":
            it("load", l);
            break;
        case "video":
        case "audio":
            for (e = 0; e < Pn.length; e++)
                it(Pn[e], l);
            break;
        case "source":
            it("error", l);
            break;
        case "img":
        case "image":
        case "link":
            it("error", l),
            it("load", l);
            break;
        case "details":
            it("toggle", l);
            break;
        case "input":
            it("invalid", l),
            or(l, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, !0);
            break;
        case "select":
            it("invalid", l);
            break;
        case "textarea":
            it("invalid", l),
            sr(l, a.value, a.defaultValue, a.children)
        }
        e = a.children,
        typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || a.suppressHydrationWarning === !0 || p0(l.textContent, e) ? (a.popover != null && (it("beforetoggle", l),
        it("toggle", l)),
        a.onScroll != null && it("scroll", l),
        a.onScrollEnd != null && it("scrollend", l),
        a.onClick != null && (l.onclick = Jl),
        l = !0) : l = !1,
        l || je(t, !0)
    }
    function Lu(t) {
        for (Vt = t.return; Vt; )
            switch (Vt.tag) {
            case 5:
            case 31:
            case 13:
                Hl = !1;
                return;
            case 27:
            case 3:
                Hl = !0;
                return;
            default:
                Vt = Vt.return
            }
    }
    function qa(t) {
        if (t !== Vt)
            return !1;
        if (!at)
            return Lu(t),
            at = !0,
            !1;
        var l = t.tag, e;
        if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type,
        e = !(e !== "form" && e !== "button") || oo(t.type, t.memoizedProps)),
        e = !e),
        e && _t && je(t),
        Lu(t),
        l === 13) {
            if (t = t.memoizedState,
            t = t !== null ? t.dehydrated : null,
            !t)
                throw Error(h(317));
            _t = B0(t)
        } else if (l === 31) {
            if (t = t.memoizedState,
            t = t !== null ? t.dehydrated : null,
            !t)
                throw Error(h(317));
            _t = B0(t)
        } else
            l === 27 ? (l = _t,
            Xe(t.type) ? (t = So,
            So = null,
            _t = t) : _t = l) : _t = Vt ? Bl(t.stateNode.nextSibling) : null;
        return !0
    }
    function ua() {
        _t = Vt = null,
        at = !1
    }
    function Rc() {
        var t = Ae;
        return t !== null && (ml === null ? ml = t : ml.push.apply(ml, t),
        Ae = null),
        t
    }
    function Mn(t) {
        Ae === null ? Ae = [t] : Ae.push(t)
    }
    var Uc = Zl(null)
      , ia = null
      , me = null;
    function Ce(t, l, e) {
        Ot(Uc, l._currentValue),
        l._currentValue = e
    }
    function ve(t) {
        t._currentValue = Uc.current,
        Jt(Uc)
    }
    function qu(t, l, e) {
        for (; t !== null; ) {
            var a = t.alternate;
            if ((t.childLanes & l) !== l ? (t.childLanes |= l,
            a !== null && (a.childLanes |= l)) : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l),
            t === e)
                break;
            t = t.return
        }
    }
    function Hc(t, l, e, a) {
        var n = t.child;
        for (n !== null && (n.return = t); n !== null; ) {
            var u = n.dependencies;
            if (u !== null) {
                var i = n.child;
                u = u.firstContext;
                t: for (; u !== null; ) {
                    var c = u;
                    u = n;
                    for (var r = 0; r < l.length; r++)
                        if (c.context === l[r]) {
                            u.lanes |= e,
                            c = u.alternate,
                            c !== null && (c.lanes |= e),
                            qu(u.return, e, t),
                            a || (i = null);
                            break t
                        }
                    u = c.next
                }
            } else if (n.tag === 18) {
                if (i = n.return,
                i === null)
                    throw Error(h(341));
                i.lanes |= e,
                u = i.alternate,
                u !== null && (u.lanes |= e),
                qu(i, e, t),
                i = null
            } else
                n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= e,
                i = n.alternate,
                i !== null && (i.lanes |= e),
                qu(n.return, e, t),
                i = n.child,
                i = i !== null ? i.sibling : null) : i = n.child;
            if (i !== null)
                i.return = n;
            else
                for (i = n; i !== null; ) {
                    if (i === t) {
                        i = null;
                        break
                    }
                    if (n = i.sibling,
                    n !== null) {
                        n.return = i.return,
                        i = n;
                        break
                    }
                    i = i.return
                }
            n = i
        }
    }
    function ca(t, l, e, a) {
        t = null;
        for (var n = l, u = !1; n !== null; ) {
            if (!u) {
                if ((n.flags & 524288) !== 0)
                    u = !0;
                else if ((n.flags & 262144) !== 0)
                    break
            }
            if (n.tag === 10) {
                var i = n.alternate;
                if (i === null)
                    throw Error(h(387));
                if (i = i.memoizedProps,
                i !== null) {
                    var c = n.type;
                    xl(n.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c])
                }
            } else if (n === du.current) {
                if (i = n.alternate,
                i === null)
                    throw Error(h(387));
                i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(sn) : t = [sn])
            }
            n = n.return
        }
        return t !== null && Hc(l, t, e, a),
        l.flags |= 262144,
        t !== null
    }
    function Yu(t) {
        for (t = t.firstContext; t !== null; ) {
            if (!xl(t.context._currentValue, t.memoizedValue))
                return !0;
            t = t.next
        }
        return !1
    }
    function fa(t) {
        ia = t,
        me = null,
        t = t.dependencies,
        t !== null && (t.firstContext = null)
    }
    function Ft(t) {
        return Ir(ia, t)
    }
    function Gu(t, l) {
        return ia === null && fa(t),
        Ir(t, l)
    }
    function Ir(t, l) {
        var e = l._currentValue;
        if (l = {
            context: l,
            memoizedValue: e,
            next: null
        },
        me === null) {
            if (t === null)
                throw Error(h(308));
            me = l,
            t.dependencies = {
                lanes: 0,
                firstContext: l
            },
            t.flags |= 524288
        } else
            me = me.next = l;
        return e
    }
    var W1 = typeof AbortController < "u" ? AbortController : function() {
        var t = []
          , l = this.signal = {
            aborted: !1,
            addEventListener: function(e, a) {
                t.push(a)
            }
        };
        this.abort = function() {
            l.aborted = !0,
            t.forEach(function(e) {
                return e()
            })
        }
    }
      , F1 = f.unstable_scheduleCallback
      , $1 = f.unstable_NormalPriority
      , Lt = {
        $$typeof: Et,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function wc() {
        return {
            controller: new W1,
            data: new Map,
            refCount: 0
        }
    }
    function Dn(t) {
        t.refCount--,
        t.refCount === 0 && F1($1, function() {
            t.controller.abort()
        })
    }
    function Pr(t, l) {
        if ((t.pendingLanes & 4194048) !== 0) {
            var e = t.transitionTypes;
            for (e === null && (e = t.transitionTypes = []),
            t = 0; t < l.length; t++) {
                var a = l[t];
                e.indexOf(a) === -1 && e.push(a)
            }
        }
    }
    var Rn = null;
    function I1(t) {
        var l = t.transitionTypes;
        return t.transitionTypes = null,
        l
    }
    var Un = null
      , Bc = 0
      , oa = 0
      , Ya = null;
    function P1(t, l) {
        if (Un === null) {
            var e = Un = [];
            Bc = 0,
            oa = to(),
            Ya = {
                status: "pending",
                value: void 0,
                then: function(a) {
                    e.push(a)
                }
            }
        }
        return Bc++,
        l.then(ts, ts),
        l
    }
    function ts() {
        if (--Bc === 0 && (Rn = null,
        Un !== null)) {
            Ya !== null && (Ya.status = "fulfilled");
            var t = Un;
            Un = null,
            oa = 0,
            Ya = null;
            for (var l = 0; l < t.length; l++)
                (0,
                t[l])()
        }
    }
    function t2(t, l) {
        var e = []
          , a = {
            status: "pending",
            value: null,
            reason: null,
            then: function(n) {
                e.push(n)
            }
        };
        return t.then(function() {
            a.status = "fulfilled",
            a.value = l;
            for (var n = 0; n < e.length; n++)
                (0,
                e[n])(l)
        }, function(n) {
            for (a.status = "rejected",
            a.reason = n,
            n = 0; n < e.length; n++)
                (0,
                e[n])(void 0)
        }),
        a
    }
    var ls = B.S;
    B.S = function(t, l) {
        if (Kd = Sl(),
        typeof l == "object" && l !== null && typeof l.then == "function" && P1(t, l),
        Rn !== null)
            for (var e = nn; e !== null; )
                Pr(e, Rn),
                e = e.next;
        if (e = t.types,
        e !== null) {
            for (var a = nn; a !== null; )
                Pr(a, e),
                a = a.next;
            if (oa !== 0) {
                a = Rn,
                a === null && (a = Rn = []);
                for (var n = 0; n < e.length; n++) {
                    var u = e[n];
                    a.indexOf(u) === -1 && a.push(u)
                }
            }
        }
        ls !== null && ls(t, l)
    }
    ;
    var ra = Zl(null);
    function Lc() {
        var t = ra.current;
        return t !== null ? t : zt.pooledCache
    }
    function Qu(t, l) {
        l === null ? Ot(ra, ra.current) : Ot(ra, l.pool)
    }
    function es() {
        var t = Lc();
        return t === null ? null : {
            parent: Lt._currentValue,
            pool: t
        }
    }
    var Ga = Error(h(460))
      , qc = Error(h(474))
      , ku = Error(h(542))
      , Vu = {
        then: function() {}
    };
    function as(t) {
        return t = t.status,
        t === "fulfilled" || t === "rejected"
    }
    function ns(t, l, e) {
        switch (e = t[e],
        e === void 0 ? t.push(l) : e !== l && (l.then(Jl, Jl),
        l = e),
        l.status) {
        case "fulfilled":
            return l.value;
        case "rejected":
            throw t = l.reason,
            is(t),
            t === void 0 && !("reason" in l) ? Error(h(600)) : t;
        default:
            if (typeof l.status == "string")
                l.then(Jl, Jl);
            else {
                if (t = zt,
                t !== null && 100 < t.shellSuspendCounter)
                    throw Error(h(482));
                t = l,
                t.status = "pending",
                t.then(function(a) {
                    if (l.status === "pending") {
                        var n = l;
                        n.status = "fulfilled",
                        n.value = a
                    }
                }, function(a) {
                    if (l.status === "pending") {
                        var n = l;
                        n.status = "rejected",
                        n.reason = a
                    }
                })
            }
            switch (l.status) {
            case "fulfilled":
                return l.value;
            case "rejected":
                throw t = l.reason,
                is(t),
                t
            }
            throw da = l,
            Ga
        }
    }
    function sa(t) {
        try {
            var l = t._init;
            return l(t._payload)
        } catch (e) {
            throw e !== null && typeof e == "object" && typeof e.then == "function" ? (da = e,
            Ga) : e
        }
    }
    var da = null;
    function us() {
        if (da === null)
            throw Error(h(459));
        var t = da;
        return da = null,
        t
    }
    function is(t) {
        if (t === Ga || t === ku)
            throw Error(h(483))
    }
    var Qa = null
      , Hn = 0;
    function Xu(t) {
        var l = Hn;
        return Hn += 1,
        Qa === null && (Qa = []),
        ns(Qa, t, l)
    }
    function Me(t, l) {
        l = l.props.ref,
        t.ref = l !== void 0 ? l : null
    }
    function Zu(t, l) {
        throw l.$$typeof === k ? Error(h(525)) : (t = Object.prototype.toString.call(l),
        Error(h(31, t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t)))
    }
    function cs(t) {
        function l(v, s) {
            if (t) {
                var g = v.deletions;
                g === null ? (v.deletions = [s],
                v.flags |= 16) : g.push(s)
            }
        }
        function e(v, s) {
            if (!t)
                return null;
            for (; s !== null; )
                l(v, s),
                s = s.sibling;
            return null
        }
        function a(v) {
            for (var s = new Map; v !== null; )
                v.key === null ? s.set(v.index, v) : s.set(v.key, v),
                v = v.sibling;
            return s
        }
        function n(v, s) {
            return v = de(v, s),
            v.index = 0,
            v.sibling = null,
            v
        }
        function u(v, s, g) {
            return v.index = g,
            t ? (g = v.alternate,
            g !== null ? (g = g.index,
            g < s ? (v.flags |= 2,
            s) : g) : (v.flags |= 134217730,
            s)) : (v.flags |= 1048576,
            s)
        }
        function i(v) {
            return t && v.alternate === null && (v.flags |= 134217730),
            v
        }
        function c(v, s, g, T) {
            return s === null || s.tag !== 6 ? (s = jc(g, v.mode, T),
            s.return = v,
            s) : (s = n(s, g),
            s.return = v,
            s)
        }
        function r(v, s, g, T) {
            var R = g.type;
            return R === Kt ? (v = S(v, s, g.props.children, T, g.key),
            Me(v, g),
            v) : s !== null && (s.elementType === R || typeof R == "object" && R !== null && R.$$typeof === st && sa(R) === s.type) ? (s = n(s, g.props),
            Me(s, g),
            s.return = v,
            s) : (s = Hu(g.type, g.key, g.props, null, v.mode, T),
            Me(s, g),
            s.return = v,
            s)
        }
        function y(v, s, g, T) {
            return s === null || s.tag !== 4 || s.stateNode.containerInfo !== g.containerInfo || s.stateNode.implementation !== g.implementation ? (s = Cc(g, v.mode, T),
            s.return = v,
            s) : (s = n(s, g.children || []),
            s.return = v,
            s)
        }
        function S(v, s, g, T, R) {
            return s === null || s.tag !== 7 ? (s = na(g, v.mode, T, R),
            s.return = v,
            s) : (s = n(s, g),
            s.return = v,
            s)
        }
        function E(v, s, g) {
            if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
                return s = jc("" + s, v.mode, g),
                s.return = v,
                s;
            if (typeof s == "object" && s !== null) {
                switch (s.$$typeof) {
                case et:
                    return g = Hu(s.type, s.key, s.props, null, v.mode, g),
                    Me(g, s),
                    g.return = v,
                    g;
                case Bt:
                    return s = Cc(s, v.mode, g),
                    s.return = v,
                    s;
                case st:
                    return s = sa(s),
                    E(v, s, g)
                }
                if (mt(s) || Y(s))
                    return s = na(s, v.mode, g, null),
                    s.return = v,
                    s;
                if (typeof s.then == "function")
                    return E(v, Xu(s), g);
                if (s.$$typeof === Et)
                    return E(v, Gu(v, s), g);
                Zu(v, s)
            }
            return null
        }
        function m(v, s, g, T) {
            var R = s !== null ? s.key : null;
            if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
                return R !== null ? null : c(v, s, "" + g, T);
            if (typeof g == "object" && g !== null) {
                switch (g.$$typeof) {
                case et:
                    return g.key === R ? r(v, s, g, T) : null;
                case Bt:
                    return g.key === R ? y(v, s, g, T) : null;
                case st:
                    return g = sa(g),
                    m(v, s, g, T)
                }
                if (mt(g) || Y(g))
                    return R !== null ? null : S(v, s, g, T, null);
                if (typeof g.then == "function")
                    return m(v, s, Xu(g), T);
                if (g.$$typeof === Et)
                    return m(v, s, Gu(v, g), T);
                Zu(v, g)
            }
            return null
        }
        function p(v, s, g, T, R) {
            if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
                return v = v.get(g) || null,
                c(s, v, "" + T, R);
            if (typeof T == "object" && T !== null) {
                switch (T.$$typeof) {
                case et:
                    return v = v.get(T.key === null ? g : T.key) || null,
                    r(s, v, T, R);
                case Bt:
                    return v = v.get(T.key === null ? g : T.key) || null,
                    y(s, v, T, R);
                case st:
                    return T = sa(T),
                    p(v, s, g, T, R)
                }
                if (mt(T) || Y(T))
                    return v = v.get(g) || null,
                    S(s, v, T, R, null);
                if (typeof T.then == "function")
                    return p(v, s, g, Xu(T), R);
                if (T.$$typeof === Et)
                    return p(v, s, g, Gu(s, T), R);
                Zu(s, T)
            }
            return null
        }
        function _(v, s, g, T) {
            for (var R = null, ft = null, L = s, Z = s = 0, Gt = null; L !== null && Z < g.length; Z++) {
                L.index > Z ? (Gt = L,
                L = null) : Gt = L.sibling;
                var ot = m(v, L, g[Z], T);
                if (ot === null) {
                    L === null && (L = Gt);
                    break
                }
                t && L && ot.alternate === null && l(v, L),
                s = u(ot, s, Z),
                ft === null ? R = ot : ft.sibling = ot,
                ft = ot,
                L = Gt
            }
            if (Z === g.length)
                return e(v, L),
                at && he(v, Z),
                R;
            if (L === null) {
                for (; Z < g.length; Z++)
                    L = E(v, g[Z], T),
                    L !== null && (s = u(L, s, Z),
                    ft === null ? R = L : ft.sibling = L,
                    ft = L);
                return at && he(v, Z),
                R
            }
            for (L = a(L); Z < g.length; Z++)
                Gt = p(L, v, Z, g[Z], T),
                Gt !== null && (t && (ot = Gt.alternate,
                ot !== null && L.delete(ot.key === null ? Z : ot.key)),
                s = u(Gt, s, Z),
                ft === null ? R = Gt : ft.sibling = Gt,
                ft = Gt);
            return t && L.forEach(function(Fe) {
                return l(v, Fe)
            }),
            at && he(v, Z),
            R
        }
        function U(v, s, g, T) {
            if (g == null)
                throw Error(h(151));
            for (var R = null, ft = null, L = s, Z = s = 0, Gt = null, ot = g.next(); L !== null && !ot.done; Z++,
            ot = g.next()) {
                L.index > Z ? (Gt = L,
                L = null) : Gt = L.sibling;
                var Fe = m(v, L, ot.value, T);
                if (Fe === null) {
                    L === null && (L = Gt);
                    break
                }
                t && L && Fe.alternate === null && l(v, L),
                s = u(Fe, s, Z),
                ft === null ? R = Fe : ft.sibling = Fe,
                ft = Fe,
                L = Gt
            }
            if (ot.done)
                return e(v, L),
                at && he(v, Z),
                R;
            if (L === null) {
                for (; !ot.done; Z++,
                ot = g.next())
                    ot = E(v, ot.value, T),
                    ot !== null && (s = u(ot, s, Z),
                    ft === null ? R = ot : ft.sibling = ot,
                    ft = ot);
                return at && he(v, Z),
                R
            }
            for (L = a(L); !ot.done; Z++,
            ot = g.next())
                ot = p(L, v, Z, ot.value, T),
                ot !== null && (t && (Gt = ot.alternate,
                Gt !== null && L.delete(Gt.key === null ? Z : Gt.key)),
                s = u(ot, s, Z),
                ft === null ? R = ot : ft.sibling = ot,
                ft = ot);
            return t && L.forEach(function(Um) {
                return l(v, Um)
            }),
            at && he(v, Z),
            R
        }
        function lt(v, s, g, T) {
            if (typeof g == "object" && g !== null && g.type === Kt && g.key === null && g.props.ref === void 0 && (g = g.props.children),
            typeof g == "object" && g !== null) {
                switch (g.$$typeof) {
                case et:
                    t: {
                        for (var R = g.key; s !== null; ) {
                            if (s.key === R) {
                                if (R = g.type,
                                R === Kt) {
                                    if (s.tag === 7) {
                                        e(v, s.sibling),
                                        T = n(s, g.props.children),
                                        Me(T, g),
                                        T.return = v,
                                        v = T;
                                        break t
                                    }
                                } else if (s.elementType === R || typeof R == "object" && R !== null && R.$$typeof === st && sa(R) === s.type) {
                                    e(v, s.sibling),
                                    T = n(s, g.props),
                                    Me(T, g),
                                    T.return = v,
                                    v = T;
                                    break t
                                }
                                e(v, s);
                                break
                            } else
                                l(v, s);
                            s = s.sibling
                        }
                        g.type === Kt ? (T = na(g.props.children, v.mode, T, g.key),
                        Me(T, g),
                        T.return = v,
                        v = T) : (T = Hu(g.type, g.key, g.props, null, v.mode, T),
                        Me(T, g),
                        T.return = v,
                        v = T)
                    }
                    return i(v);
                case Bt:
                    t: {
                        for (R = g.key; s !== null; ) {
                            if (s.key === R)
                                if (s.tag === 4 && s.stateNode.containerInfo === g.containerInfo && s.stateNode.implementation === g.implementation) {
                                    e(v, s.sibling),
                                    T = n(s, g.children || []),
                                    T.return = v,
                                    v = T;
                                    break t
                                } else {
                                    e(v, s);
                                    break
                                }
                            else
                                l(v, s);
                            s = s.sibling
                        }
                        T = Cc(g, v.mode, T),
                        T.return = v,
                        v = T
                    }
                    return i(v);
                case st:
                    return g = sa(g),
                    lt(v, s, g, T)
                }
                if (mt(g))
                    return _(v, s, g, T);
                if (Y(g)) {
                    if (R = Y(g),
                    typeof R != "function")
                        throw Error(h(150));
                    return g = R.call(g),
                    U(v, s, g, T)
                }
                if (typeof g.then == "function")
                    return lt(v, s, Xu(g), T);
                if (g.$$typeof === Et)
                    return lt(v, s, Gu(v, g), T);
                Zu(v, g)
            }
            return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g,
            s !== null && s.tag === 6 ? (e(v, s.sibling),
            T = n(s, g),
            T.return = v,
            v = T) : (e(v, s),
            T = jc(g, v.mode, T),
            T.return = v,
            v = T),
            i(v)) : e(v, s)
        }
        return function(v, s, g, T) {
            try {
                Hn = 0;
                var R = lt(v, s, g, T);
                return Qa = null,
                R
            } catch (L) {
                if (L === Ga || L === ku)
                    throw L;
                var ft = sl(29, L, null, v.mode);
                return ft.lanes = T,
                ft.return = v,
                ft
            }
        }
    }
    var ha = cs(!0)
      , fs = cs(!1)
      , De = !1;
    function Yc(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function Gc(t, l) {
        t = t.updateQueue,
        l.updateQueue === t && (l.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null
        })
    }
    function Re(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function Ue(t, l, e) {
        var a = t.updateQueue;
        if (a === null)
            return null;
        if (a = a.shared,
        (vt & 2) !== 0) {
            var n = a.pending;
            return n === null ? l.next = l : (l.next = n.next,
            n.next = l),
            a.pending = l,
            l = Uu(t),
            Xr(t, null, e),
            l
        }
        return Ru(t, a, l, e),
        Uu(t)
    }
    function wn(t, l, e) {
        if (l = l.updateQueue,
        l !== null && (l = l.shared,
        (e & 4194048) !== 0)) {
            var a = l.lanes;
            a &= t.pendingLanes,
            e |= a,
            l.lanes = e,
            Wo(t, e)
        }
    }
    function Qc(t, l) {
        var e = t.updateQueue
          , a = t.alternate;
        if (a !== null && (a = a.updateQueue,
        e === a)) {
            var n = null
              , u = null;
            if (e = e.firstBaseUpdate,
            e !== null) {
                do {
                    var i = {
                        lane: e.lane,
                        tag: e.tag,
                        payload: e.payload,
                        callback: null,
                        next: null
                    };
                    u === null ? n = u = i : u = u.next = i,
                    e = e.next
                } while (e !== null);
                u === null ? n = u = l : u = u.next = l
            } else
                n = u = l;
            e = {
                baseState: a.baseState,
                firstBaseUpdate: n,
                lastBaseUpdate: u,
                shared: a.shared,
                callbacks: a.callbacks
            },
            t.updateQueue = e;
            return
        }
        t = e.lastBaseUpdate,
        t === null ? e.firstBaseUpdate = l : t.next = l,
        e.lastBaseUpdate = l
    }
    var kc = !1;
    function Bn() {
        if (kc) {
            var t = Ya;
            if (t !== null)
                throw t
        }
    }
    function Ln(t, l, e, a) {
        kc = !1;
        var n = t.updateQueue;
        De = !1;
        var u = n.firstBaseUpdate
          , i = n.lastBaseUpdate
          , c = n.shared.pending;
        if (c !== null) {
            n.shared.pending = null;
            var r = c
              , y = r.next;
            r.next = null,
            i === null ? u = y : i.next = y,
            i = r;
            var S = t.alternate;
            S !== null && (S = S.updateQueue,
            c = S.lastBaseUpdate,
            c !== i && (c === null ? S.firstBaseUpdate = y : c.next = y,
            S.lastBaseUpdate = r))
        }
        if (u !== null) {
            var E = n.baseState;
            i = 0,
            S = y = r = null,
            c = u;
            do {
                var m = c.lane & -536870913
                  , p = m !== c.lane;
                if (p ? (ct & m) === m : (a & m) === m) {
                    m !== 0 && m === oa && (kc = !0),
                    S !== null && (S = S.next = {
                        lane: 0,
                        tag: c.tag,
                        payload: c.payload,
                        callback: null,
                        next: null
                    });
                    t: {
                        var _ = t
                          , U = c;
                        m = l;
                        var lt = e;
                        switch (U.tag) {
                        case 1:
                            if (_ = U.payload,
                            typeof _ == "function") {
                                E = _.call(lt, E, m);
                                break t
                            }
                            E = _;
                            break t;
                        case 3:
                            _.flags = _.flags & -65537 | 128;
                        case 0:
                            if (_ = U.payload,
                            m = typeof _ == "function" ? _.call(lt, E, m) : _,
                            m == null)
                                break t;
                            E = w({}, E, m);
                            break t;
                        case 2:
                            De = !0
                        }
                    }
                    m = c.callback,
                    m !== null && (t.flags |= 64,
                    p && (t.flags |= 8192),
                    p = n.callbacks,
                    p === null ? n.callbacks = [m] : p.push(m))
                } else
                    p = {
                        lane: m,
                        tag: c.tag,
                        payload: c.payload,
                        callback: c.callback,
                        next: null
                    },
                    S === null ? (y = S = p,
                    r = E) : S = S.next = p,
                    i |= m;
                if (c = c.next,
                c === null) {
                    if (c = n.shared.pending,
                    c === null)
                        break;
                    p = c,
                    c = p.next,
                    p.next = null,
                    n.lastBaseUpdate = p,
                    n.shared.pending = null
                }
            } while (!0);
            S === null && (r = E),
            n.baseState = r,
            n.firstBaseUpdate = y,
            n.lastBaseUpdate = S,
            u === null && (n.shared.lanes = 0),
            Ge |= i,
            t.lanes = i,
            t.memoizedState = E
        }
    }
    function os(t, l) {
        if (typeof t != "function")
            throw Error(h(191, t));
        t.call(l)
    }
    function rs(t, l) {
        var e = t.callbacks;
        if (e !== null)
            for (t.callbacks = null,
            t = 0; t < e.length; t++)
                os(e[t], l)
    }
    var He = Zl(null)
      , Ku = Zl(0);
    function ss(t, l) {
        t = be,
        Ot(Ku, t),
        Ot(He, l),
        be = t | l.baseLanes
    }
    function Vc() {
        Ot(Ku, be),
        Ot(He, He.current)
    }
    function Xc() {
        be = Ku.current,
        Jt(He),
        Jt(Ku)
    }
    var $t = Zl(null)
      , el = null;
    function we(t) {
        var l = t.alternate;
        Ot(It, It.current & 1),
        Ot($t, t),
        el === null && (l === null || He.current !== null || l.memoizedState !== null) && (el = t)
    }
    function Zc(t) {
        Ot(It, It.current),
        Ot($t, t),
        el === null && (el = t)
    }
    function ds(t) {
        t.tag === 22 ? (Ot(It, It.current),
        Ot($t, t),
        el === null && (el = t)) : Be()
    }
    function Be() {
        Ot(It, It.current),
        Ot($t, $t.current)
    }
    function zl(t) {
        Jt($t),
        el === t && (el = null),
        Jt(It)
    }
    var It = Zl(0);
    function qn(t, l) {
        Ot($t, $t.current),
        Ot(It, l)
    }
    function Kc(t) {
        Jt(It),
        Jt($t),
        el === t && (el = null)
    }
    function Ju(t) {
        for (var l = t; l !== null; ) {
            if (l.tag === 13) {
                var e = l.memoizedState;
                if (e !== null && (e = e.dehydrated,
                e === null || go(e) || po(e)))
                    return l
            } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
                if ((l.flags & 128) !== 0)
                    return l
            } else if (l.child !== null) {
                l.child.return = l,
                l = l.child;
                continue
            }
            if (l === t)
                break;
            for (; l.sibling === null; ) {
                if (l.return === null || l.return === t)
                    return null;
                l = l.return
            }
            l.sibling.return = l.return,
            l = l.sibling
        }
        return null
    }
    var ye = 0
      , tt = null
      , xt = null
      , qt = null
      , Wu = !1
      , ka = !1
      , ma = !1
      , Fu = 0
      , Yn = 0
      , Va = null
      , l2 = 0;
    function Ut() {
        throw Error(h(321))
    }
    function Jc(t, l) {
        if (l === null)
            return !1;
        for (var e = 0; e < l.length && e < t.length; e++)
            if (!xl(t[e], l[e]))
                return !1;
        return !0
    }
    function Wc(t, l, e, a, n, u) {
        return ye = u,
        tt = l,
        l.memoizedState = null,
        l.updateQueue = null,
        l.lanes = 0,
        B.H = t === null || t.memoizedState === null ? Ws : Fs,
        ma = !1,
        u = e(a, n),
        ma = !1,
        ka && (u = ms(l, e, a, n)),
        hs(t),
        u
    }
    function hs(t) {
        B.H = ai;
        var l = xt !== null && xt.next !== null;
        if (ye = 0,
        qt = xt = tt = null,
        Wu = !1,
        Yn = 0,
        Va = null,
        l)
            throw Error(h(300));
        t === null || Yt || (t = t.dependencies,
        t !== null && Yu(t) && (Yt = !0))
    }
    function ms(t, l, e, a) {
        tt = t;
        var n = 0;
        do {
            if (ka && (Va = null),
            Yn = 0,
            ka = !1,
            25 <= n)
                throw Error(h(301));
            if (n += 1,
            qt = xt = null,
            t.updateQueue != null) {
                var u = t.updateQueue;
                u.lastEffect = null,
                u.events = null,
                u.stores = null,
                u.memoCache != null && (u.memoCache.index = 0)
            }
            B.H = o2,
            u = l(e, a)
        } while (ka);
        return u
    }
    function e2() {
        var t = B.H
          , l = t.useState()[0];
        return l = typeof l.then == "function" ? Gn(l) : l,
        t = t.useState()[0],
        (xt !== null ? xt.memoizedState : null) !== t && (tt.flags |= 1024),
        l
    }
    function Fc() {
        var t = Fu !== 0;
        return Fu = 0,
        t
    }
    function $c(t, l, e) {
        l.updateQueue = t.updateQueue,
        l.flags &= -2053,
        t.lanes &= ~e
    }
    function Ic(t) {
        if (Wu) {
            for (t = t.memoizedState; t !== null; ) {
                var l = t.queue;
                l !== null && (l.pending = null),
                t = t.next
            }
            Wu = !1
        }
        ye = 0,
        qt = xt = tt = null,
        ka = !1,
        Yn = Fu = 0,
        Va = null
    }
    function ul() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return qt === null ? tt.memoizedState = qt = t : qt = qt.next = t,
        qt
    }
    function wt() {
        if (xt === null) {
            var t = tt.alternate;
            t = t !== null ? t.memoizedState : null
        } else
            t = xt.next;
        var l = qt === null ? tt.memoizedState : qt.next;
        if (l !== null)
            qt = l,
            xt = t;
        else {
            if (t === null)
                throw tt.alternate === null ? Error(h(467)) : Error(h(310));
            xt = t,
            t = {
                memoizedState: xt.memoizedState,
                baseState: xt.baseState,
                baseQueue: xt.baseQueue,
                queue: xt.queue,
                next: null
            },
            qt === null ? tt.memoizedState = qt = t : qt = qt.next = t
        }
        return qt
    }
    function $u() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function Gn(t) {
        var l = Yn;
        return Yn += 1,
        Va === null && (Va = []),
        t = ns(Va, t, l),
        l = tt,
        (qt === null ? l.memoizedState : qt.next) === null && (l = l.alternate,
        B.H = l === null || l.memoizedState === null ? Ws : Fs),
        t
    }
    function Iu(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function")
                return Gn(t);
            if (t.$$typeof === z)
                return;
            if (t.$$typeof === Et)
                return Ft(t)
        }
        throw Error(h(438, String(t)))
    }
    function Pc(t) {
        var l = null
          , e = tt.updateQueue;
        if (e !== null && (l = e.memoCache),
        l == null) {
            var a = tt.alternate;
            a !== null && (a = a.updateQueue,
            a !== null && (a = a.memoCache,
            a != null && (l = {
                data: a.data.map(function(n) {
                    return n.slice()
                }),
                index: 0
            })))
        }
        if (l == null && (l = {
            data: [],
            index: 0
        }),
        e === null && (e = $u(),
        tt.updateQueue = e),
        e.memoCache = l,
        e = l.data[l.index],
        e === void 0)
            for (e = l.data[l.index] = Array(t),
            a = 0; a < t; a++)
                e[a] = ue;
        return l.index++,
        e
    }
    function ge(t, l) {
        return typeof l == "function" ? l(t) : l
    }
    function Pu(t) {
        var l = wt();
        return tf(l, xt, t)
    }
    function tf(t, l, e) {
        var a = t.queue;
        if (a === null)
            throw Error(h(311));
        a.lastRenderedReducer = e;
        var n = t.baseQueue
          , u = a.pending;
        if (u !== null) {
            if (n !== null) {
                var i = n.next;
                n.next = u.next,
                u.next = i
            }
            l.baseQueue = n = u,
            a.pending = null
        }
        if (u = t.baseState,
        n === null)
            t.memoizedState = u;
        else {
            l = n.next;
            var c = i = null
              , r = null
              , y = l
              , S = !1;
            do {
                var E = y.lane & -536870913;
                if (E !== y.lane ? (ct & E) === E : (ye & E) === E) {
                    var m = y.revertLane;
                    if (m === 0)
                        r !== null && (r = r.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: y.action,
                            hasEagerState: y.hasEagerState,
                            eagerState: y.eagerState,
                            next: null
                        }),
                        E === oa && (S = !0);
                    else if ((ye & m) === m) {
                        y = y.next,
                        m === oa && (S = !0);
                        continue
                    } else
                        E = {
                            lane: 0,
                            revertLane: y.revertLane,
                            gesture: null,
                            action: y.action,
                            hasEagerState: y.hasEagerState,
                            eagerState: y.eagerState,
                            next: null
                        },
                        r === null ? (c = r = E,
                        i = u) : r = r.next = E,
                        tt.lanes |= m,
                        Ge |= m;
                    E = y.action,
                    ma && e(u, E),
                    u = y.hasEagerState ? y.eagerState : e(u, E)
                } else
                    m = {
                        lane: E,
                        revertLane: y.revertLane,
                        gesture: y.gesture,
                        action: y.action,
                        hasEagerState: y.hasEagerState,
                        eagerState: y.eagerState,
                        next: null
                    },
                    r === null ? (c = r = m,
                    i = u) : r = r.next = m,
                    tt.lanes |= E,
                    Ge |= E;
                y = y.next
            } while (y !== null && y !== l);
            if (r === null ? i = u : r.next = c,
            !xl(u, t.memoizedState) && (Yt = !0,
            S && (e = Ya,
            e !== null)))
                throw e;
            t.memoizedState = u,
            t.baseState = i,
            t.baseQueue = r,
            a.lastRenderedState = u
        }
        return n === null && (a.lanes = 0),
        [t.memoizedState, a.dispatch]
    }
    function lf(t) {
        var l = wt()
          , e = l.queue;
        if (e === null)
            throw Error(h(311));
        e.lastRenderedReducer = t;
        var a = e.dispatch
          , n = e.pending
          , u = l.memoizedState;
        if (n !== null) {
            e.pending = null;
            var i = n = n.next;
            do
                u = t(u, i.action),
                i = i.next;
            while (i !== n);
            xl(u, l.memoizedState) || (Yt = !0),
            l.memoizedState = u,
            l.baseQueue === null && (l.baseState = u),
            e.lastRenderedState = u
        }
        return [u, a]
    }
    function vs(t, l, e) {
        var a = tt
          , n = wt()
          , u = at;
        if (u) {
            if (e === void 0)
                throw Error(h(407));
            e = e()
        } else
            e = l();
        var i = !xl((xt || n).memoizedState, e);
        if (i && (n.memoizedState = e,
        Yt = !0),
        n = n.queue,
        nf(ps.bind(null, a, n, t), [t]),
        t = n.getSnapshot !== l || i || qt !== null && (qt.memoizedState.tag & 1) !== 0,
        Xa(t ? 9 : 8, {
            destroy: void 0
        }, gs.bind(null, a, n, e, l), null),
        t) {
            if (a.flags |= 2048,
            zt === null)
                throw Error(h(349));
            u || (ye & 127) !== 0 || ys(a, l, e)
        }
        return e
    }
    function ys(t, l, e) {
        t.flags |= 16384,
        t = {
            getSnapshot: l,
            value: e
        },
        l = tt.updateQueue,
        l === null ? (l = $u(),
        tt.updateQueue = l,
        l.stores = [t]) : (e = l.stores,
        e === null ? l.stores = [t] : e.push(t))
    }
    function gs(t, l, e, a) {
        l.value = e,
        l.getSnapshot = a,
        Ss(l) && bs(t)
    }
    function ps(t, l, e) {
        return e(function() {
            Ss(l) && bs(t)
        })
    }
    function Ss(t) {
        var l = t.getSnapshot;
        t = t.value;
        try {
            var e = l();
            return !xl(t, e)
        } catch {
            return !0
        }
    }
    function bs(t) {
        var l = aa(t, 2);
        l !== null && vl(l, t, 2)
    }
    function ef(t) {
        var l = ul();
        if (typeof t == "function") {
            var e = t;
            if (t = e(),
            ma) {
                ze(!0);
                try {
                    e()
                } finally {
                    ze(!1)
                }
            }
        }
        return l.memoizedState = l.baseState = t,
        l.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: ge,
            lastRenderedState: t
        },
        l
    }
    function Ts(t, l, e, a) {
        return t.baseState = e,
        tf(t, xt, typeof a == "function" ? a : ge)
    }
    function a2(t, l, e, a, n) {
        if (ei(t))
            throw Error(h(485));
        if (t = l.action,
        t !== null) {
            var u = {
                payload: n,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(i) {
                    u.listeners.push(i)
                }
            };
            B.T !== null ? e(!0) : u.isTransition = !1,
            a(u),
            e = l.pending,
            e === null ? (u.next = l.pending = u,
            Es(l, u)) : (u.next = e.next,
            l.pending = e.next = u)
        }
    }
    function Es(t, l) {
        var e = l.action
          , a = l.payload
          , n = t.state;
        if (l.isTransition) {
            var u = B.T
              , i = {};
            i.types = u !== null ? u.types : null,
            B.T = i;
            try {
                var c = e(n, a)
                  , r = B.S;
                r !== null && r(i, c),
                xs(t, l, c)
            } catch (y) {
                af(t, l, y)
            } finally {
                u !== null && i.types !== null && (u.types = i.types),
                B.T = u
            }
        } else
            try {
                u = e(n, a),
                xs(t, l, u)
            } catch (y) {
                af(t, l, y)
            }
    }
    function xs(t, l, e) {
        e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(function(a) {
            zs(t, l, a)
        }, function(a) {
            return af(t, l, a)
        }) : zs(t, l, e)
    }
    function zs(t, l, e) {
        l.status = "fulfilled",
        l.value = e,
        Ns(l),
        t.state = e,
        l = t.pending,
        l !== null && (e = l.next,
        e === l ? t.pending = null : (e = e.next,
        l.next = e,
        Es(t, e)))
    }
    function af(t, l, e) {
        var a = t.pending;
        if (t.pending = null,
        a !== null) {
            a = a.next;
            do
                l.status = "rejected",
                l.reason = e,
                Ns(l),
                l = l.next;
            while (l !== a)
        }
        t.action = null
    }
    function Ns(t) {
        t = t.listeners;
        for (var l = 0; l < t.length; l++)
            (0,
            t[l])()
    }
    function Os(t, l) {
        return l
    }
    function _s(t, l) {
        if (at) {
            var e = zt.formState;
            if (e !== null) {
                t: {
                    var a = tt;
                    if (at) {
                        if (_t) {
                            l: {
                                for (var n = _t, u = Hl; n.nodeType !== 8; ) {
                                    if (!u) {
                                        n = null;
                                        break l
                                    }
                                    if (n = Bl(n.nextSibling),
                                    n === null) {
                                        n = null;
                                        break l
                                    }
                                }
                                u = n.data,
                                n = u === "F!" || u === "F" ? n : null
                            }
                            if (n) {
                                _t = Bl(n.nextSibling),
                                a = n.data === "F!";
                                break t
                            }
                        }
                        je(a)
                    }
                    a = !1
                }
                a && (l = e[0])
            }
        }
        return e = ul(),
        e.memoizedState = e.baseState = l,
        a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Os,
            lastRenderedState: l
        },
        e.queue = a,
        e = Zs.bind(null, tt, a),
        a.dispatch = e,
        a = ef(!1),
        u = rf.bind(null, tt, !1, a.queue),
        a = ul(),
        n = {
            state: l,
            dispatch: null,
            action: t,
            pending: null
        },
        a.queue = n,
        e = a2.bind(null, tt, n, u, e),
        n.dispatch = e,
        a.memoizedState = t,
        [l, e, !1]
    }
    function As(t) {
        var l = wt();
        return js(l, xt, t)
    }
    function js(t, l, e) {
        if (l = tf(t, l, Os)[0],
        t = Pu(ge)[0],
        typeof l == "object" && l !== null && typeof l.then == "function")
            try {
                var a = Gn(l)
            } catch (i) {
                throw i === Ga ? ku : i
            }
        else
            a = l;
        l = wt();
        var n = l.queue
          , u = n.dispatch;
        return e !== l.memoizedState && (tt.flags |= 2048,
        Xa(9, {
            destroy: void 0
        }, n2.bind(null, n, e), null)),
        [a, u, t]
    }
    function n2(t, l) {
        t.action = l
    }
    function Cs(t) {
        var l = wt()
          , e = xt;
        if (e !== null)
            return js(l, e, t);
        wt(),
        l = l.memoizedState,
        e = wt();
        var a = e.queue.dispatch;
        return e.memoizedState = t,
        [l, a, !1]
    }
    function Xa(t, l, e, a) {
        return t = {
            tag: t,
            create: e,
            deps: a,
            inst: l,
            next: null
        },
        l = tt.updateQueue,
        l === null && (l = $u(),
        tt.updateQueue = l),
        e = l.lastEffect,
        e === null ? l.lastEffect = t.next = t : (a = e.next,
        e.next = t,
        t.next = a,
        l.lastEffect = t),
        t
    }
    function Ms() {
        return wt().memoizedState
    }
    function ti(t, l, e, a) {
        var n = ul();
        tt.flags |= t,
        n.memoizedState = Xa(1 | l, {
            destroy: void 0
        }, e, a === void 0 ? null : a)
    }
    function li(t, l, e, a) {
        var n = wt();
        a = a === void 0 ? null : a;
        var u = n.memoizedState.inst;
        xt !== null && a !== null && Jc(a, xt.memoizedState.deps) ? n.memoizedState = Xa(l, u, e, a) : (tt.flags |= t,
        n.memoizedState = Xa(1 | l, u, e, a))
    }
    function Ds(t, l) {
        ti(8390656, 8, t, l)
    }
    function nf(t, l) {
        li(2048, 8, t, l)
    }
    function u2(t) {
        tt.flags |= 4;
        var l = tt.updateQueue;
        if (l === null)
            l = $u(),
            tt.updateQueue = l,
            l.events = [t];
        else {
            var e = l.events;
            e === null ? l.events = [t] : e.push(t)
        }
    }
    function Rs(t) {
        var l = wt().memoizedState;
        return u2({
            ref: l,
            nextImpl: t
        }),
        function() {
            if ((vt & 2) !== 0)
                throw Error(h(440));
            return l.impl.apply(void 0, arguments)
        }
    }
    function Us(t, l) {
        return li(4, 2, t, l)
    }
    function Hs(t, l) {
        return li(4, 4, t, l)
    }
    function ws(t, l) {
        if (typeof l == "function") {
            t = t();
            var e = l(t);
            return function() {
                typeof e == "function" ? e() : l(null)
            }
        }
        if (l != null)
            return t = t(),
            l.current = t,
            function() {
                l.current = null
            }
    }
    function Bs(t, l, e) {
        e = e != null ? e.concat([t]) : null,
        li(4, 4, ws.bind(null, l, t), e)
    }
    function uf() {}
    function Ls(t, l) {
        var e = wt();
        l = l === void 0 ? null : l;
        var a = e.memoizedState;
        return l !== null && Jc(l, a[1]) ? a[0] : (e.memoizedState = [t, l],
        t)
    }
    function qs(t, l) {
        var e = wt();
        l = l === void 0 ? null : l;
        var a = e.memoizedState;
        if (l !== null && Jc(l, a[1]))
            return a[0];
        if (a = t(),
        ma) {
            ze(!0);
            try {
                t()
            } finally {
                ze(!1)
            }
        }
        return e.memoizedState = [a, l],
        a
    }
    function cf(t, l, e) {
        return e === void 0 || (ye & 1073741824) !== 0 && (ct & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e,
        t = Wd(),
        tt.lanes |= t,
        Ge |= t,
        e)
    }
    function Ys(t, l, e, a) {
        return xl(e, l) ? e : He.current !== null ? (t = cf(t, e, a),
        xl(t, l) || (Yt = !0),
        t) : (ye & 106) === 0 || (ye & 1073741824) !== 0 && (ct & 261930) === 0 ? (Yt = !0,
        t.memoizedState = e) : (t = Wd(),
        tt.lanes |= t,
        Ge |= t,
        l)
    }
    function Gs(t, l, e, a, n) {
        var u = J.p;
        J.p = u !== 0 && 8 > u ? u : 8;
        var i = B.T
          , c = {};
        c.types = i !== null ? i.types : null,
        B.T = c,
        rf(t, !1, l, e);
        try {
            var r = n()
              , y = B.S;
            if (y !== null && y(c, r),
            r !== null && typeof r == "object" && typeof r.then == "function") {
                var S = t2(r, a);
                Qn(t, l, S, Al(t))
            } else
                Qn(t, l, a, Al(t))
        } catch (E) {
            Qn(t, l, {
                then: function() {},
                status: "rejected",
                reason: E
            }, Al())
        } finally {
            J.p = u,
            i !== null && c.types !== null && (i.types = c.types),
            B.T = i
        }
    }
    function i2() {}
    function ff(t, l, e, a) {
        if (t.tag !== 5)
            throw Error(h(476));
        var n = Qs(t).queue;
        Gs(t, n, l, ie, e === null ? i2 : function() {
            return ks(t),
            e(a)
        }
        )
    }
    function Qs(t) {
        var l = t.memoizedState;
        if (l !== null)
            return l;
        l = {
            memoizedState: ie,
            baseState: ie,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: ge,
                lastRenderedState: ie
            },
            next: null
        };
        var e = {};
        return l.next = {
            memoizedState: e,
            baseState: e,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: ge,
                lastRenderedState: e
            },
            next: null
        },
        t.memoizedState = l,
        t = t.alternate,
        t !== null && (t.memoizedState = l),
        l
    }
    function ks(t) {
        var l = Qs(t);
        l.next === null && (l = t.alternate.memoizedState),
        Qn(t, l.next.queue, {}, Al())
    }
    function of() {
        return Ft(sn)
    }
    function Vs() {
        return wt().memoizedState
    }
    function Xs() {
        return wt().memoizedState
    }
    function c2(t) {
        for (var l = t.return; l !== null; ) {
            switch (l.tag) {
            case 24:
            case 3:
                var e = Al();
                t = Re(e);
                var a = Ue(l, t, e);
                a !== null && (vl(a, l, e),
                wn(a, l, e)),
                l = {
                    cache: wc()
                },
                t.payload = l;
                return
            }
            l = l.return
        }
    }
    function f2(t, l, e) {
        var a = Al();
        e = {
            lane: a,
            revertLane: 0,
            gesture: null,
            action: e,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        ei(t) ? Ks(l, e) : (e = _c(t, l, e, a),
        e !== null && (vl(e, t, a),
        Js(e, l, a)))
    }
    function Zs(t, l, e) {
        var a = Al();
        Qn(t, l, e, a)
    }
    function Qn(t, l, e, a) {
        var n = {
            lane: a,
            revertLane: 0,
            gesture: null,
            action: e,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (ei(t))
            Ks(l, n);
        else {
            var u = t.alternate;
            if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = l.lastRenderedReducer,
            u !== null))
                try {
                    var i = l.lastRenderedState
                      , c = u(i, e);
                    if (n.hasEagerState = !0,
                    n.eagerState = c,
                    xl(c, i))
                        return Ru(t, l, n, 0),
                        zt === null && Du(),
                        !1
                } catch {}
            if (e = _c(t, l, n, a),
            e !== null)
                return vl(e, t, a),
                Js(e, l, a),
                !0
        }
        return !1
    }
    function rf(t, l, e, a) {
        if (a = {
            lane: 2,
            revertLane: to(),
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        ei(t)) {
            if (l)
                throw Error(h(479))
        } else
            l = _c(t, e, a, 2),
            l !== null && vl(l, t, 2)
    }
    function ei(t) {
        var l = t.alternate;
        return t === tt || l !== null && l === tt
    }
    function Ks(t, l) {
        ka = Wu = !0;
        var e = t.pending;
        e === null ? l.next = l : (l.next = e.next,
        e.next = l),
        t.pending = l
    }
    function Js(t, l, e) {
        if ((e & 4194048) !== 0) {
            var a = l.lanes;
            a &= t.pendingLanes,
            e |= a,
            l.lanes = e,
            Wo(t, e)
        }
    }
    var ai = {
        readContext: Ft,
        use: Iu,
        useCallback: Ut,
        useContext: Ut,
        useEffect: Ut,
        useImperativeHandle: Ut,
        useLayoutEffect: Ut,
        useInsertionEffect: Ut,
        useMemo: Ut,
        useReducer: Ut,
        useRef: Ut,
        useState: Ut,
        useDebugValue: Ut,
        useDeferredValue: Ut,
        useTransition: Ut,
        useSyncExternalStore: Ut,
        useId: Ut,
        useHostTransitionStatus: Ut,
        useFormState: Ut,
        useActionState: Ut,
        useOptimistic: Ut,
        useMemoCache: Ut,
        useCacheRefresh: Ut,
        useEffectEvent: Ut
    }
      , Ws = {
        readContext: Ft,
        use: Iu,
        useCallback: function(t, l) {
            return ul().memoizedState = [t, l === void 0 ? null : l],
            t
        },
        useContext: Ft,
        useEffect: Ds,
        useImperativeHandle: function(t, l, e) {
            e = e != null ? e.concat([t]) : null,
            ti(4194308, 4, ws.bind(null, l, t), e)
        },
        useLayoutEffect: function(t, l) {
            return ti(4194308, 4, t, l)
        },
        useInsertionEffect: function(t, l) {
            ti(4, 2, t, l)
        },
        useMemo: function(t, l) {
            var e = ul();
            l = l === void 0 ? null : l;
            var a = t();
            if (ma) {
                ze(!0);
                try {
                    t()
                } finally {
                    ze(!1)
                }
            }
            return e.memoizedState = [a, l],
            a
        },
        useReducer: function(t, l, e) {
            var a = ul();
            if (e !== void 0) {
                var n = e(l);
                if (ma) {
                    ze(!0);
                    try {
                        e(l)
                    } finally {
                        ze(!1)
                    }
                }
            } else
                n = l;
            return a.memoizedState = a.baseState = n,
            t = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: t,
                lastRenderedState: n
            },
            a.queue = t,
            t = t.dispatch = f2.bind(null, tt, t),
            [a.memoizedState, t]
        },
        useRef: function(t) {
            var l = ul();
            return t = {
                current: t
            },
            l.memoizedState = t
        },
        useState: function(t) {
            t = ef(t);
            var l = t.queue
              , e = Zs.bind(null, tt, l);
            return l.dispatch = e,
            [t.memoizedState, e]
        },
        useDebugValue: uf,
        useDeferredValue: function(t, l) {
            var e = ul();
            return cf(e, t, l)
        },
        useTransition: function() {
            var t = ef(!1);
            return t = Gs.bind(null, tt, t.queue, !0, !1),
            ul().memoizedState = t,
            [!1, t]
        },
        useSyncExternalStore: function(t, l, e) {
            var a = tt
              , n = ul();
            if (at) {
                if (e === void 0)
                    throw Error(h(407));
                e = e()
            } else {
                if (e = l(),
                zt === null)
                    throw Error(h(349));
                (ct & 127) !== 0 || ys(a, l, e)
            }
            n.memoizedState = e;
            var u = {
                value: e,
                getSnapshot: l
            };
            return n.queue = u,
            Ds(ps.bind(null, a, u, t), [t]),
            a.flags |= 2048,
            Xa(9, {
                destroy: void 0
            }, gs.bind(null, a, u, e, l), null),
            e
        },
        useId: function() {
            var t = ul()
              , l = zt.identifierPrefix;
            if (at) {
                var e = Fl
                  , a = Wl;
                e = (a & ~(1 << 32 - Tl(a) - 1)).toString(32) + e,
                l = "_" + l + "R_" + e,
                e = Fu++,
                0 < e && (l += "H" + e.toString(32)),
                l += "_"
            } else
                e = l2++,
                l = "_" + l + "r_" + e.toString(32) + "_";
            return t.memoizedState = l
        },
        useHostTransitionStatus: of,
        useFormState: _s,
        useActionState: _s,
        useOptimistic: function(t) {
            var l = ul();
            l.memoizedState = l.baseState = t;
            var e = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return l.queue = e,
            l = rf.bind(null, tt, !0, e),
            e.dispatch = l,
            [t, l]
        },
        useMemoCache: Pc,
        useCacheRefresh: function() {
            return ul().memoizedState = c2.bind(null, tt)
        },
        useEffectEvent: function(t) {
            var l = ul()
              , e = {
                impl: t
            };
            return l.memoizedState = e,
            function() {
                if ((vt & 2) !== 0)
                    throw Error(h(440));
                return e.impl.apply(void 0, arguments)
            }
        }
    }
      , Fs = {
        readContext: Ft,
        use: Iu,
        useCallback: Ls,
        useContext: Ft,
        useEffect: nf,
        useImperativeHandle: Bs,
        useInsertionEffect: Us,
        useLayoutEffect: Hs,
        useMemo: qs,
        useReducer: Pu,
        useRef: Ms,
        useState: function() {
            return Pu(ge)
        },
        useDebugValue: uf,
        useDeferredValue: function(t, l) {
            var e = wt();
            return Ys(e, xt.memoizedState, t, l)
        },
        useTransition: function() {
            var t = Pu(ge)[0]
              , l = wt().memoizedState;
            return [typeof t == "boolean" ? t : Gn(t), l]
        },
        useSyncExternalStore: vs,
        useId: Vs,
        useHostTransitionStatus: of,
        useFormState: As,
        useActionState: As,
        useOptimistic: function(t, l) {
            var e = wt();
            return Ts(e, xt, t, l)
        },
        useMemoCache: Pc,
        useCacheRefresh: Xs,
        useEffectEvent: Rs
    }
      , o2 = {
        readContext: Ft,
        use: Iu,
        useCallback: Ls,
        useContext: Ft,
        useEffect: nf,
        useImperativeHandle: Bs,
        useInsertionEffect: Us,
        useLayoutEffect: Hs,
        useMemo: qs,
        useReducer: lf,
        useRef: Ms,
        useState: function() {
            return lf(ge)
        },
        useDebugValue: uf,
        useDeferredValue: function(t, l) {
            var e = wt();
            return xt === null ? cf(e, t, l) : Ys(e, xt.memoizedState, t, l)
        },
        useTransition: function() {
            var t = lf(ge)[0]
              , l = wt().memoizedState;
            return [typeof t == "boolean" ? t : Gn(t), l]
        },
        useSyncExternalStore: vs,
        useId: Vs,
        useHostTransitionStatus: of,
        useFormState: Cs,
        useActionState: Cs,
        useOptimistic: function(t, l) {
            var e = wt();
            return xt !== null ? Ts(e, xt, t, l) : (e.baseState = t,
            [t, e.queue.dispatch])
        },
        useMemoCache: Pc,
        useCacheRefresh: Xs,
        useEffectEvent: Rs
    };
    function sf(t, l, e, a) {
        l = t.memoizedState,
        e = e(a, l),
        e = e == null ? l : w({}, l, e),
        t.memoizedState = e,
        t.lanes === 0 && (t.updateQueue.baseState = e)
    }
    var df = {
        enqueueSetState: function(t, l, e) {
            t = t._reactInternals;
            var a = Al()
              , n = Re(a);
            n.payload = l,
            e != null && (n.callback = e),
            l = Ue(t, n, a),
            l !== null && (vl(l, t, a),
            wn(l, t, a))
        },
        enqueueReplaceState: function(t, l, e) {
            t = t._reactInternals;
            var a = Al()
              , n = Re(a);
            n.tag = 1,
            n.payload = l,
            e != null && (n.callback = e),
            l = Ue(t, n, a),
            l !== null && (vl(l, t, a),
            wn(l, t, a))
        },
        enqueueForceUpdate: function(t, l) {
            t = t._reactInternals;
            var e = Al()
              , a = Re(e);
            a.tag = 2,
            l != null && (a.callback = l),
            l = Ue(t, a, e),
            l !== null && (vl(l, t, e),
            wn(l, t, e))
        }
    };
    function $s(t, l, e, a, n, u, i) {
        return t = t.stateNode,
        typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : l.prototype && l.prototype.isPureReactComponent ? !An(e, a) || !An(n, u) : !0
    }
    function Is(t, l, e, a) {
        t = l.state,
        typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, a),
        typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, a),
        l.state !== t && df.enqueueReplaceState(l, l.state, null)
    }
    function va(t, l) {
        var e = l;
        if ("ref" in l) {
            e = {};
            for (var a in l)
                a !== "ref" && (e[a] = l[a])
        }
        if (t = t.defaultProps) {
            e === l && (e = w({}, e));
            for (var n in t)
                e[n] === void 0 && (e[n] = t[n])
        }
        return e
    }
    function Ps(t) {
        Mu(t)
    }
    function td(t) {
        console.error(t)
    }
    function ld(t) {
        Mu(t)
    }
    function ni(t, l) {
        try {
            var e = t.onUncaughtError;
            e(l.value, {
                componentStack: l.stack
            })
        } catch (a) {
            setTimeout(function() {
                throw a
            })
        }
    }
    function ed(t, l, e) {
        try {
            var a = t.onCaughtError;
            a(e.value, {
                componentStack: e.stack,
                errorBoundary: l.tag === 1 ? l.stateNode : null
            })
        } catch (n) {
            setTimeout(function() {
                throw n
            })
        }
    }
    function hf(t, l, e) {
        return e = Re(e),
        e.tag = 3,
        e.payload = {
            element: null
        },
        e.callback = function() {
            ni(t, l)
        }
        ,
        e
    }
    function ad(t) {
        return t = Re(t),
        t.tag = 3,
        t
    }
    function nd(t, l, e, a) {
        var n = e.type.getDerivedStateFromError;
        if (typeof n == "function") {
            var u = a.value;
            t.payload = function() {
                return n(u)
            }
            ,
            t.callback = function() {
                ed(l, e, a)
            }
        }
        var i = e.stateNode;
        i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
            ed(l, e, a),
            typeof n != "function" && (Qe === null ? Qe = new Set([this]) : Qe.add(this));
            var c = a.stack;
            this.componentDidCatch(a.value, {
                componentStack: c !== null ? c : ""
            })
        }
        )
    }
    function r2(t, l, e, a, n) {
        if (e.flags |= 32768,
        a !== null && typeof a == "object" && typeof a.then == "function") {
            if (l = e.alternate,
            l !== null && ca(l, e, n, !0),
            e = $t.current,
            e !== null) {
                switch (e.tag) {
                case 31:
                case 13:
                case 19:
                    return el === null ? Ni() : e.alternate === null && Ht === 0 && (Ht = 3),
                    e.flags &= -257,
                    e.flags |= 65536,
                    e.lanes = n,
                    a === Vu ? e.flags |= 16384 : (l = e.updateQueue,
                    l === null ? e.updateQueue = new Set([a]) : l.add(a),
                    $f(t, a, n)),
                    !1;
                case 22:
                    return e.flags |= 65536,
                    a === Vu ? e.flags |= 16384 : (l = e.updateQueue,
                    l === null ? (l = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a])
                    },
                    e.updateQueue = l) : (e = l.retryQueue,
                    e === null ? l.retryQueue = new Set([a]) : e.add(a)),
                    $f(t, a, n)),
                    !1
                }
                throw Error(h(435, e.tag))
            }
            return $f(t, a, n),
            Ni(),
            !1
        }
        if (at)
            return l = $t.current,
            l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256),
            l.flags |= 65536,
            l.lanes = n,
            a !== Dc && (t = Error(h(422), {
                cause: a
            }),
            Mn(Dl(t, e)))) : (a !== Dc && (l = Error(h(423), {
                cause: a
            }),
            Mn(Dl(l, e))),
            t = t.current.alternate,
            t.flags |= 65536,
            n &= -n,
            t.lanes |= n,
            a = Dl(a, e),
            n = hf(t.stateNode, a, n),
            Qc(t, n),
            Ht !== 4 && (Ht = 2)),
            !1;
        var u = Error(h(520), {
            cause: a
        });
        if (u = Dl(u, e),
        Fn === null ? Fn = [u] : Fn.push(u),
        Ht !== 4 && (Ht = 2),
        l === null)
            return !0;
        a = Dl(a, e),
        e = l;
        do {
            switch (e.tag) {
            case 3:
                return e.flags |= 65536,
                t = n & -n,
                e.lanes |= t,
                t = hf(e.stateNode, a, t),
                Qc(e, t),
                !1;
            case 1:
                if (l = e.type,
                u = e.stateNode,
                (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Qe === null || !Qe.has(u))))
                    return e.flags |= 65536,
                    n &= -n,
                    e.lanes |= n,
                    n = ad(n),
                    nd(n, t, e, a),
                    Qc(e, n),
                    !1;
                break;
            case 22:
                if (e.memoizedState !== null)
                    return e.flags |= 65536,
                    !1
            }
            e = e.return
        } while (e !== null);
        return !1
    }
    var mf = Error(h(461))
      , Yt = !1;
    function Qt(t, l, e, a) {
        l.child = t === null ? fs(l, null, e, a) : ha(l, t.child, e, a)
    }
    function ud(t, l, e, a, n) {
        e = e.render;
        var u = l.ref;
        if ("ref" in a) {
            var i = {};
            for (var c in a)
                c !== "ref" && (i[c] = a[c])
        } else
            i = a;
        return fa(l),
        a = Wc(t, l, e, i, u, n),
        c = Fc(),
        t !== null && !Yt ? ($c(t, l, n),
        pe(t, l, n)) : (at && c && Bu(l),
        l.flags |= 1,
        Qt(t, l, a, n),
        l.child)
    }
    function id(t, l, e, a, n) {
        if (t === null) {
            var u = e.type;
            return typeof u == "function" && !Ac(u) && u.defaultProps === void 0 && e.compare === null ? (l.tag = 15,
            l.type = u,
            cd(t, l, u, a, n)) : (t = Hu(e.type, null, a, l, l.mode, n),
            t.ref = l.ref,
            t.return = l,
            l.child = t)
        }
        if (u = t.child,
        !Ef(t, n)) {
            var i = u.memoizedProps;
            if (e = e.compare,
            e = e !== null ? e : An,
            e(i, a) && t.ref === l.ref)
                return pe(t, l, n)
        }
        return l.flags |= 1,
        t = de(u, a),
        t.ref = l.ref,
        t.return = l,
        l.child = t
    }
    function cd(t, l, e, a, n) {
        if (t !== null) {
            var u = t.memoizedProps;
            if (An(u, a) && t.ref === l.ref)
                if (Yt = !1,
                l.pendingProps = a = u,
                Ef(t, n))
                    (t.flags & 131072) !== 0 && (Yt = !0);
                else
                    return l.lanes = t.lanes,
                    pe(t, l, n)
        }
        return vf(t, l, e, a, n)
    }
    function fd(t, l, e, a) {
        var n = a.children
          , u = t !== null ? t.memoizedState : null;
        if (t === null && l.stateNode === null && (l.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        a.mode === "hidden") {
            if ((l.flags & 128) !== 0) {
                if (u = u !== null ? u.baseLanes | e : e,
                t !== null) {
                    for (a = l.child = t.child,
                    n = 0; a !== null; )
                        n = n | a.lanes | a.childLanes,
                        a = a.sibling;
                    a = n & ~u
                } else
                    a = 0,
                    l.child = null;
                return od(t, l, u, e, a)
            }
            if ((e & 536870912) !== 0)
                l.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                t !== null && Qu(l, u !== null ? u.cachePool : null),
                u !== null ? ss(l, u) : Vc(),
                ds(l);
            else
                return a = l.lanes = 536870912,
                od(t, l, u !== null ? u.baseLanes | e : e, e, a)
        } else
            u !== null ? (Qu(l, u.cachePool),
            ss(l, u),
            Be(),
            l.memoizedState = null) : (t !== null && Qu(l, null),
            Vc(),
            Be());
        return Qt(t, l, n, e),
        l.child
    }
    function kn(t, l) {
        return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        l.sibling
    }
    function od(t, l, e, a, n) {
        var u = Lc();
        return u = u === null ? null : {
            parent: Lt._currentValue,
            pool: u
        },
        l.memoizedState = {
            baseLanes: e,
            cachePool: u
        },
        t !== null && Qu(l, null),
        Vc(),
        ds(l),
        t !== null && ca(t, l, a, !0),
        l.childLanes = n,
        null
    }
    function ui(t, l) {
        return l = ii({
            mode: l.mode,
            children: l.children
        }, t.mode),
        l.ref = t.ref,
        t.child = l,
        l.return = t,
        l
    }
    function rd(t, l, e) {
        return ha(l, t.child, null, e),
        t = ui(l, l.pendingProps),
        t.flags |= 2,
        zl(l),
        l.memoizedState = null,
        t
    }
    function s2(t, l, e) {
        var a = l.pendingProps
          , n = (l.flags & 128) !== 0;
        if (l.flags &= -129,
        t === null) {
            if (at) {
                if (a.mode === "hidden")
                    return t = ui(l, a),
                    l.lanes = 536870912,
                    t.memoizedState = {
                        baseLanes: 0,
                        cachePool: null
                    },
                    kn(null, t);
                if (Zc(l),
                (t = _t) ? (t = w0(t, Hl),
                t = t !== null && t.data === "&" ? t : null,
                t !== null && (l.memoizedState = {
                    dehydrated: t,
                    treeContext: _e !== null ? {
                        id: Wl,
                        overflow: Fl
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                e = Kr(t),
                e.return = l,
                l.child = e,
                Vt = l,
                _t = null)) : t = null,
                t === null)
                    throw je(l);
                return l.lanes = 536870912,
                null
            }
            return ui(l, a)
        }
        var u = t.memoizedState;
        if (u !== null) {
            var i = u.dehydrated;
            if (Zc(l),
            n)
                if (l.flags & 256)
                    l.flags &= -257,
                    l = rd(t, l, e);
                else if (l.memoizedState !== null)
                    l.child = t.child,
                    l.flags |= 128,
                    l = null;
                else
                    throw Error(h(558));
            else if (Yt || ca(t, l, e, !1),
            n = (e & t.childLanes) !== 0,
            Yt || n) {
                if (He.current === null) {
                    if (a = zt,
                    a !== null && (i = Fo(a, e),
                    i !== 0 && i !== u.retryLane))
                        throw u.retryLane = i,
                        aa(t, i),
                        vl(a, t, i),
                        mf;
                    Ni()
                }
                l = rd(t, l, e)
            } else
                t = u.treeContext,
                _t = Bl(i.nextSibling),
                Vt = l,
                at = !0,
                Ae = null,
                Hl = !1,
                t !== null && Fr(l, t),
                l = ui(l, a),
                l.flags |= 134221824;
            return l
        }
        return t = de(t.child, {
            mode: a.mode,
            children: a.children
        }),
        t.ref = l.ref,
        l.child = t,
        t.return = l,
        t
    }
    function Za(t, l) {
        var e = l.ref;
        if (e === null)
            t !== null && t.ref !== null && (l.flags |= 4194816);
        else {
            if (typeof e != "function" && typeof e != "object")
                throw Error(h(284));
            (t === null || t.ref !== e) && (l.flags |= 4194816)
        }
    }
    function vf(t, l, e, a, n) {
        return fa(l),
        e = Wc(t, l, e, a, void 0, n),
        a = Fc(),
        t !== null && !Yt ? ($c(t, l, n),
        pe(t, l, n)) : (at && a && Bu(l),
        l.flags |= 1,
        Qt(t, l, e, n),
        l.child)
    }
    function sd(t, l, e, a, n, u) {
        return fa(l),
        l.updateQueue = null,
        e = ms(l, a, e, n),
        hs(t),
        a = Fc(),
        t !== null && !Yt ? ($c(t, l, u),
        pe(t, l, u)) : (at && a && Bu(l),
        l.flags |= 1,
        Qt(t, l, e, u),
        l.child)
    }
    function dd(t, l, e, a, n) {
        if (fa(l),
        l.stateNode === null) {
            var u = wa
              , i = e.contextType;
            typeof i == "object" && i !== null && (u = Ft(i)),
            u = new e(a,u),
            l.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null,
            u.updater = df,
            l.stateNode = u,
            u._reactInternals = l,
            u = l.stateNode,
            u.props = a,
            u.state = l.memoizedState,
            u.refs = {},
            Yc(l),
            i = e.contextType,
            u.context = typeof i == "object" && i !== null ? Ft(i) : wa,
            u.state = l.memoizedState,
            i = e.getDerivedStateFromProps,
            typeof i == "function" && (sf(l, e, i, a),
            u.state = l.memoizedState),
            typeof e.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state,
            typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(),
            i !== u.state && df.enqueueReplaceState(u, u.state, null),
            Ln(l, a, u, n),
            Bn(),
            u.state = l.memoizedState),
            typeof u.componentDidMount == "function" && (l.flags |= 4194308),
            a = !0
        } else if (t === null) {
            u = l.stateNode;
            var c = l.memoizedProps
              , r = va(e, c);
            u.props = r;
            var y = u.context
              , S = e.contextType;
            i = wa,
            typeof S == "object" && S !== null && (i = Ft(S));
            var E = e.getDerivedStateFromProps;
            S = typeof E == "function" || typeof u.getSnapshotBeforeUpdate == "function",
            c = l.pendingProps !== c,
            S || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || y !== i) && Is(l, u, a, i),
            De = !1;
            var m = l.memoizedState;
            u.state = m,
            Ln(l, a, u, n),
            Bn(),
            y = l.memoizedState,
            c || m !== y || De ? (typeof E == "function" && (sf(l, e, E, a),
            y = l.memoizedState),
            (r = De || $s(l, e, r, a, m, y, i)) ? (S || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()),
            typeof u.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (l.flags |= 4194308),
            l.memoizedProps = a,
            l.memoizedState = y),
            u.props = a,
            u.state = y,
            u.context = i,
            a = r) : (typeof u.componentDidMount == "function" && (l.flags |= 4194308),
            a = !1)
        } else {
            u = l.stateNode,
            Gc(t, l),
            i = l.memoizedProps,
            S = va(e, i),
            u.props = S,
            E = l.pendingProps,
            m = u.context,
            y = e.contextType,
            r = wa,
            typeof y == "object" && y !== null && (r = Ft(y)),
            c = e.getDerivedStateFromProps,
            (y = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== E || m !== r) && Is(l, u, a, r),
            De = !1,
            m = l.memoizedState,
            u.state = m,
            Ln(l, a, u, n),
            Bn();
            var p = l.memoizedState;
            i !== E || m !== p || De || t !== null && t.dependencies !== null && Yu(t.dependencies) ? (typeof c == "function" && (sf(l, e, c, a),
            p = l.memoizedState),
            (S = De || $s(l, e, S, a, m, p, r) || t !== null && t.dependencies !== null && Yu(t.dependencies)) ? (y || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, p, r),
            typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(a, p, r)),
            typeof u.componentDidUpdate == "function" && (l.flags |= 4),
            typeof u.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && m === t.memoizedState || (l.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && m === t.memoizedState || (l.flags |= 1024),
            l.memoizedProps = a,
            l.memoizedState = p),
            u.props = a,
            u.state = p,
            u.context = r,
            a = S) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && m === t.memoizedState || (l.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && m === t.memoizedState || (l.flags |= 1024),
            a = !1)
        }
        return u = a,
        Za(t, l),
        a = (l.flags & 128) !== 0,
        u || a ? (u = l.stateNode,
        e = a && typeof e.getDerivedStateFromError != "function" ? null : u.render(),
        l.flags |= 1,
        t !== null && a ? (l.child = ha(l, t.child, null, n),
        l.child = ha(l, null, e, n)) : Qt(t, l, e, n),
        l.memoizedState = u.state,
        t = l.child) : t = pe(t, l, n),
        t
    }
    function hd(t, l, e, a) {
        return ua(),
        l.flags |= 256,
        Qt(t, l, e, a),
        l.child
    }
    var yf = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function gf(t) {
        return {
            baseLanes: t,
            cachePool: es()
        }
    }
    function pf(t, l, e) {
        return t = t !== null ? t.childLanes & ~e : 0,
        l && (t |= _l),
        t
    }
    function md(t, l, e) {
        var a = l.pendingProps, n = !1, u = (l.flags & 128) !== 0, i;
        if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (It.current & 2) !== 0),
        i && (n = !0,
        l.flags &= -129),
        i = (l.flags & 32) !== 0,
        l.flags &= -33,
        t === null) {
            if (at) {
                if (n ? we(l) : Be(),
                (t = _t) ? (t = w0(t, Hl),
                t = t !== null && t.data !== "&" ? t : null,
                t !== null && (l.memoizedState = {
                    dehydrated: t,
                    treeContext: _e !== null ? {
                        id: Wl,
                        overflow: Fl
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                e = Kr(t),
                e.return = l,
                l.child = e,
                Vt = l,
                _t = null)) : t = null,
                t === null)
                    throw je(l);
                return po(t) ? l.lanes = 32 : l.lanes = 536870912,
                null
            }
            return u = a.children,
            a = a.fallback,
            n ? (Be(),
            n = l.mode,
            u = ii({
                mode: "hidden",
                children: u
            }, n),
            a = na(a, n, e, null),
            u.return = l,
            a.return = l,
            u.sibling = a,
            l.child = u,
            a = l.child,
            a.memoizedState = gf(e),
            a.childLanes = pf(t, i, e),
            l.memoizedState = yf,
            kn(null, a)) : (we(l),
            Sf(l, u))
        }
        var c = t.memoizedState;
        if (c !== null) {
            var r = c.dehydrated;
            if (r !== null)
                return d2(t, l, u, i, a, r, c, e)
        }
        return n ? (Be(),
        n = a.fallback,
        u = l.mode,
        c = t.child,
        r = c.sibling,
        a = de(c, {
            mode: "hidden",
            children: a.children
        }),
        a.subtreeFlags = c.subtreeFlags & 1206910976,
        r !== null ? n = de(r, n) : (n = na(n, u, e, null),
        n.flags |= 2),
        n.return = l,
        a.return = l,
        a.sibling = n,
        l.child = a,
        kn(null, a),
        a = l.child,
        n = t.child.memoizedState,
        n === null ? n = gf(e) : (u = n.cachePool,
        u !== null ? (c = Lt._currentValue,
        u = u.parent !== c ? {
            parent: c,
            pool: c
        } : u) : u = es(),
        n = {
            baseLanes: n.baseLanes | e,
            cachePool: u
        }),
        a.memoizedState = n,
        a.childLanes = pf(t, i, e),
        l.memoizedState = yf,
        kn(t.child, a)) : (we(l),
        e = t.child,
        t = e.sibling,
        e = de(e, {
            mode: "visible",
            children: a.children
        }),
        e.return = l,
        e.sibling = null,
        t !== null && (i = l.deletions,
        i === null ? (l.deletions = [t],
        l.flags |= 16) : i.push(t)),
        l.child = e,
        l.memoizedState = null,
        e)
    }
    function Sf(t, l) {
        return l = ii({
            mode: "visible",
            children: l
        }, t.mode),
        l.return = t,
        t.child = l
    }
    function ii(t, l) {
        return t = sl(22, t, null, l),
        t.lanes = 0,
        t
    }
    function ci(t, l, e) {
        return ha(l, t.child, null, e),
        t = Sf(l, l.pendingProps.children),
        t.flags |= 2,
        l.memoizedState = null,
        t
    }
    function d2(t, l, e, a, n, u, i, c) {
        if (e)
            return l.flags & 256 ? (we(l),
            l.flags &= -257,
            ci(t, l, c)) : l.memoizedState !== null ? (Be(),
            l.child = t.child,
            l.flags |= 128,
            null) : (Be(),
            u = n.fallback,
            i = l.mode,
            n = ii({
                mode: "visible",
                children: n.children
            }, i),
            u = na(u, i, c, null),
            u.flags |= 2,
            n.return = l,
            u.return = l,
            n.sibling = u,
            l.child = n,
            ha(l, t.child, null, c),
            n = l.child,
            n.memoizedState = gf(c),
            n.childLanes = pf(t, a, c),
            l.memoizedState = yf,
            kn(null, n));
        if (we(l),
        po(u)) {
            if (a = u.nextSibling && u.nextSibling.dataset,
            a)
                var r = a.dgst;
            return a = r,
            a !== "" && (n = Error(h(419)),
            n.stack = "",
            n.digest = a,
            Mn({
                value: n,
                source: null,
                stack: null
            })),
            ci(t, l, c)
        }
        if (Yt || ca(t, l, c, !1),
        a = (c & t.childLanes) !== 0,
        Yt || a) {
            if (He.current !== null)
                return ci(t, l, c);
            if (a = zt,
            a !== null && (n = Fo(a, c),
            n !== 0 && n !== i.retryLane))
                throw i.retryLane = n,
                aa(t, n),
                vl(a, t, n),
                mf;
            return go(u) || Ni(),
            ci(t, l, c)
        }
        return go(u) ? (l.flags |= 192,
        l.child = t.child,
        null) : (t = i.treeContext,
        _t = Bl(u.nextSibling),
        Vt = l,
        at = !0,
        Ae = null,
        Hl = !1,
        t !== null && Fr(l, t),
        l = Sf(l, n.children),
        l.flags |= 134221824,
        l)
    }
    function vd(t, l, e) {
        t.lanes |= l;
        var a = t.alternate;
        a !== null && (a.lanes |= l),
        qu(t.return, l, e)
    }
    function yd(t) {
        for (var l = null; t !== null; ) {
            var e = t.alternate;
            e !== null && Ju(e) === null && (l = t),
            t = t.sibling
        }
        return l
    }
    function fi(t, l, e, a, n, u) {
        var i = t.memoizedState;
        i === null ? t.memoizedState = {
            isBackwards: l,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: e,
            tailMode: n,
            treeForkCount: u
        } : (i.isBackwards = l,
        i.rendering = null,
        i.renderingStartTime = 0,
        i.last = a,
        i.tail = e,
        i.tailMode = n,
        i.treeForkCount = u)
    }
    function bf(t) {
        var l = t.child;
        for (t.child = null; l !== null; ) {
            var e = l.sibling;
            l.sibling = t.child,
            t.child = l,
            l = e
        }
    }
    function Tf(t, l, e) {
        var a = l.pendingProps
          , n = a.revealOrder
          , u = a.tail;
        a = a.children;
        var i = It.current;
        if (l.flags & 128)
            return qn(l, i),
            null;
        var c = (i & 2) !== 0;
        if (c ? (i = i & 1 | 2,
        l.flags |= 128) : i &= 1,
        qn(l, i),
        n === "backwards" && t !== null ? (bf(t),
        Qt(t, l, a, e),
        bf(t)) : Qt(t, l, a, e),
        a = at ? Cn : 0,
        !c && t !== null && (t.flags & 128) !== 0)
            t: for (t = l.child; t !== null; ) {
                if (t.tag === 13)
                    t.memoizedState !== null && vd(t, e, l);
                else if (t.tag === 19)
                    vd(t, e, l);
                else if (t.child !== null) {
                    t.child.return = t,
                    t = t.child;
                    continue
                }
                if (t === l)
                    break t;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === l)
                        break t;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        switch (n) {
        case "backwards":
            e = yd(l.child),
            e === null ? (n = l.child,
            l.child = null) : (n = e.sibling,
            e.sibling = null,
            bf(l)),
            fi(l, !0, n, null, u, a);
            break;
        case "unstable_legacy-backwards":
            for (e = null,
            n = l.child,
            l.child = null; n !== null; ) {
                if (t = n.alternate,
                t !== null && Ju(t) === null) {
                    l.child = n;
                    break
                }
                t = n.sibling,
                n.sibling = e,
                e = n,
                n = t
            }
            fi(l, !0, e, null, u, a);
            break;
        case "together":
            fi(l, !1, null, null, void 0, a);
            break;
        case "independent":
            l.memoizedState = null;
            break;
        default:
            e = yd(l.child),
            e === null ? (n = l.child,
            l.child = null) : (n = e.sibling,
            e.sibling = null),
            fi(l, !1, n, e, u, a)
        }
        return l.child
    }
    function gd(t, l, e) {
        var a = l.pendingProps;
        return Ce(l, l.type, a.value),
        Qt(t, l, a.children, e),
        l.child
    }
    function pe(t, l, e) {
        if (t !== null && (l.dependencies = t.dependencies),
        Ge |= l.lanes,
        (e & l.childLanes) === 0)
            if (t !== null) {
                if (ca(t, l, e, !1),
                (e & l.childLanes) === 0)
                    return null
            } else
                return null;
        if (t !== null && l.child !== t.child)
            throw Error(h(153));
        if (l.child !== null) {
            for (t = l.child,
            e = de(t, t.pendingProps),
            l.child = e,
            e.return = l; t.sibling !== null; )
                t = t.sibling,
                e = e.sibling = de(t, t.pendingProps),
                e.return = l;
            e.sibling = null
        }
        return l.child
    }
    function Ef(t, l) {
        return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies,
        !!(t !== null && Yu(t)))
    }
    function h2(t, l, e) {
        switch (l.tag) {
        case 3:
            hu(l, l.stateNode.containerInfo),
            Ce(l, Lt, t.memoizedState.cache),
            ua();
            break;
        case 27:
        case 5:
            Ji(l);
            break;
        case 4:
            hu(l, l.stateNode.containerInfo);
            break;
        case 10:
            Ce(l, l.type, l.memoizedProps.value);
            break;
        case 31:
            if (l.memoizedState !== null)
                return l.flags |= 128,
                Zc(l),
                null;
            break;
        case 13:
            var a = l.memoizedState;
            if (a !== null) {
                if (a.dehydrated !== null)
                    return we(l),
                    l.flags |= 128,
                    null;
                a = ca(t, l, e, !1);
                var n = l.child.childLanes;
                return a || (e & n) !== 0 ? md(t, l, e) : (we(l),
                t = pe(t, l, e),
                t !== null ? t.sibling : null)
            }
            we(l);
            break;
        case 19:
            if (l.flags & 128)
                return Tf(t, l, e);
            if (n = (t.flags & 128) !== 0,
            a = (e & l.childLanes) !== 0,
            a || (ca(t, l, e, !1),
            a = (e & l.childLanes) !== 0),
            n) {
                if (a)
                    return Tf(t, l, e);
                l.flags |= 128
            }
            if (n = l.memoizedState,
            n !== null && (n.rendering = null,
            n.tail = null,
            n.lastEffect = null),
            qn(l, It.current),
            a)
                break;
            return null;
        case 22:
            return l.lanes = 0,
            fd(t, l, e, l.pendingProps);
        case 24:
            Ce(l, Lt, t.memoizedState.cache)
        }
        return pe(t, l, e)
    }
    function pd(t, l, e) {
        if (t !== null)
            if (t.memoizedProps !== l.pendingProps)
                Yt = !0;
            else {
                if (!Ef(t, e) && (l.flags & 128) === 0)
                    return Yt = !1,
                    h2(t, l, e);
                Yt = (t.flags & 131072) !== 0
            }
        else
            Yt = !1,
            at && (l.flags & 1048576) !== 0 && Wr(l, Cn, l.index);
        switch (l.lanes = 0,
        l.tag) {
        case 16:
            t: {
                var a = l.pendingProps;
                if (t = sa(l.elementType),
                l.type = t,
                typeof t == "function")
                    Ac(t) ? (a = va(t, a),
                    l.tag = 1,
                    l = dd(null, l, t, a, e)) : (l.tag = 0,
                    l = vf(null, l, t, a, e));
                else {
                    if (t != null) {
                        var n = t.$$typeof;
                        if (n === j) {
                            l.tag = 11,
                            l = ud(null, l, t, a, e);
                            break t
                        } else if (n === pt) {
                            l.tag = 14,
                            l = id(null, l, t, a, e);
                            break t
                        } else if (n === Et) {
                            l.tag = 10,
                            l.type = t,
                            l = gd(null, l, e);
                            break t
                        }
                    }
                    throw l = dt(t) || t,
                    Error(h(306, l, ""))
                }
            }
            return l;
        case 0:
            return vf(t, l, l.type, l.pendingProps, e);
        case 1:
            return a = l.type,
            n = va(a, l.pendingProps),
            dd(t, l, a, n, e);
        case 3:
            t: {
                if (hu(l, l.stateNode.containerInfo),
                t === null)
                    throw Error(h(387));
                a = l.pendingProps;
                var u = l.memoizedState;
                n = u.element,
                Gc(t, l),
                Ln(l, a, null, e);
                var i = l.memoizedState;
                if (a = i.cache,
                Ce(l, Lt, a),
                a !== u.cache && Hc(l, [Lt], e, !0),
                Bn(),
                a = i.element,
                u.isDehydrated)
                    if (u = {
                        element: a,
                        isDehydrated: !1,
                        cache: i.cache
                    },
                    l.updateQueue.baseState = u,
                    l.memoizedState = u,
                    l.flags & 256) {
                        l = hd(t, l, a, e);
                        break t
                    } else if (a !== n) {
                        n = Dl(Error(h(424)), l),
                        Mn(n),
                        l = hd(t, l, a, e);
                        break t
                    } else
                        for (t = l.stateNode.containerInfo,
                        t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t,
                        _t = Bl(t.firstChild),
                        Vt = l,
                        at = !0,
                        Ae = null,
                        Hl = !0,
                        e = fs(l, null, a, e),
                        l.child = e; e; )
                            e.flags = e.flags & -3 | 134221824,
                            e = e.sibling;
                else {
                    if (ua(),
                    a === n) {
                        l = pe(t, l, e);
                        break t
                    }
                    Qt(t, l, a, e)
                }
                l = l.child
            }
            return l;
        case 26:
            return Za(t, l),
            t === null ? (e = k0(l.type, null, l.pendingProps, null)) ? l.memoizedState = e : at || (l.stateNode = E0(l.type, l.pendingProps, Ee.current, l)) : l.memoizedState = k0(l.type, t.memoizedProps, l.pendingProps, t.memoizedState),
            null;
        case 27:
            return Ji(l),
            t === null && at && (a = l.stateNode = q0(l.type, l.pendingProps, Ee.current),
            Vt = l,
            Hl = !0,
            n = _t,
            Xe(l.type) ? (So = n,
            _t = Bl(a.firstChild)) : _t = n),
            Qt(t, l, l.pendingProps.children, e),
            Za(t, l),
            t === null && (l.flags |= 4194304),
            l.child;
        case 5:
            return t === null && at && ((n = a = _t) && (a = cm(a, l.type, l.pendingProps, Hl),
            a !== null ? (l.stateNode = a,
            Vt = l,
            _t = Bl(a.firstChild),
            Hl = !1,
            n = !0) : n = !1),
            n || je(l)),
            Ji(l),
            n = l.type,
            u = l.pendingProps,
            i = t !== null ? t.memoizedProps : null,
            a = u.children,
            oo(n, u) ? a = null : i !== null && oo(n, i) && (l.flags |= 32),
            l.memoizedState !== null && (n = Wc(t, l, e2, null, null, e),
            sn._currentValue = n),
            Za(t, l),
            Qt(t, l, a, e),
            l.child;
        case 6:
            return t === null && at && ((t = e = _t) && (e = fm(e, l.pendingProps, Hl),
            e !== null ? (l.stateNode = e,
            Vt = l,
            _t = null,
            t = !0) : t = !1),
            t || je(l)),
            null;
        case 13:
            return md(t, l, e);
        case 4:
            return hu(l, l.stateNode.containerInfo),
            a = l.pendingProps,
            t === null ? l.child = ha(l, null, a, e) : Qt(t, l, a, e),
            l.child;
        case 11:
            return ud(t, l, l.type, l.pendingProps, e);
        case 7:
            return a = l.pendingProps,
            Za(t, l),
            Qt(t, l, a, e),
            l.child;
        case 8:
            return Qt(t, l, l.pendingProps.children, e),
            l.child;
        case 12:
            return Qt(t, l, l.pendingProps.children, e),
            l.child;
        case 10:
            return gd(t, l, e);
        case 9:
            return n = l.type._context,
            a = l.pendingProps.children,
            fa(l),
            n = Ft(n),
            a = a(n),
            l.flags |= 1,
            Qt(t, l, a, e),
            l.child;
        case 14:
            return id(t, l, l.type, l.pendingProps, e);
        case 15:
            return cd(t, l, l.type, l.pendingProps, e);
        case 19:
            return Tf(t, l, e);
        case 31:
            return s2(t, l, e);
        case 22:
            return fd(t, l, e, l.pendingProps);
        case 24:
            return fa(l),
            a = Ft(Lt),
            t === null ? (n = Lc(),
            n === null && (n = zt,
            u = wc(),
            n.pooledCache = u,
            u.refCount++,
            u !== null && (n.pooledCacheLanes |= e),
            n = u),
            l.memoizedState = {
                parent: a,
                cache: n
            },
            Yc(l),
            Ce(l, Lt, n)) : ((t.lanes & e) !== 0 && (Gc(t, l),
            Ln(l, null, null, e),
            Bn()),
            n = t.memoizedState,
            u = l.memoizedState,
            n.parent !== a ? (n = {
                parent: a,
                cache: a
            },
            l.memoizedState = n,
            l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = n),
            Ce(l, Lt, a)) : (a = u.cache,
            Ce(l, Lt, a),
            a !== n.cache && Hc(l, [Lt], e, !0))),
            Qt(t, l, l.pendingProps.children, e),
            l.child;
        case 30:
            return l.stateNode === null && (l.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null
            }),
            a = l.pendingProps,
            a.name != null && a.name !== "auto" ? l.flags |= t === null ? 18882560 : 18874368 : at && Bu(l),
            t !== null && t.memoizedProps.name !== a.name ? l.flags |= 4194816 : Za(t, l),
            Qt(t, l, a.children, e),
            l.child;
        case 29:
            throw l.pendingProps
        }
        throw Error(h(156, l.tag))
    }
    function Se(t) {
        t.flags |= 4
    }
    function xf(t, l, e, a, n) {
        var u;
        if ((u = (t.mode & 32) !== 0) && (u = e === null ? K0(l, a) : K0(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)),
        u) {
            if (t.flags |= 16777216,
            (n & 335544128) === n)
                if (t.stateNode.complete)
                    t.flags |= 8192;
                else if (Pd())
                    t.flags |= 8192;
                else
                    throw da = Vu,
                    qc
        } else
            t.flags &= -16777217
    }
    function Sd(t, l) {
        if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
            t.flags &= -16777217;
        else if (t.flags |= 16777216,
        !J0(l))
            if (Pd())
                t.flags |= 8192;
            else
                throw da = Vu,
                qc
    }
    function oi(t, l) {
        l !== null && (t.flags |= 4),
        t.flags & 16384 && (l = t.tag !== 22 ? Ko() : 536870912,
        t.lanes |= l,
        $a |= l)
    }
    function Vn(t, l) {
        if (!at)
            switch (t.tailMode) {
            case "visible":
                break;
            case "collapsed":
                for (var e = t.tail, a = null; e !== null; )
                    e.alternate !== null && (a = e),
                    e = e.sibling;
                a === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
                break;
            default:
                for (l = t.tail,
                e = null; l !== null; )
                    l.alternate !== null && (e = l),
                    l = l.sibling;
                e === null ? t.tail = null : e.sibling = null
            }
    }
    function At(t) {
        var l = t.alternate !== null && t.alternate.child === t.child
          , e = 0
          , a = 0;
        if (l)
            for (var n = t.child; n !== null; )
                e |= n.lanes | n.childLanes,
                a |= n.subtreeFlags & 1206910976,
                a |= n.flags & 1206910976,
                n.return = t,
                n = n.sibling;
        else
            for (n = t.child; n !== null; )
                e |= n.lanes | n.childLanes,
                a |= n.subtreeFlags,
                a |= n.flags,
                n.return = t,
                n = n.sibling;
        return t.subtreeFlags |= a,
        t.childLanes = e,
        l
    }
    function m2(t, l, e) {
        var a = l.pendingProps;
        switch (Mc(l),
        l.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return At(l),
            null;
        case 1:
            return At(l),
            null;
        case 3:
            return e = l.stateNode,
            a = null,
            t !== null && (a = t.memoizedState.cache),
            l.memoizedState.cache !== a && (l.flags |= 2048),
            ve(Lt),
            xa(),
            e.pendingContext && (e.context = e.pendingContext,
            e.pendingContext = null),
            (t === null || t.child === null) && (qa(l) ? Se(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024,
            Rc())),
            At(l),
            null;
        case 26:
            var n = l.type
              , u = l.memoizedState;
            return t === null ? (Se(l),
            u !== null ? (At(l),
            Sd(l, u)) : (At(l),
            xf(l, n, null, a, e))) : u ? u !== t.memoizedState ? (Se(l),
            At(l),
            Sd(l, u)) : (At(l),
            l.flags &= -16777217) : (t = t.memoizedProps,
            t !== a && Se(l),
            At(l),
            xf(l, n, t, a, e)),
            null;
        case 27:
            if (mu(l),
            e = Ee.current,
            n = l.type,
            t !== null && l.stateNode != null)
                t.memoizedProps !== a && Se(l);
            else {
                if (!a) {
                    if (l.stateNode === null)
                        throw Error(h(166));
                    return At(l),
                    l.subtreeFlags &= -33554433,
                    null
                }
                t = Kl.current,
                qa(l) ? $r(l) : (t = q0(n, a, e),
                l.stateNode = t,
                Se(l))
            }
            return At(l),
            l.subtreeFlags &= -33554433,
            null;
        case 5:
            if (mu(l),
            n = l.type,
            t !== null && l.stateNode != null)
                t.memoizedProps !== a && Se(l);
            else {
                if (!a) {
                    if (l.stateNode === null)
                        throw Error(h(166));
                    return At(l),
                    l.subtreeFlags &= -33554433,
                    null
                }
                if (u = Kl.current,
                qa(l))
                    $r(l);
                else {
                    var i = lu(Ee.current);
                    switch (u) {
                    case 1:
                        u = i.createElementNS("http://www.w3.org/2000/svg", n);
                        break;
                    case 2:
                        u = i.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                        break;
                    default:
                        switch (n) {
                        case "svg":
                            u = i.createElementNS("http://www.w3.org/2000/svg", n);
                            break;
                        case "math":
                            u = i.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                            break;
                        case "script":
                            u = i.createElement("div"),
                            u.innerHTML = "<script><\/script>",
                            u = u.removeChild(u.firstChild);
                            break;
                        case "select":
                            u = typeof a.is == "string" ? i.createElement("select", {
                                is: a.is
                            }) : i.createElement("select"),
                            a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                            break;
                        default:
                            u = typeof a.is == "string" ? i.createElement(n, {
                                is: a.is
                            }) : i.createElement(n)
                        }
                    }
                    u[Wt] = l,
                    u[rl] = a;
                    t: for (i = l.child; i !== null; ) {
                        if (i.tag === 5 || i.tag === 6)
                            u.appendChild(i.stateNode);
                        else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                            i.child.return = i,
                            i = i.child;
                            continue
                        }
                        if (i === l)
                            break t;
                        for (; i.sibling === null; ) {
                            if (i.return === null || i.return === l)
                                break t;
                            i = i.return
                        }
                        i.sibling.return = i.return,
                        i = i.sibling
                    }
                    l.stateNode = u;
                    t: switch (tl(u, n, a),
                    n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        a = !!a.autoFocus;
                        break t;
                    case "img":
                        a = !0;
                        break t;
                    default:
                        a = !1
                    }
                    a && Se(l)
                }
            }
            return At(l),
            l.subtreeFlags &= -33554433,
            xf(l, l.type, t === null ? null : t.memoizedProps, l.pendingProps, e),
            null;
        case 6:
            if (t && l.stateNode != null)
                t.memoizedProps !== a && Se(l);
            else {
                if (typeof a != "string" && l.stateNode === null)
                    throw Error(h(166));
                if (t = Ee.current,
                qa(l)) {
                    if (t = l.stateNode,
                    e = l.memoizedProps,
                    a = null,
                    n = Vt,
                    n !== null)
                        switch (n.tag) {
                        case 27:
                        case 5:
                            a = n.memoizedProps
                        }
                    t[Wt] = l,
                    t = !!(t.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || p0(t.nodeValue, e)),
                    t || je(l, !0)
                } else
                    t = lu(t).createTextNode(a),
                    t[Wt] = l,
                    l.stateNode = t
            }
            return At(l),
            null;
        case 31:
            if (e = l.memoizedState,
            t === null || t.memoizedState !== null) {
                if (a = qa(l),
                e !== null) {
                    if (t === null) {
                        if (!a)
                            throw Error(h(318));
                        if (t = l.memoizedState,
                        t = t !== null ? t.dehydrated : null,
                        !t)
                            throw Error(h(557));
                        t[Wt] = l
                    } else
                        ua(),
                        (l.flags & 128) === 0 && (l.memoizedState = null),
                        l.flags |= 4;
                    At(l),
                    t = !1
                } else
                    e = Rc(),
                    t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e),
                    t = !0;
                if (!t)
                    return l.flags & 256 ? (zl(l),
                    l) : (zl(l),
                    null);
                if ((l.flags & 128) !== 0)
                    throw Error(h(558))
            }
            return At(l),
            null;
        case 13:
            if (a = l.memoizedState,
            t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                if (n = qa(l),
                a !== null && a.dehydrated !== null) {
                    if (t === null) {
                        if (!n)
                            throw Error(h(318));
                        if (n = l.memoizedState,
                        n = n !== null ? n.dehydrated : null,
                        !n)
                            throw Error(h(317));
                        n[Wt] = l
                    } else
                        ua(),
                        (l.flags & 128) === 0 && (l.memoizedState = null),
                        l.flags |= 4;
                    At(l),
                    n = !1
                } else
                    n = Rc(),
                    t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n),
                    n = !0;
                if (!n)
                    return l.flags & 256 ? (zl(l),
                    l) : (zl(l),
                    null)
            }
            return zl(l),
            (l.flags & 128) !== 0 ? (l.lanes = e,
            l) : (e = a !== null,
            t = t !== null && t.memoizedState !== null,
            e && (a = l.child,
            n = null,
            a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool),
            u = null,
            a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool),
            u !== n && (a.flags |= 2048)),
            e !== t && e && (l.child.flags |= 8192),
            oi(l, l.updateQueue),
            At(l),
            null);
        case 4:
            return xa(),
            t === null && no(l.stateNode.containerInfo),
            l.flags |= 67108864,
            At(l),
            null;
        case 10:
            return ve(l.type),
            At(l),
            null;
        case 19:
            if (Kc(l),
            a = l.memoizedState,
            a === null)
                return At(l),
                null;
            if (n = (l.flags & 128) !== 0,
            u = a.rendering,
            u === null)
                if (n)
                    Vn(a, !1);
                else {
                    if (Ht !== 0 || t !== null && (t.flags & 128) !== 0)
                        for (t = l.child; t !== null; ) {
                            if (u = Ju(t),
                            u !== null) {
                                for (l.flags |= 128,
                                Vn(a, !1),
                                t = u.updateQueue,
                                l.updateQueue = t,
                                oi(l, t),
                                l.subtreeFlags = 0,
                                t = e,
                                e = l.child; e !== null; )
                                    Zr(e, t),
                                    e = e.sibling;
                                return qn(l, It.current & 1 | 2),
                                at && he(l, a.treeForkCount),
                                l.child
                            }
                            t = t.sibling
                        }
                    a.tail !== null && Sl() > Ti && (l.flags |= 128,
                    n = !0,
                    Vn(a, !1),
                    l.lanes = 4194304)
                }
            else {
                if (!n)
                    if (t = Ju(u),
                    t !== null) {
                        if (l.flags |= 128,
                        n = !0,
                        t = t.updateQueue,
                        l.updateQueue = t,
                        oi(l, t),
                        Vn(a, !0),
                        a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !at)
                            return At(l),
                            null
                    } else
                        2 * Sl() - a.renderingStartTime > Ti && e !== 536870912 && (l.flags |= 128,
                        n = !0,
                        Vn(a, !1),
                        l.lanes = 4194304);
                a.isBackwards ? (u.sibling = l.child,
                l.child = u) : (t = a.last,
                t !== null ? t.sibling = u : l.child = u,
                a.last = u)
            }
            if (a.tail !== null) {
                t = a.tail;
                t: {
                    for (e = t; e !== null; ) {
                        if (e.alternate !== null) {
                            e = !1;
                            break t
                        }
                        e = e.sibling
                    }
                    e = !0
                }
                return a.rendering = t,
                a.tail = t.sibling,
                a.renderingStartTime = Sl(),
                t.sibling = null,
                u = It.current,
                u = n ? u & 1 | 2 : u & 1,
                a.tailMode === "visible" || a.tailMode === "collapsed" || !e || at ? qn(l, u) : (e = u,
                Ot($t, l),
                Ot(It, e),
                el === null && (el = l)),
                at && he(l, a.treeForkCount),
                t
            }
            return At(l),
            null;
        case 22:
        case 23:
            return zl(l),
            Xc(),
            a = l.memoizedState !== null,
            t !== null ? t.memoizedState !== null !== a && (l.flags |= 8192) : a && (l.flags |= 8192),
            a ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (At(l),
            l.subtreeFlags & 6 && (l.flags |= 8192)) : At(l),
            e = l.updateQueue,
            e !== null && oi(l, e.retryQueue),
            e = null,
            t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
            a = null,
            l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool),
            a !== e && (l.flags |= 2048),
            t !== null && Jt(ra),
            null;
        case 24:
            return e = null,
            t !== null && (e = t.memoizedState.cache),
            l.memoizedState.cache !== e && (l.flags |= 2048),
            ve(Lt),
            At(l),
            null;
        case 25:
            return null;
        case 30:
            return l.flags |= 33554432,
            At(l),
            null
        }
        throw Error(h(156, l.tag))
    }
    function v2(t, l) {
        switch (Mc(l),
        l.tag) {
        case 1:
            return t = l.flags,
            t & 65536 ? (l.flags = t & -65537 | 128,
            l) : null;
        case 3:
            return ve(Lt),
            xa(),
            t = l.flags,
            (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128,
            l) : null;
        case 26:
        case 27:
        case 5:
            return mu(l),
            null;
        case 31:
            if (l.memoizedState !== null) {
                if (zl(l),
                l.alternate === null)
                    throw Error(h(340));
                ua()
            }
            return t = l.flags,
            t & 65536 ? (l.flags = t & -65537 | 128,
            l) : null;
        case 13:
            if (zl(l),
            t = l.memoizedState,
            t !== null && t.dehydrated !== null) {
                if (l.alternate === null)
                    throw Error(h(340));
                ua()
            }
            return t = l.flags,
            t & 65536 ? (l.flags = t & -65537 | 128,
            l) : null;
        case 19:
            return Kc(l),
            t = l.flags,
            t & 65536 ? (l.flags = t & -65537 | 128,
            t = l.memoizedState,
            t !== null && (t.rendering = null,
            t.tail = null),
            l.flags |= 4,
            l) : null;
        case 4:
            return xa(),
            null;
        case 10:
            return ve(l.type),
            null;
        case 22:
        case 23:
            return zl(l),
            Xc(),
            t !== null && Jt(ra),
            t = l.flags,
            t & 65536 ? (l.flags = t & -65537 | 128,
            l) : null;
        case 24:
            return ve(Lt),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function bd(t, l) {
        switch (Mc(l),
        l.tag) {
        case 3:
            ve(Lt),
            xa();
            break;
        case 26:
        case 27:
        case 5:
            mu(l);
            break;
        case 4:
            xa();
            break;
        case 31:
            l.memoizedState !== null && zl(l);
            break;
        case 13:
            zl(l);
            break;
        case 19:
            Kc(l);
            break;
        case 10:
            ve(l.type);
            break;
        case 22:
        case 23:
            zl(l),
            Xc(),
            t !== null && Jt(ra);
            break;
        case 24:
            ve(Lt)
        }
    }
    function Xn(t, l) {
        try {
            var e = l.updateQueue
              , a = e !== null ? e.lastEffect : null;
            if (a !== null) {
                var n = a.next;
                e = n;
                do {
                    if ((e.tag & t) === t) {
                        a = void 0;
                        var u = e.create
                          , i = e.inst;
                        a = u(),
                        i.destroy = a
                    }
                    e = e.next
                } while (e !== n)
            }
        } catch (c) {
            bt(l, l.return, c)
        }
    }
    function Le(t, l, e) {
        try {
            var a = l.updateQueue
              , n = a !== null ? a.lastEffect : null;
            if (n !== null) {
                var u = n.next;
                a = u;
                do {
                    if ((a.tag & t) === t) {
                        var i = a.inst
                          , c = i.destroy;
                        if (c !== void 0) {
                            i.destroy = void 0,
                            n = l;
                            var r = e
                              , y = c;
                            try {
                                y()
                            } catch (S) {
                                bt(n, r, S)
                            }
                        }
                    }
                    a = a.next
                } while (a !== u)
            }
        } catch (S) {
            bt(l, l.return, S)
        }
    }
    function Td(t) {
        var l = t.updateQueue;
        if (l !== null) {
            var e = t.stateNode;
            try {
                rs(l, e)
            } catch (a) {
                bt(t, t.return, a)
            }
        }
    }
    function Ed(t, l, e) {
        e.props = va(t.type, t.memoizedProps),
        e.state = t.memoizedState;
        try {
            e.componentWillUnmount()
        } catch (a) {
            bt(t, l, a)
        }
    }
    function $l(t, l) {
        try {
            var e = t.ref;
            if (e !== null) {
                switch (t.tag) {
                case 26:
                case 27:
                case 5:
                    var a = t.stateNode;
                    break;
                case 30:
                    var n = t.stateNode
                      , u = re(t.memoizedProps, n);
                    (n.ref === null || n.ref.name !== u) && (n.ref = j0(u)),
                    a = n.ref;
                    break;
                case 7:
                    if (t.stateNode === null) {
                        var i = new jl(t);
                        b(t.child, !1, um, i, void 0, void 0),
                        t.stateNode = i
                    }
                    a = t.stateNode;
                    break;
                default:
                    a = t.stateNode
                }
                typeof e == "function" ? t.refCleanup = e(a) : e.current = a
            }
        } catch (c) {
            bt(t, l, c)
        }
    }
    function Pt(t, l) {
        var e = t.ref
          , a = t.refCleanup;
        if (e !== null)
            if (typeof a == "function")
                try {
                    a()
                } catch (n) {
                    bt(t, l, n)
                } finally {
                    t.refCleanup = null,
                    t = t.alternate,
                    t != null && (t.refCleanup = null)
                }
            else if (typeof e == "function")
                try {
                    e(null)
                } catch (n) {
                    bt(t, l, n)
                }
            else
                e.current = null
    }
    function ri(t, l) {
        if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
            for (var e = 0; e < l.length; e++)
                H0(t.stateNode, l[e])
    }
    function xd(t) {
        for (var l = t.return; l !== null && (Nf(l) && H0(t.stateNode, l.stateNode),
        !zf(l)); )
            l = l.return
    }
    function Zn(t) {
        for (var l = t.return; l !== null && (Nf(l) && im(t.stateNode, l.stateNode),
        !zf(l)); )
            l = l.return
    }
    function zf(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 27
    }
    function Nf(t) {
        return t && t.tag === 7 && t.stateNode !== null
    }
    function Of(t) {
        var l = t.type
          , e = t.memoizedProps
          , a = t.stateNode;
        try {
            t: switch (l) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                e.autoFocus && a.focus();
                break t;
            case "img":
                e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet)
            }
        } catch (n) {
            bt(t, t.return, n)
        }
    }
    function _f(t, l, e) {
        try {
            var a = t.stateNode;
            G2(a, t.type, e, l),
            a[rl] = l
        } catch (n) {
            bt(t, t.return, n)
        }
    }
    function zd(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Xe(t.type) || t.tag === 4
    }
    function Af(t) {
        t: for (; ; ) {
            for (; t.sibling === null; ) {
                if (t.return === null || zd(t.return))
                    return null;
                t = t.return
            }
            for (t.sibling.return = t.return,
            t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
                if (t.tag === 27 && Xe(t.type) || t.flags & 2 || t.child === null || t.tag === 4)
                    continue t;
                t.child.return = t,
                t = t.child
            }
            if (!(t.flags & 2))
                return t.stateNode
        }
    }
    function jf(t, l, e, a) {
        var n = t.tag;
        if (n === 5 || n === 6)
            n = t.stateNode,
            l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(n, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            l.appendChild(n),
            e = e._reactRootContainer,
            e != null || l.onclick !== null || (l.onclick = Jl)),
            ri(t, a),
            ht = !0;
        else if (n !== 4 && (n === 27 && (ri(t, a),
        a = null,
        Xe(t.type) && (e = t.stateNode,
        l = null)),
        t = t.child,
        t !== null))
            for (jf(t, l, e, a),
            t = t.sibling; t !== null; )
                jf(t, l, e, a),
                t = t.sibling
    }
    function si(t, l, e, a) {
        var n = t.tag;
        if (n === 5 || n === 6)
            n = t.stateNode,
            l ? e.insertBefore(n, l) : e.appendChild(n),
            ri(t, a),
            ht = !0;
        else if (n !== 4 && (n === 27 && (ri(t, a),
        a = null,
        Xe(t.type) && (e = t.stateNode)),
        t = t.child,
        t !== null))
            for (si(t, l, e, a),
            t = t.sibling; t !== null; )
                si(t, l, e, a),
                t = t.sibling
    }
    function Nd(t) {
        var l = t.stateNode
          , e = t.memoizedProps;
        try {
            for (var a = t.type, n = l.attributes; n.length; )
                l.removeAttributeNode(n[0]);
            tl(l, a, e),
            l[Wt] = t,
            l[rl] = e
        } catch (u) {
            bt(t, t.return, u)
        }
    }
    var di = !1
      , Nl = null;
    function Od(t) {
        (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (di = !0)
    }
    var Il = null;
    function _d() {
        var t = Il;
        return Il = null,
        t
    }
    var dl = 0;
    function Ka(t, l, e, a, n) {
        return dl = 0,
        Ad(t.child, l, e, a, n)
    }
    function Ad(t, l, e, a, n) {
        for (var u = !1; t !== null; ) {
            if (t.tag === 5) {
                var i = t.stateNode;
                if (a !== null) {
                    var c = ho(i);
                    a.push(c),
                    c.view && (u = !0)
                } else
                    u || ho(i).view && (u = !0);
                di = !0,
                _0(i, dl === 0 ? l : l + "_" + dl, e),
                dl++
            } else
                (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Ad(t.child, l, e, a, n) && (u = !0));
            t = t.sibling
        }
        return u
    }
    function Pl(t, l) {
        for (; t !== null; )
            t.tag === 5 ? A0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || Pl(t.child, l)),
            t = t.sibling
    }
    function hi(t) {
        if ((t.subtreeFlags & 18874368) !== 0)
            for (t = t.child; t !== null; ) {
                if ((t.tag !== 22 || t.memoizedState === null) && (hi(t),
                t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
                    var l = t.memoizedProps;
                    if (l.name == null || l.name === "auto")
                        throw Error(h(544));
                    var e = l.name;
                    l = se(l.default, l.share),
                    l !== "none" && (Ka(t, e, l, null, !1) || Pl(t.child, !1))
                }
                t = t.sibling
            }
    }
    function Cf(t, l) {
        if (t.tag === 30) {
            var e = t.stateNode
              , a = t.memoizedProps
              , n = re(a, e)
              , u = se(a.default, e.paired ? a.share : a.enter);
            u !== "none" ? Ka(t, n, u, null, !1) ? (hi(t),
            e.paired || l || ln(t, a.onEnter)) : Pl(t.child, !1) : hi(t)
        } else if ((t.subtreeFlags & 33554432) !== 0)
            for (t = t.child; t !== null; )
                Cf(t, l),
                t = t.sibling;
        else
            hi(t)
    }
    function Mf(t) {
        if (Nl !== null && Nl.size !== 0) {
            var l = Nl;
            if ((t.subtreeFlags & 18874368) !== 0)
                for (t = t.child; t !== null; ) {
                    if (t.tag !== 22 || t.memoizedState === null) {
                        if (t.tag === 30 && (t.flags & 18874368) !== 0) {
                            var e = t.memoizedProps
                              , a = e.name;
                            if (a != null && a !== "auto") {
                                var n = l.get(a);
                                if (n !== void 0) {
                                    var u = se(e.default, e.share);
                                    if (u !== "none" && (Ka(t, a, u, null, !1) ? (u = t.stateNode,
                                    n.paired = u,
                                    u.paired = n,
                                    ln(t, e.onShare)) : Pl(t.child, !1)),
                                    l.delete(a),
                                    l.size === 0)
                                        break
                                }
                            }
                        }
                        Mf(t)
                    }
                    t = t.sibling
                }
        }
    }
    function Df(t) {
        if (t.tag === 30) {
            var l = t.memoizedProps
              , e = re(l, t.stateNode)
              , a = Nl !== null ? Nl.get(e) : void 0
              , n = se(l.default, a !== void 0 ? l.share : l.exit);
            n !== "none" && (Ka(t, e, n, null, !1) ? a !== void 0 ? (n = t.stateNode,
            a.paired = n,
            n.paired = a,
            Nl.delete(e),
            ln(t, l.onShare)) : ln(t, l.onExit) : Pl(t.child, !1)),
            Nl !== null && Mf(t)
        } else if ((t.subtreeFlags & 33554432) !== 0)
            for (t = t.child; t !== null; )
                Df(t),
                t = t.sibling;
        else
            Nl !== null && Mf(t)
    }
    function jd(t) {
        for (t = t.child; t !== null; ) {
            if (t.tag === 30) {
                var l = t.memoizedProps
                  , e = re(l, t.stateNode);
                l = se(l.default, l.update),
                t.flags &= -5,
                l !== "none" && Ka(t, e, l, t.memoizedState = [], !1)
            } else
                (t.subtreeFlags & 33554432) !== 0 && jd(t);
            t = t.sibling
        }
    }
    function Rf(t) {
        if ((t.subtreeFlags & 18874368) !== 0)
            for (t = t.child; t !== null; ) {
                if (t.tag !== 22 || t.memoizedState === null) {
                    if (t.tag === 30 && (t.flags & 18874368) !== 0) {
                        var l = t.stateNode;
                        l.paired !== null && (l.paired = null,
                        Pl(t.child, !1))
                    }
                    Rf(t)
                }
                t = t.sibling
            }
    }
    function mi(t) {
        if (t.tag === 30)
            t.stateNode.paired = null,
            Pl(t.child, !1),
            Rf(t);
        else if ((t.subtreeFlags & 33554432) !== 0)
            for (t = t.child; t !== null; )
                mi(t),
                t = t.sibling;
        else
            Rf(t)
    }
    function Cd(t) {
        for (t = t.child; t !== null; )
            t.tag === 30 ? Pl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Cd(t),
            t = t.sibling
    }
    function Uf(t, l, e, a, n, u, i) {
        for (var c = !1; l !== null; ) {
            if (l.tag === 5) {
                var r = l.stateNode;
                if (u !== null && dl < u.length) {
                    var y = u[dl]
                      , S = ho(r);
                    (y.view || S.view) && (c = !0);
                    var E;
                    if (E = (t.flags & 4) === 0)
                        if (S.clip)
                            E = !0;
                        else {
                            E = y.rect;
                            var m = S.rect;
                            E = E.y !== m.y || E.x !== m.x || E.height !== m.height || E.width !== m.width
                        }
                    E && (t.flags |= 4),
                    S.abs ? S = !y.abs : (y = y.rect,
                    S = S.rect,
                    S = y.height !== S.height || y.width !== S.width),
                    S && (t.flags |= 32)
                } else
                    t.flags |= 32;
                (t.flags & 4) !== 0 && _0(r, dl === 0 ? e : e + "_" + dl, n),
                c && (t.flags & 4) !== 0 || (Il === null && (Il = []),
                Il.push(r, dl === 0 ? a : a + "_" + dl, l.memoizedProps)),
                dl++
            } else
                (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && i ? t.flags |= l.flags & 32 : Uf(t, l.child, e, a, n, u, i) && (c = !0));
            l = l.sibling
        }
        return c
    }
    function Md(t, l) {
        for (t = t.child; t !== null; ) {
            if (t.tag === 30) {
                var e = t.memoizedProps, a = t.stateNode, n = re(e, a), u = se(e.default, e.update), i;
                i = t.memoizedState,
                t.memoizedState = null,
                a = t;
                var c = t.child;
                dl = 0,
                n = Uf(a, c, n, n, u, i, !1),
                (t.flags & 4) !== 0 && n && ln(t, e.onUpdate)
            } else
                (t.subtreeFlags & 33554432) !== 0 && Md(t);
            t = t.sibling
        }
    }
    var Xt = !1
      , gt = !1
      , te = !1
      , Hf = !1
      , Dd = typeof WeakSet == "function" ? WeakSet : Set
      , Zt = null
      , le = !1
      , Kn = !1
      , vi = !1
      , wf = !1;
    function y2(t, l, e) {
        if (t = t.containerInfo,
        co = dn,
        t = wr(t),
        Tc(t)) {
            if ("selectionStart" in t)
                var a = {
                    start: t.selectionStart,
                    end: t.selectionEnd
                };
            else
                t: {
                    a = (a = t.ownerDocument) && a.defaultView || window;
                    var n = a.getSelection && a.getSelection();
                    if (n && n.rangeCount !== 0) {
                        a = n.anchorNode;
                        var u = n.anchorOffset
                          , i = n.focusNode;
                        n = n.focusOffset;
                        try {
                            a.nodeType,
                            i.nodeType
                        } catch {
                            a = null;
                            break t
                        }
                        var c = 0
                          , r = -1
                          , y = -1
                          , S = 0
                          , E = 0
                          , m = t
                          , p = null;
                        l: for (; ; ) {
                            for (var _; m !== a || u !== 0 && m.nodeType !== 3 || (r = c + u),
                            m !== i || n !== 0 && m.nodeType !== 3 || (y = c + n),
                            m.nodeType === 3 && (c += m.nodeValue.length),
                            (_ = m.firstChild) !== null; )
                                p = m,
                                m = _;
                            for (; ; ) {
                                if (m === t)
                                    break l;
                                if (p === a && ++S === u && (r = c),
                                p === i && ++E === n && (y = c),
                                (_ = m.nextSibling) !== null)
                                    break;
                                m = p,
                                p = m.parentNode
                            }
                            m = _
                        }
                        a = r === -1 || y === -1 ? null : {
                            start: r,
                            end: y
                        }
                    } else
                        a = null
                }
            a = a || {
                start: 0,
                end: 0
            }
        } else
            a = null;
        for (fo = {
            focusedElem: t,
            selectionRange: a
        },
        dn = !1,
        e = (e & 335544064) === e,
        Zt = l,
        l = e ? 9270 : 1024; Zt !== null; ) {
            if (t = Zt,
            e && (a = t.deletions,
            a !== null))
                for (u = 0; u < a.length; u++)
                    e && Df(a[u]);
            if (t.alternate === null && (t.flags & 2) !== 0)
                e && Od(t),
                yi(e);
            else {
                if (t.tag === 22) {
                    if (a = t.alternate,
                    t.memoizedState !== null) {
                        a !== null && a.memoizedState === null && e && Df(a),
                        yi(e);
                        continue
                    } else if (a !== null && a.memoizedState !== null) {
                        e && Od(t),
                        yi(e);
                        continue
                    }
                }
                a = t.child,
                (t.subtreeFlags & l) !== 0 && a !== null ? (a.return = t,
                Zt = a) : (e && jd(t),
                yi(e))
            }
        }
        Nl = null
    }
    function yi(t) {
        for (; Zt !== null; ) {
            var l = Zt
              , e = t
              , a = l.alternate
              , n = l.flags;
            switch (l.tag) {
            case 0:
            case 11:
            case 15:
                break;
            case 1:
                if ((n & 1024) !== 0 && a !== null) {
                    e = void 0,
                    n = a.memoizedProps,
                    a = a.memoizedState;
                    var u = l.stateNode;
                    try {
                        var i = va(l.type, n);
                        e = u.getSnapshotBeforeUpdate(i, a),
                        u.__reactInternalSnapshotBeforeUpdate = e
                    } catch (c) {
                        bt(l, l.return, c)
                    }
                }
                break;
            case 3:
                if ((n & 1024) !== 0) {
                    if (a = l.stateNode.containerInfo,
                    e = a.nodeType,
                    e === 9)
                        yo(a);
                    else if (e === 1)
                        switch (a.nodeName) {
                        case "HEAD":
                        case "HTML":
                        case "BODY":
                            yo(a);
                            break;
                        default:
                            a.textContent = ""
                        }
                }
                break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
                break;
            case 30:
                e && a !== null && (e = re(a.memoizedProps, a.stateNode),
                n = l.memoizedProps,
                n = se(n.default, n.update),
                n !== "none" && Ka(a, e, n, a.memoizedState = [], !0));
                break;
            default:
                if ((n & 1024) !== 0)
                    throw Error(h(163))
            }
            if (a = l.sibling,
            a !== null) {
                a.return = l.return,
                Zt = a;
                break
            }
            Zt = l.return
        }
    }
    function Rd(t, l, e) {
        var a = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            ee(t, e),
            a & 4 && Xn(5, e);
            break;
        case 1:
            if (ee(t, e),
            a & 4)
                if (t = e.stateNode,
                l === null)
                    try {
                        t.componentDidMount()
                    } catch (i) {
                        bt(e, e.return, i)
                    }
                else {
                    var n = va(e.type, l.memoizedProps);
                    l = l.memoizedState;
                    try {
                        t.componentDidUpdate(n, l, t.__reactInternalSnapshotBeforeUpdate)
                    } catch (i) {
                        bt(e, e.return, i)
                    }
                }
            a & 64 && Td(e),
            a & 512 && $l(e, e.return);
            break;
        case 3:
            if (ee(t, e),
            a & 64 && (t = e.updateQueue,
            t !== null)) {
                if (l = null,
                e.child !== null)
                    switch (e.child.tag) {
                    case 27:
                    case 5:
                        l = e.child.stateNode;
                        break;
                    case 1:
                        l = e.child.stateNode
                    }
                try {
                    rs(t, l)
                } catch (i) {
                    bt(e, e.return, i)
                }
            }
            break;
        case 27:
            l === null && a & 4 && Nd(e);
        case 26:
        case 5:
            ee(t, e),
            l === null && a & 4 && Of(e),
            a & 512 && $l(e, e.return);
            break;
        case 12:
            ee(t, e);
            break;
        case 31:
            ee(t, e),
            a & 4 && Bd(t, e);
            break;
        case 13:
            ee(t, e),
            a & 4 && Ld(t, e),
            a & 64 && (t = e.memoizedState,
            t !== null && (t = t.dehydrated,
            t !== null && (e = A2.bind(null, e),
            om(t, e))));
            break;
        case 22:
            if (a = e.memoizedState !== null || Xt,
            !a) {
                var u = l !== null && l.memoizedState !== null || gt;
                l = Xt,
                n = gt,
                Xt = a,
                (gt = u) && !n ? (a = 2,
                (e.subtreeFlags & 8772) !== 0 && (a |= 1),
                kl(t, e, a)) : ee(t, e),
                Xt = l,
                gt = n
            }
            break;
        case 30:
            ee(t, e),
            a & 512 && $l(e, e.return);
            break;
        case 7:
            a & 512 && $l(e, e.return);
        default:
            ee(t, e)
        }
    }
    function Bf(t, l) {
        for (t = t.child; t !== null; )
            Ud(t, l),
            t = t.sibling
    }
    function Ud(t, l) {
        switch (t.tag) {
        case 5:
        case 26:
            try {
                var e = t.stateNode;
                if (l) {
                    var a = e.style;
                    typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none"
                } else {
                    var n = t.stateNode
                      , u = t.memoizedProps.style
                      , i = u != null && u.hasOwnProperty("display") ? u.display : null;
                    n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim()
                }
            } catch (r) {
                bt(t, t.return, r)
            }
            Lf(t, l);
            break;
        case 6:
            try {
                t.stateNode.nodeValue = l ? "" : t.memoizedProps,
                ht = !0
            } catch (r) {
                bt(t, t.return, r)
            }
            break;
        case 18:
            try {
                var c = t.stateNode;
                l ? O0(c, !0) : O0(t.stateNode, !1)
            } catch (r) {
                bt(t, t.return, r)
            }
            break;
        case 22:
        case 23:
            t.memoizedState === null && Bf(t, l);
            break;
        default:
            Bf(t, l)
        }
    }
    function Lf(t, l) {
        if (t.subtreeFlags & 67108864)
            for (t = t.child; t !== null; ) {
                t: {
                    var e = t
                      , a = l;
                    switch (e.tag) {
                    case 4:
                        Ud(e, a);
                        break t;
                    case 22:
                        e.memoizedState === null && Lf(e, a);
                        break t;
                    default:
                        Lf(e, a)
                    }
                }
                t = t.sibling
            }
    }
    function Hd(t) {
        var l = t.alternate;
        l !== null && (t.alternate = null,
        Hd(l)),
        t.child = null,
        t.deletions = null,
        t.sibling = null,
        t.tag === 5 && (l = t.stateNode,
        l !== null && Tu(l)),
        t.stateNode = null,
        t.return = null,
        t.dependencies = null,
        t.memoizedProps = null,
        t.memoizedState = null,
        t.pendingProps = null,
        t.stateNode = null,
        t.updateQueue = null
    }
    var Dt = null
      , hl = !1;
    function Gl(t, l, e) {
        for (e = e.child; e !== null; )
            wd(t, l, e),
            e = e.sibling
    }
    function wd(t, l, e) {
        if (bl && typeof bl.onCommitFiberUnmount == "function")
            try {
                bl.onCommitFiberUnmount(yn, e)
            } catch {}
        switch (e.tag) {
        case 26:
            gt || Pt(e, l),
            Gl(t, l, e),
            e.memoizedState ? e.memoizedState.count-- : e.stateNode && !gt && (e = e.stateNode,
            e.parentNode.removeChild(e));
            break;
        case 27:
            gt || Pt(e, l),
            Zn(e);
            var a = Dt
              , n = hl;
            Xe(e.type) && (Dt = e.stateNode,
            hl = !1),
            Gl(t, l, e),
            Y0(e.stateNode, e.type, e.memoizedProps),
            Dt = a,
            hl = n;
            break;
        case 5:
            gt || Pt(e, l),
            Zn(e);
        case 6:
            if (e.tag === 6 && Zn(e),
            a = Dt,
            n = hl,
            Dt = null,
            Gl(t, l, e),
            Dt = a,
            hl = n,
            Dt !== null)
                if (hl)
                    try {
                        (Dt.nodeType === 9 ? Dt.body : Dt.nodeName === "HTML" ? Dt.ownerDocument.body : Dt).removeChild(e.stateNode),
                        ht = !0
                    } catch (u) {
                        bt(e, l, u)
                    }
                else
                    try {
                        Dt.removeChild(e.stateNode),
                        ht = !0
                    } catch (u) {
                        bt(e, l, u)
                    }
            break;
        case 18:
            Dt !== null && (hl ? (t = Dt,
            N0(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, e.stateNode),
            hn(t)) : N0(Dt, e.stateNode));
            break;
        case 4:
            a = Dt,
            n = hl,
            Dt = e.stateNode.containerInfo,
            hl = !0,
            Gl(t, l, e),
            Dt = a,
            hl = n;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            Le(2, e, l),
            gt || Le(4, e, l),
            Gl(t, l, e);
            break;
        case 1:
            gt || (Pt(e, l),
            a = e.stateNode,
            typeof a.componentWillUnmount == "function" && Ed(e, l, a)),
            Gl(t, l, e);
            break;
        case 21:
            Gl(t, l, e);
            break;
        case 22:
            gt = (a = gt) || e.memoizedState !== null,
            Gl(t, l, e),
            gt = a;
            break;
        case 30:
            Pt(e, l),
            Gl(t, l, e);
            break;
        case 7:
            gt || Pt(e, l),
            Gl(t, l, e);
            break;
        default:
            Gl(t, l, e)
        }
    }
    function Bd(t, l) {
        if (l.memoizedState === null && (t = l.alternate,
        t !== null && (t = t.memoizedState,
        t !== null))) {
            t = t.dehydrated;
            try {
                hn(t)
            } catch (e) {
                bt(l, l.return, e)
            }
        }
    }
    function Ld(t, l) {
        if (l.memoizedState === null && (t = l.alternate,
        t !== null && (t = t.memoizedState,
        t !== null && (t = t.dehydrated,
        t !== null))))
            try {
                hn(t)
            } catch (e) {
                bt(l, l.return, e)
            }
    }
    function g2(t) {
        switch (t.tag) {
        case 31:
        case 13:
        case 19:
            var l = t.stateNode;
            return l === null && (l = t.stateNode = new Dd),
            l;
        case 22:
            return t = t.stateNode,
            l = t._retryCache,
            l === null && (l = t._retryCache = new Dd),
            l;
        default:
            throw Error(h(435, t.tag))
        }
    }
    function gi(t, l) {
        var e = g2(t);
        l.forEach(function(a) {
            if (!e.has(a)) {
                e.add(a);
                var n = j2.bind(null, t, a);
                a.then(n, n)
            }
        })
    }
    function il(t, l, e) {
        var a = l.deletions;
        if (a !== null)
            for (var n = 0; n < a.length; n++) {
                var u = a[n]
                  , i = t
                  , c = l
                  , r = c;
                t: for (; r !== null; ) {
                    switch (r.tag) {
                    case 27:
                        if (Xe(r.type)) {
                            Dt = r.stateNode,
                            hl = !1;
                            break t
                        }
                        break;
                    case 5:
                        Dt = r.stateNode,
                        hl = !1;
                        break t;
                    case 3:
                    case 4:
                        Dt = r.stateNode.containerInfo,
                        hl = !0;
                        break t
                    }
                    r = r.return
                }
                if (Dt === null)
                    throw Error(h(160));
                wd(i, c, u),
                Dt = null,
                hl = !1,
                i = u.alternate,
                i !== null && (i.return = null),
                u.return = null
            }
        if (l.subtreeFlags & 13886)
            for (l = l.child; l !== null; )
                qd(l, t, e),
                l = l.sibling
    }
    var Ql = null;
    function qd(t, l, e) {
        var a = t.alternate
          , n = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (n & 4 && (a = t.updateQueue,
            a = a !== null ? a.events : null,
            a !== null))
                for (var u = 0; u < a.length; u++) {
                    var i = a[u];
                    i.ref.impl = i.nextImpl
                }
            il(l, t, e),
            cl(t),
            n & 4 && (Le(3, t, t.return),
            Xn(3, t),
            Le(5, t, t.return));
            break;
        case 1:
            il(l, t, e),
            cl(t),
            n & 512 && (gt || a === null || Pt(a, a.return)),
            n & 64 && Xt && (t = t.updateQueue,
            t !== null && (l = t.callbacks,
            l !== null && (e = t.shared.hiddenCallbacks,
            t.shared.hiddenCallbacks = e === null ? l : e.concat(l))));
            break;
        case 26:
            if (u = Ql,
            il(l, t, e),
            cl(t),
            n & 512 && (gt || a === null || Pt(a, a.return)),
            n & 4)
                if (n = a !== null ? a.memoizedState : null,
                e = t.memoizedState,
                a === null)
                    if (e === null)
                        if (t.stateNode === null)
                            if (Xt)
                                t.stateNode = E0(t.type, t.memoizedProps, l.containerInfo, t);
                            else {
                                t: {
                                    l = t.type,
                                    e = t.memoizedProps,
                                    n = u.ownerDocument || u;
                                    l: switch (l) {
                                    case "title":
                                        a = n.getElementsByTagName("title")[0],
                                        (!a || a[Sn] || a[Wt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(l),
                                        n.head.insertBefore(a, n.querySelector("head > title"))),
                                        tl(a, l, e),
                                        a[Wt] = t,
                                        kt(a),
                                        l = a;
                                        break t;
                                    case "link":
                                        if (u = Z0("link", "href", n).get(l + (e.href || ""))) {
                                            for (i = 0; i < u.length; i++)
                                                if (a = u[i],
                                                a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                                                    u.splice(i, 1);
                                                    break l
                                                }
                                        }
                                        a = n.createElement(l),
                                        tl(a, l, e),
                                        n.head.appendChild(a);
                                        break;
                                    case "meta":
                                        if (u = Z0("meta", "content", n).get(l + (e.content || ""))) {
                                            for (i = 0; i < u.length; i++)
                                                if (a = u[i],
                                                a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                                                    u.splice(i, 1);
                                                    break l
                                                }
                                        }
                                        a = n.createElement(l),
                                        tl(a, l, e),
                                        n.head.appendChild(a);
                                        break;
                                    default:
                                        throw Error(h(468, l))
                                    }
                                    a[Wt] = t,
                                    kt(a),
                                    l = a
                                }
                                t.stateNode = l
                            }
                        else
                            Xt || xo(u, t.type, t.stateNode);
                    else
                        t.stateNode = X0(u, e, t.memoizedProps);
                else
                    n !== e ? (n === null ? (l = a.stateNode,
                    l === null || gt || l.parentNode.removeChild(l)) : n.count--,
                    e === null ? Xt || xo(u, t.type, t.stateNode) : X0(u, e, t.memoizedProps)) : e === null && t.stateNode !== null && _f(t, t.memoizedProps, a.memoizedProps);
            break;
        case 27:
            il(l, t, e),
            cl(t),
            n & 512 && (gt || a === null || Pt(a, a.return)),
            a !== null && n & 4 && _f(t, t.memoizedProps, a.memoizedProps);
            break;
        case 5:
            if (u = te,
            te = !1,
            il(l, t, e),
            te = u,
            cl(t),
            n & 512 && (gt || a === null || Pt(a, a.return)),
            t.flags & 32) {
                l = t.stateNode;
                try {
                    ja(l, ""),
                    ht = !0
                } catch (S) {
                    bt(t, t.return, S)
                }
            }
            n & 4 && t.stateNode != null && (l = t.memoizedProps,
            _f(t, l, a !== null ? a.memoizedProps : l)),
            n & 1024 && (Hf = !0);
            break;
        case 6:
            if (il(l, t, e),
            cl(t),
            n & 4) {
                if (t.stateNode === null)
                    throw Error(h(162));
                l = t.memoizedProps,
                e = t.stateNode;
                try {
                    e.nodeValue = l,
                    ht = !0
                } catch (S) {
                    bt(t, t.return, S)
                }
            }
            break;
        case 3:
            if (ht = !1,
            Di = null,
            u = Ql,
            Ql = eu(l.containerInfo),
            il(l, t, e),
            Ql = u,
            cl(t),
            n & 4 && a !== null && a.memoizedState.isDehydrated)
                try {
                    hn(l.containerInfo)
                } catch (S) {
                    bt(t, t.return, S)
                }
            Hf && (Hf = !1,
            Yd(t)),
            ht = !1;
            break;
        case 4:
            n = te,
            te = Xt,
            a = ir(),
            u = Ql,
            Ql = eu(t.stateNode.containerInfo),
            il(l, t, e),
            cl(t),
            Ql = u,
            ht && Kn && (vi = !0),
            ht = a,
            te = n;
            break;
        case 12:
            il(l, t, e),
            cl(t);
            break;
        case 31:
            il(l, t, e),
            cl(t),
            n & 4 && (l = t.updateQueue,
            l !== null && (t.updateQueue = null,
            gi(t, l)));
            break;
        case 13:
            il(l, t, e),
            cl(t),
            t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (bi = Sl()),
            n & 4 && (l = t.updateQueue,
            l !== null && (t.updateQueue = null,
            gi(t, l)));
            break;
        case 22:
            u = t.memoizedState !== null,
            i = a !== null && a.memoizedState !== null;
            var c = Xt
              , r = gt
              , y = te;
            Xt = c || u,
            te = y || u,
            gt = r || i,
            il(l, t, e),
            gt = r,
            te = y,
            Xt = c,
            cl(t),
            n & 8192 && (l = t.stateNode,
            l._visibility = u ? l._visibility & -2 : l._visibility | 1,
            !u || a === null || i || Xt || gt || (l = i || gt,
            e = Xt,
            a = gt,
            Xt = u || Xt,
            gt = l,
            qe(t, 2),
            Xt = e,
            gt = a),
            !u && te || Bf(t, u)),
            n & 4 && (l = t.updateQueue,
            l !== null && (e = l.retryQueue,
            e !== null && (l.retryQueue = null,
            gi(t, e))));
            break;
        case 19:
            il(l, t, e),
            cl(t),
            n & 4 && (l = t.updateQueue,
            l !== null && (t.updateQueue = null,
            gi(t, l)));
            break;
        case 30:
            n & 512 && (gt || a === null || Pt(a, a.return)),
            n = ir(),
            u = Kn,
            i = (e & 335544064) === e,
            c = t.memoizedProps,
            Kn = i && se(c.default, c.update) !== "none",
            il(l, t, e),
            cl(t),
            i && a !== null && ht && (t.flags |= 4),
            Kn = u,
            ht = n;
            break;
        case 21:
            break;
        case 7:
            n & 512 && (gt || a === null || Pt(a, a.return)),
            a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
        default:
            il(l, t, e),
            cl(t)
        }
    }
    function cl(t) {
        var l = t.flags;
        if (l & 2) {
            try {
                for (var e, a = t.return; a !== null; ) {
                    if (zd(a)) {
                        e = a;
                        break
                    }
                    a = a.return
                }
                a = null;
                for (var n = t.return; n !== null; ) {
                    if (Nf(n)) {
                        var u = n.stateNode;
                        a === null ? a = [u] : a.push(u)
                    }
                    if (zf(n))
                        break;
                    n = n.return
                }
                var i = a;
                if (e == null)
                    throw Error(h(160));
                switch (e.tag) {
                case 27:
                    var c = e.stateNode
                      , r = Af(t);
                    si(t, r, c, i);
                    break;
                case 5:
                    var y = e.stateNode;
                    e.flags & 32 && (ja(y, ""),
                    e.flags &= -33);
                    var S = Af(t);
                    si(t, S, y, i);
                    break;
                case 3:
                case 4:
                    var E = e.stateNode.containerInfo
                      , m = Af(t);
                    jf(t, m, E, i);
                    break;
                default:
                    throw Error(h(161))
                }
            } catch (p) {
                bt(t, t.return, p)
            }
            t.flags &= -3
        }
        l & 4096 && (t.flags &= -4097)
    }
    function Yd(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null; ) {
                var l = t;
                Yd(l),
                l.tag === 5 && l.flags & 1024 && (l = l.stateNode,
                dn = !0,
                l.reset(),
                dn = !1),
                t = t.sibling
            }
    }
    function Ja(t, l) {
        if (l.subtreeFlags & 9270)
            for (l = l.child; l !== null; )
                Gd(l, t),
                l = l.sibling;
        else
            Md(l)
    }
    function Gd(t, l) {
        var e = t.alternate;
        if (e === null)
            Cf(t, !1);
        else
            switch (t.tag) {
            case 3:
                if (wf = le = !1,
                _d(),
                Ja(l, t),
                !le && !vi) {
                    if (t = Il,
                    t !== null)
                        for (var a = 0; a < t.length; a += 3) {
                            e = t[a];
                            var n = t[a + 1];
                            A0(e, t[a + 2]),
                            e = e.ownerDocument.documentElement,
                            e !== null && e.animate({
                                opacity: [0, 0],
                                pointerEvents: ["none", "none"]
                            }, {
                                duration: 0,
                                fill: "forwards",
                                pseudoElement: "::view-transition-group(" + n + ")"
                            })
                        }
                    t = l.containerInfo,
                    t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement,
                    t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none",
                    t.animate({
                        opacity: [0, 0],
                        pointerEvents: ["none", "none"]
                    }, {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(root)"
                    }),
                    t.animate({
                        width: [0, 0],
                        height: [0, 0]
                    }, {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition"
                    })),
                    wf = !0
                }
                Il = null;
                break;
            case 5:
                Ja(l, t);
                break;
            case 4:
                a = le,
                le = !1,
                Ja(l, t),
                le && (vi = !0),
                le = a;
                break;
            case 22:
                t.memoizedState === null && (e.memoizedState !== null ? Cf(t, !1) : Ja(l, t));
                break;
            case 30:
                a = le,
                n = _d(),
                le = !1,
                Ja(l, t),
                le && (t.flags |= 4);
                var u = t.memoizedProps
                  , i = t.stateNode;
                l = re(u, i),
                i = re(e.memoizedProps, i);
                var c = se(u.default, u.update);
                c === "none" ? l = !1 : (u = e.memoizedState,
                e.memoizedState = null,
                e = t.child,
                dl = 0,
                l = Uf(t, e, l, i, c, u, !0),
                dl !== (u === null ? 0 : u.length) && (t.flags |= 32)),
                (t.flags & 4) !== 0 && l ? (ln(t, t.memoizedProps.onUpdate),
                Il = n) : n !== null && (n.push.apply(n, Il),
                Il = n),
                le = (t.flags & 32) !== 0 ? !0 : a;
                break;
            default:
                Ja(l, t)
            }
    }
    function ee(t, l) {
        if (l.subtreeFlags & 8772)
            for (l = l.child; l !== null; )
                Rd(t, l.alternate, l),
                l = l.sibling
    }
    function qe(t, l) {
        for (t = t.child; t !== null; ) {
            var e = t
              , a = l;
            switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                Le(4, e, e.return),
                qe(e, a);
                break;
            case 1:
                Pt(e, e.return);
                var n = e.stateNode;
                typeof n.componentWillUnmount == "function" && Ed(e, e.return, n),
                qe(e, a);
                break;
            case 27:
                (a & 2) !== 0 && Y0(e.stateNode, e.type, e.memoizedProps);
            case 5:
                Pt(e, e.return),
                e.tag !== 5 && e.tag !== 27 || Zn(e),
                qe(e, a);
                break;
            case 6:
                Zn(e);
                break;
            case 26:
                Pt(e, e.return),
                n = e.stateNode,
                e.memoizedState !== null || n === null || gt || n.parentNode.removeChild(n),
                qe(e, a);
                break;
            case 22:
                e.memoizedState === null && qe(e, a);
                break;
            case 30:
                Pt(e, e.return),
                qe(e, a);
                break;
            case 7:
                Pt(e, e.return);
            default:
                qe(e, a)
            }
            t = t.sibling
        }
    }
    function kl(t, l, e) {
        for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2,
        l = l.child; l !== null; ) {
            var a = l.alternate
              , n = t
              , u = l
              , i = u.flags
              , c = (e & 1) !== 0;
            switch (u.tag) {
            case 0:
            case 11:
            case 15:
                kl(n, u, e),
                Xn(4, u);
                break;
            case 1:
                if (kl(n, u, e),
                a = u,
                n = a.stateNode,
                typeof n.componentDidMount == "function")
                    try {
                        n.componentDidMount()
                    } catch (S) {
                        bt(a, a.return, S)
                    }
                if (a = u,
                n = a.updateQueue,
                n !== null) {
                    var r = a.stateNode;
                    try {
                        var y = n.shared.hiddenCallbacks;
                        if (y !== null)
                            for (n.shared.hiddenCallbacks = null,
                            n = 0; n < y.length; n++)
                                os(y[n], r)
                    } catch (S) {
                        bt(a, a.return, S)
                    }
                }
                c && i & 64 && Td(u),
                $l(u, u.return);
                break;
            case 27:
                (e & 2) !== 0 && Nd(u);
            case 5:
                u.tag !== 5 && u.tag !== 27 || xd(u),
                kl(n, u, e),
                c && a === null && i & 4 && Of(u),
                $l(u, u.return);
                break;
            case 6:
                xd(u);
                break;
            case 26:
                r = u.stateNode,
                u.memoizedState !== null || r === null || Xt || xo(eu(r.ownerDocument), u.type, r),
                kl(n, u, e),
                c && a === null && i & 4 && Of(u),
                $l(u, u.return);
                break;
            case 12:
                kl(n, u, e);
                break;
            case 31:
                kl(n, u, e),
                c && i & 4 && Bd(n, u);
                break;
            case 13:
                kl(n, u, e),
                c && i & 4 && Ld(n, u);
                break;
            case 22:
                u.memoizedState === null && kl(n, u, e),
                $l(u, u.return);
                break;
            case 30:
                kl(n, u, e),
                $l(u, u.return);
                break;
            case 7:
                $l(u, u.return);
            default:
                kl(n, u, e)
            }
            l = l.sibling
        }
    }
    function qf(t, l) {
        var e = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
        t = null,
        l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool),
        t !== e && (t != null && t.refCount++,
        e != null && Dn(e))
    }
    function Yf(t, l) {
        t = null,
        l.alternate !== null && (t = l.alternate.memoizedState.cache),
        l = l.memoizedState.cache,
        l !== t && (l.refCount++,
        t != null && Dn(t))
    }
    function wl(t, l, e, a) {
        var n = (e & 335544064) === e;
        if (l.subtreeFlags & (n ? 10262 : 10256))
            for (l = l.child; l !== null; )
                Qd(t, l, e, a),
                l = l.sibling;
        else
            n && Cd(l)
    }
    function Qd(t, l, e, a) {
        var n = (e & 335544064) === e;
        n && l.alternate === null && l.return !== null && l.return.alternate !== null && mi(l);
        var u = l.flags;
        switch (l.tag) {
        case 0:
        case 11:
        case 15:
            wl(t, l, e, a),
            u & 2048 && Xn(9, l);
            break;
        case 1:
            wl(t, l, e, a);
            break;
        case 3:
            wl(t, l, e, a),
            n && wf && (t = t.containerInfo,
            t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
            t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""),
            t = t.ownerDocument.documentElement,
            t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")),
            u & 2048 && (u = null,
            l.alternate !== null && (u = l.alternate.memoizedState.cache),
            l = l.memoizedState.cache,
            l !== u && (l.refCount++,
            u != null && Dn(u)));
            break;
        case 12:
            if (u & 2048) {
                wl(t, l, e, a),
                u = l.stateNode;
                try {
                    var i = l.memoizedProps
                      , c = i.id
                      , r = i.onPostCommit;
                    typeof r == "function" && r(c, l.alternate === null ? "mount" : "update", u.passiveEffectDuration, -0)
                } catch (y) {
                    bt(l, l.return, y)
                }
            } else
                wl(t, l, e, a);
            break;
        case 31:
            wl(t, l, e, a);
            break;
        case 13:
            wl(t, l, e, a);
            break;
        case 23:
            break;
        case 22:
            i = l.stateNode,
            c = l.alternate,
            l.memoizedState !== null ? (n && c !== null && c.memoizedState === null && mi(c),
            i._visibility & 2 ? wl(t, l, e, a) : Jn(t, l)) : (n && c !== null && c.memoizedState !== null && mi(l),
            i._visibility & 2 ? wl(t, l, e, a) : (i._visibility |= 2,
            Wa(t, l, e, a, (l.subtreeFlags & 10256) !== 0 || !1))),
            u & 2048 && qf(c, l);
            break;
        case 24:
            wl(t, l, e, a),
            u & 2048 && Yf(l.alternate, l);
            break;
        case 30:
            n && (u = l.alternate,
            u !== null && (Pl(u.child, !0),
            Pl(l.child, !0))),
            wl(t, l, e, a);
            break;
        default:
            wl(t, l, e, a)
        }
    }
    function Wa(t, l, e, a, n) {
        for (n = n && ((l.subtreeFlags & 10256) !== 0 || !1),
        l = l.child; l !== null; ) {
            var u = t
              , i = l
              , c = e
              , r = a
              , y = i.flags;
            switch (i.tag) {
            case 0:
            case 11:
            case 15:
                Wa(u, i, c, r, n),
                Xn(8, i);
                break;
            case 23:
                break;
            case 22:
                var S = i.stateNode;
                i.memoizedState !== null ? S._visibility & 2 ? Wa(u, i, c, r, n) : Jn(u, i) : (S._visibility |= 2,
                Wa(u, i, c, r, n)),
                n && y & 2048 && qf(i.alternate, i);
                break;
            case 24:
                Wa(u, i, c, r, n),
                n && y & 2048 && Yf(i.alternate, i);
                break;
            default:
                Wa(u, i, c, r, n)
            }
            l = l.sibling
        }
    }
    function Jn(t, l) {
        if (l.subtreeFlags & 10256)
            for (l = l.child; l !== null; ) {
                var e = t
                  , a = l
                  , n = a.flags;
                switch (a.tag) {
                case 22:
                    Jn(e, a),
                    n & 2048 && qf(a.alternate, a);
                    break;
                case 24:
                    Jn(e, a),
                    n & 2048 && Yf(a.alternate, a);
                    break;
                default:
                    Jn(e, a)
                }
                l = l.sibling
            }
    }
    var ya = 8192;
    function ga(t, l, e) {
        if (t.subtreeFlags & ya)
            for (t = t.child; t !== null; )
                kd(t, l, e),
                t = t.sibling
    }
    function kd(t, l, e) {
        switch (t.tag) {
        case 26:
            ga(t, l, e),
            t.flags & ya && (t.memoizedState !== null ? xm(e, Ql, t.memoizedState, t.memoizedProps) : (t = t.stateNode,
            (l & 335544128) === l && F0(e, t)));
            break;
        case 5:
            ga(t, l, e),
            t.flags & ya && (t = t.stateNode,
            (l & 335544128) === l && F0(e, t));
            break;
        case 3:
        case 4:
            var a = Ql;
            Ql = eu(t.stateNode.containerInfo),
            ga(t, l, e),
            Ql = a;
            break;
        case 22:
            t.memoizedState === null && (a = t.alternate,
            a !== null && a.memoizedState !== null ? (a = ya,
            ya = 16777216,
            ga(t, l, e),
            ya = a) : ga(t, l, e));
            break;
        case 30:
            if ((t.flags & ya) !== 0 && (a = t.memoizedProps.name,
            a != null && a !== "auto")) {
                var n = t.stateNode;
                n.paired = null,
                Nl === null && (Nl = new Map),
                Nl.set(a, n)
            }
            ga(t, l, e);
            break;
        default:
            ga(t, l, e)
        }
    }
    function Vd(t) {
        var l = t.alternate;
        if (l !== null && (t = l.child,
        t !== null)) {
            l.child = null;
            do
                l = t.sibling,
                t.sibling = null,
                t = l;
            while (t !== null)
        }
    }
    function Wn(t) {
        var l = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (l !== null)
                for (var e = 0; e < l.length; e++) {
                    var a = l[e];
                    Zt = a,
                    Zd(a, t)
                }
            Vd(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                Xd(t),
                t = t.sibling
    }
    function Xd(t) {
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            Wn(t),
            t.flags & 2048 && Le(9, t, t.return);
            break;
        case 3:
            Wn(t);
            break;
        case 12:
            Wn(t);
            break;
        case 22:
            var l = t.stateNode;
            t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3,
            pi(t)) : Wn(t);
            break;
        default:
            Wn(t)
        }
    }
    function pi(t) {
        var l = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (l !== null)
                for (var e = 0; e < l.length; e++) {
                    var a = l[e];
                    Zt = a,
                    Zd(a, t)
                }
            Vd(t)
        }
        for (t = t.child; t !== null; ) {
            switch (l = t,
            l.tag) {
            case 0:
            case 11:
            case 15:
                Le(8, l, l.return),
                pi(l);
                break;
            case 22:
                e = l.stateNode,
                e._visibility & 2 && (e._visibility &= -3,
                pi(l));
                break;
            default:
                pi(l)
            }
            t = t.sibling
        }
    }
    function Zd(t, l) {
        for (; Zt !== null; ) {
            var e = Zt;
            switch (e.tag) {
            case 0:
            case 11:
            case 15:
                Le(8, e, l);
                break;
            case 23:
            case 22:
                if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
                    var a = e.memoizedState.cachePool.pool;
                    a != null && a.refCount++
                }
                break;
            case 24:
                Dn(e.memoizedState.cache)
            }
            if (a = e.child,
            a !== null)
                a.return = e,
                Zt = a;
            else
                t: for (e = t; Zt !== null; ) {
                    a = Zt;
                    var n = a.sibling
                      , u = a.return;
                    if (Hd(a),
                    a === e) {
                        Zt = null;
                        break t
                    }
                    if (n !== null) {
                        n.return = u,
                        Zt = n;
                        break t
                    }
                    Zt = u
                }
        }
    }
    var p2 = {
        getCacheForType: function(t) {
            var l = Ft(Lt)
              , e = l.data.get(t);
            return e === void 0 && (e = t(),
            l.data.set(t, e)),
            e
        },
        cacheSignal: function() {
            return Ft(Lt).controller.signal
        }
    }
      , S2 = typeof WeakMap == "function" ? WeakMap : Map
      , vt = 0
      , zt = null
      , ut = null
      , ct = 0
      , St = 0
      , Ol = null
      , Ye = !1
      , Fa = !1
      , Gf = !1
      , be = 0
      , Ht = 0
      , Ge = 0
      , pa = 0
      , Si = 0
      , _l = 0
      , $a = 0
      , Fn = null
      , ml = null
      , Qf = !1
      , bi = 0
      , Kd = 0
      , Ti = 1 / 0
      , Ei = null
      , Qe = null
      , Rt = 0
      , Vl = null
      , Sa = null
      , ae = 0
      , kf = 0
      , Vf = null
      , Jd = null
      , Ia = null
      , Pa = null
      , tn = null
      , $n = 0
      , xi = null;
    function Al() {
        return (vt & 2) !== 0 && ct !== 0 ? ct & -ct : B.T !== null ? to() : $o()
    }
    function Wd() {
        if (_l === 0)
            if ((ct & 536870912) === 0 || at) {
                var t = gu;
                gu <<= 1,
                (gu & 3932160) === 0 && (gu = 262144),
                _l = t
            } else
                _l = 536870912;
        return t = $t.current,
        t !== null && (t.flags |= 32),
        _l
    }
    function ln(t, l) {
        if (l != null) {
            var e = t.stateNode
              , a = e.ref;
            a === null && (a = e.ref = j0(re(t.memoizedProps, e))),
            Pa === null && (Pa = []),
            Pa.push(l.bind(null, a))
        }
    }
    function vl(t, l, e) {
        (t === zt && (St === 2 || St === 9) || t.cancelPendingCommit !== null) && (en(t, 0),
        ke(t, ct, _l, !1)),
        pn(t, e),
        ((vt & 2) === 0 || t !== zt) && (t === zt && ((vt & 2) === 0 && (pa |= e),
        Ht === 4 && ke(t, ct, _l, !1)),
        ne(t))
    }
    function Fd(t, l, e) {
        if ((vt & 6) !== 0)
            throw Error(h(327));
        var a = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || gn(t, l)
          , n = a ? E2(t, l) : Zf(t, l, !0)
          , u = a;
        do {
            if (n === 0) {
                Fa && !a && ke(t, l, 0, !1);
                break
            } else {
                if (e = t.current.alternate,
                u && !b2(e)) {
                    n = Zf(t, l, !1),
                    u = !1;
                    continue
                }
                if (n === 2) {
                    if (u = l,
                    t.errorRecoveryDisabledLanes & u)
                        var i = 0;
                    else
                        i = t.pendingLanes & -536870913,
                        i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
                    if (i !== 0) {
                        l = i;
                        t: {
                            var c = t;
                            n = Fn;
                            var r = c.current.memoizedState.isDehydrated;
                            if (r && (en(c, i).flags |= 256),
                            i = Zf(c, i, !1),
                            i !== 2 && i !== 6) {
                                if (Gf && !r) {
                                    c.errorRecoveryDisabledLanes |= u,
                                    pa |= u,
                                    n = 4;
                                    break t
                                }
                                u = ml,
                                ml = n,
                                u !== null && (ml === null ? ml = u : ml.push.apply(ml, u))
                            }
                            n = i
                        }
                        if (u = !1,
                        n !== 2)
                            continue
                    }
                }
                if (n === 1) {
                    en(t, 0),
                    ke(t, l, 0, !0);
                    break
                }
                t: {
                    switch (a = t,
                    u = n,
                    u) {
                    case 0:
                    case 1:
                        throw Error(h(345));
                    case 4:
                        if ((l & 4194048) !== l && (l & 62914560) !== l)
                            break;
                    case 6:
                        ke(a, l, _l, !Ye);
                        break t;
                    case 2:
                        ml = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(h(329))
                    }
                    if ((l & 62914560) === l && (n = bi + 300 - Sl(),
                    10 < n)) {
                        if (ke(a, l, _l, !Ye),
                        Su(a, 0, !0) !== 0)
                            break t;
                        ae = l,
                        a.timeoutHandle = so($d.bind(null, a, e, ml, Ei, Qf, l, _l, pa, $a, Ye, u, "Throttled", -0, 0), n);
                        break t
                    }
                    $d(a, e, ml, Ei, Qf, l, _l, pa, $a, Ye, u, null, -0, 0)
                }
            }
            break
        } while (!0);
        ne(t)
    }
    function $d(t, l, e, a, n, u, i, c, r, y, S, E, m, p) {
        t.timeoutHandle = -1;
        var _ = l.subtreeFlags
          , U = (u & 335544064) === u;
        if (E = null,
        (U || _ & 8192 || (_ & 16785408) === 16785408) && (E = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: Jl
        },
        Nl = null,
        kd(l, u, E),
        U && (_ = E,
        U = t.containerInfo,
        U = (U.nodeType === 9 ? U : U.ownerDocument).__reactViewTransition,
        U != null && (_.count++,
        _.waitingForViewTransition = !0,
        _ = uu.bind(_),
        U.finished.then(_, _))),
        _ = (u & 62914560) === u ? bi - Sl() : (u & 4194048) === u ? Kd - Sl() : 0,
        _ = zm(E, _),
        _ !== null)) {
            ae = u,
            t.cancelPendingCommit = _(u0.bind(null, t, l, u, e, a, n, i, c, r, y, S, E, null, m, p)),
            ke(t, u, i, !y);
            return
        }
        u0(t, l, u, e, a, n, i, c, r, y, S, E)
    }
    function b2(t) {
        for (var l = t; ; ) {
            var e = l.tag;
            if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue,
            e !== null && (e = e.stores,
            e !== null)))
                for (var a = 0; a < e.length; a++) {
                    var n = e[a]
                      , u = n.getSnapshot;
                    n = n.value;
                    try {
                        if (!xl(u(), n))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (e = l.child,
            l.subtreeFlags & 16384 && e !== null)
                e.return = l,
                l = e;
            else {
                if (l === t)
                    break;
                for (; l.sibling === null; ) {
                    if (l.return === null || l.return === t)
                        return !0;
                    l = l.return
                }
                l.sibling.return = l.return,
                l = l.sibling
            }
        }
        return !0
    }
    function ke(t, l, e, a) {
        l = Zo(t, l),
        l &= ~Si,
        l &= ~pa,
        t.suspendedLanes |= l,
        t.pingedLanes &= ~l,
        a && (t.warmLanes |= l),
        a = t.expirationTimes;
        for (var n = l; 0 < n; ) {
            var u = 31 - Tl(n)
              , i = 1 << u;
            a[u] = -1,
            n &= ~i
        }
        e !== 0 && Jo(t, e, l)
    }
    function zi() {
        return (vt & 6) === 0 ? (In(0),
        !1) : !0
    }
    function Xf() {
        if (ut !== null) {
            if (St === 0)
                var t = ut.return;
            else
                t = ut,
                me = ia = null,
                Ic(t),
                Qa = null,
                Hn = 0,
                t = ut;
            for (; t !== null; )
                bd(t.alternate, t),
                t = t.return;
            ut = null
        }
    }
    function en(t, l) {
        var e = t.timeoutHandle;
        return e !== -1 && (t.timeoutHandle = -1,
        V2(e)),
        e = t.cancelPendingCommit,
        e !== null && (t.cancelPendingCommit = null,
        e()),
        ae = 0,
        Xf(),
        zt = t,
        ut = e = de(t.current, null),
        ct = l,
        St = 0,
        Ol = null,
        Ye = !1,
        Fa = gn(t, l),
        Gf = !1,
        $a = _l = Si = pa = Ge = Ht = 0,
        ml = Fn = null,
        Qf = !1,
        be = Zo(t, l),
        Du(),
        e
    }
    function Id(t, l) {
        tt = null,
        B.H = ai,
        l === Ga || l === ku ? (l = us(),
        St = 3) : l === qc ? (l = us(),
        St = 4) : St = l === mf ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1,
        Ol = l,
        ut === null && (Ht = 1,
        ni(t, Dl(l, t.current)))
    }
    function Pd() {
        var t = $t.current;
        return t === null ? !0 : (ct & 4194048) === ct ? el === null : (ct & 62914560) === ct || (ct & 536870912) !== 0 ? t === el : !1
    }
    function t0() {
        var t = B.H;
        return B.H = ai,
        t === null ? ai : t
    }
    function l0() {
        var t = B.A;
        return B.A = p2,
        t
    }
    function Ni() {
        Ht = 4,
        Ye || (ct & 4194048) !== ct && $t.current !== null || (Fa = !0),
        (Ge & 134217727) === 0 && (pa & 134217727) === 0 || zt === null || ke(zt, ct, _l, !1)
    }
    function Zf(t, l, e) {
        var a = vt;
        vt |= 2;
        var n = t0()
          , u = l0();
        (zt !== t || ct !== l) && (Ei = null,
        en(t, l)),
        l = !1;
        var i = Ht;
        t: do
            try {
                if (St !== 0 && ut !== null) {
                    var c = ut
                      , r = Ol;
                    switch (St) {
                    case 8:
                        Xf(),
                        i = 6;
                        break t;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        $t.current === null && (l = !0);
                        var y = St;
                        if (St = 0,
                        Ol = null,
                        an(t, c, r, y),
                        e && Fa) {
                            i = 0;
                            break t
                        }
                        break;
                    default:
                        y = St,
                        St = 0,
                        Ol = null,
                        an(t, c, r, y)
                    }
                }
                T2(),
                i = Ht;
                break
            } catch (S) {
                Id(t, S)
            }
        while (!0);
        return l && t.shellSuspendCounter++,
        me = ia = null,
        vt = a,
        B.H = n,
        B.A = u,
        ut === null && (zt = null,
        ct = 0,
        Du()),
        i
    }
    function T2() {
        for (; ut !== null; )
            e0(ut)
    }
    function E2(t, l) {
        var e = vt;
        vt |= 2;
        var a = t0()
          , n = l0();
        zt !== t || ct !== l ? (Ei = null,
        Ti = Sl() + 500,
        en(t, l)) : Fa = gn(t, l);
        t: do
            try {
                if (St !== 0 && ut !== null) {
                    l = ut;
                    var u = Ol;
                    l: switch (St) {
                    case 1:
                        St = 0,
                        Ol = null,
                        an(t, l, u, 1);
                        break;
                    case 2:
                    case 9:
                        if (as(u)) {
                            St = 0,
                            Ol = null,
                            a0(l);
                            break
                        }
                        l = function() {
                            St !== 2 && St !== 9 || zt !== t || (St = 7),
                            ne(t)
                        }
                        ,
                        u.then(l, l);
                        break t;
                    case 3:
                        St = 7;
                        break t;
                    case 4:
                        St = 5;
                        break t;
                    case 7:
                        as(u) ? (St = 0,
                        Ol = null,
                        a0(l)) : (St = 0,
                        Ol = null,
                        an(t, l, u, 7));
                        break;
                    case 5:
                        var i = null;
                        switch (ut.tag) {
                        case 26:
                            i = ut.memoizedState;
                        case 5:
                        case 27:
                            var c = ut;
                            if (i ? J0(i) : c.stateNode.complete) {
                                St = 0,
                                Ol = null;
                                var r = c.sibling;
                                if (r !== null)
                                    ut = r;
                                else {
                                    var y = c.return;
                                    y !== null ? (ut = y,
                                    Oi(y)) : ut = null
                                }
                                break l
                            }
                        }
                        St = 0,
                        Ol = null,
                        an(t, l, u, 5);
                        break;
                    case 6:
                        St = 0,
                        Ol = null,
                        an(t, l, u, 6);
                        break;
                    case 8:
                        Xf(),
                        Ht = 6;
                        break t;
                    default:
                        throw Error(h(462))
                    }
                }
                x2();
                break
            } catch (S) {
                Id(t, S)
            }
        while (!0);
        return me = ia = null,
        B.H = a,
        B.A = n,
        vt = e,
        ut !== null ? 0 : (zt = null,
        ct = 0,
        Du(),
        Ht)
    }
    function x2() {
        for (; ut !== null && !Yh(); )
            e0(ut)
    }
    function e0(t) {
        var l = pd(t.alternate, t, be);
        t.memoizedProps = t.pendingProps,
        l === null ? Oi(t) : ut = l
    }
    function a0(t) {
        var l = t
          , e = l.alternate;
        switch (l.tag) {
        case 15:
        case 0:
            l = sd(e, l, l.pendingProps, l.type, void 0, ct);
            break;
        case 11:
            l = sd(e, l, l.pendingProps, l.type.render, l.ref, ct);
            break;
        case 5:
            Ic(l);
            var a = l;
            a === Vt && (at ? (Lu(a),
            a.tag === 5 && a.stateNode != null && (_t = a.stateNode)) : (Lu(a),
            at = !0));
        default:
            bd(e, l),
            l = ut = Zr(l, be),
            l = pd(e, l, be)
        }
        t.memoizedProps = t.pendingProps,
        l === null ? Oi(t) : ut = l
    }
    function an(t, l, e, a) {
        me = ia = null,
        Ic(l),
        Qa = null,
        Hn = 0;
        var n = l.return;
        try {
            if (r2(t, n, l, e, ct)) {
                Ht = 1,
                ni(t, Dl(e, t.current)),
                ut = null;
                return
            }
        } catch (u) {
            if (n !== null)
                throw ut = n,
                u;
            Ht = 1,
            ni(t, Dl(e, t.current)),
            ut = null;
            return
        }
        l.flags & 32768 ? (at || a === 1 ? t = !0 : Fa || (ct & 536870912) !== 0 ? t = !1 : (Ye = t = !0,
        (a === 2 || a === 9 || a === 3 || a === 6) && (a = $t.current,
        a !== null && a.tag === 13 && (a.flags |= 16384))),
        n0(l, t)) : Oi(l)
    }
    function Oi(t) {
        var l = t;
        do {
            if ((l.flags & 32768) !== 0) {
                n0(l, Ye);
                return
            }
            t = l.return;
            var e = m2(l.alternate, l, be);
            if (e !== null) {
                ut = e;
                return
            }
            if (l = l.sibling,
            l !== null) {
                ut = l;
                return
            }
            ut = l = t
        } while (l !== null);
        Ht === 0 && (Ht = 5)
    }
    function n0(t, l) {
        do {
            var e = v2(t.alternate, t);
            if (e !== null) {
                e.flags &= 32767,
                ut = e;
                return
            }
            if (e = t.return,
            e !== null && (e.flags |= 32768,
            e.subtreeFlags = 0,
            e.deletions = null),
            !l && (t = t.sibling,
            t !== null)) {
                ut = t;
                return
            }
            ut = t = e
        } while (t !== null);
        Ht = 6,
        ut = null
    }
    function u0(t, l, e, a, n, u, i, c, r, y, S, E) {
        t.cancelPendingCommit = null;
        do
            _i();
        while (Rt !== 0);
        if ((vt & 6) !== 0)
            throw Error(h(327));
        if (l !== null) {
            if (l === t.current)
                throw Error(h(177));
            t === zt && (ut = zt = null,
            ct = 0),
            Sa = l,
            Vl = t,
            ae = e,
            Vf = n,
            Jd = a,
            z2(t, l, e, i, c, r, E)
        }
    }
    function z2(t, l, e, a, n, u, i) {
        var c = l.lanes | l.childLanes;
        if (kf = c,
        c |= Oc,
        Fh(t, e, c, a, n, u),
        Pa = null,
        (e & 335544064) === e ? (tn = I1(t),
        a = 10262) : (tn = null,
        a = 10256),
        (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0 ? (t.callbackNode = null,
        t.callbackPriority = 0,
        C2(vu, function() {
            return Ff(),
            null
        })) : (t.callbackNode = null,
        t.callbackPriority = 0),
        di = !1,
        a = (l.flags & 13878) !== 0,
        (l.subtreeFlags & 13878) !== 0 || a) {
            a = B.T,
            B.T = null,
            n = J.p,
            J.p = 2,
            u = vt,
            vt |= 4;
            try {
                y2(t, l, e)
            } finally {
                vt = u,
                J.p = n,
                B.T = a
            }
        }
        Rt = 1,
        di ? Ia = F2(i, t.containerInfo, tn, Kf, Jf, O2, Wf, Ff, N2) : (Kf(),
        Jf(),
        Wf())
    }
    function N2(t) {
        if (Rt !== 0) {
            var l = Vl.onRecoverableError;
            l(t, {
                componentStack: null
            })
        }
    }
    function O2() {
        Rt === 3 && (Rt = 0,
        Gd(Sa, Vl),
        Rt = 4)
    }
    function Kf() {
        if (Rt === 1) {
            Rt = 0;
            var t = Vl
              , l = Sa
              , e = ae
              , a = (l.flags & 13878) !== 0;
            if ((l.subtreeFlags & 13878) !== 0 || a) {
                a = B.T,
                B.T = null;
                var n = J.p;
                J.p = 2;
                var u = vt;
                vt |= 4;
                try {
                    Kn = vi = !1,
                    qd(l, t, e),
                    e = fo;
                    var i = wr(t.containerInfo)
                      , c = e.focusedElem
                      , r = e.selectionRange;
                    if (i !== c && c && c.ownerDocument && Hr(c.ownerDocument.documentElement, c)) {
                        if (r !== null && Tc(c)) {
                            var y = r.start
                              , S = r.end;
                            if (S === void 0 && (S = y),
                            "selectionStart" in c)
                                c.selectionStart = y,
                                c.selectionEnd = Math.min(S, c.value.length);
                            else {
                                var E = c.ownerDocument || document
                                  , m = E && E.defaultView || window;
                                if (m.getSelection) {
                                    var p = m.getSelection()
                                      , _ = c.textContent.length
                                      , U = Math.min(r.start, _)
                                      , lt = r.end === void 0 ? U : Math.min(r.end, _);
                                    !p.extend && U > lt && (i = lt,
                                    lt = U,
                                    U = i);
                                    var v = Ur(c, U)
                                      , s = Ur(c, lt);
                                    if (v && s && (p.rangeCount !== 1 || p.anchorNode !== v.node || p.anchorOffset !== v.offset || p.focusNode !== s.node || p.focusOffset !== s.offset)) {
                                        var g = E.createRange();
                                        g.setStart(v.node, v.offset),
                                        p.removeAllRanges(),
                                        U > lt ? (p.addRange(g),
                                        p.extend(s.node, s.offset)) : (g.setEnd(s.node, s.offset),
                                        p.addRange(g))
                                    }
                                }
                            }
                        }
                        for (E = [],
                        p = c; p = p.parentNode; )
                            p.nodeType === 1 && E.push({
                                element: p,
                                left: p.scrollLeft,
                                top: p.scrollTop
                            });
                        for (typeof c.focus == "function" && c.focus(),
                        c = 0; c < E.length; c++) {
                            var T = E[c];
                            T.element.scrollLeft = T.left,
                            T.element.scrollTop = T.top
                        }
                    }
                    dn = !!co,
                    fo = co = null
                } finally {
                    vt = u,
                    J.p = n,
                    B.T = a
                }
            }
            t.current = l,
            Rt = 2
        }
    }
    function Jf() {
        if (Rt === 2) {
            Rt = 0;
            var t = Vl
              , l = Sa
              , e = (l.flags & 8772) !== 0;
            if ((l.subtreeFlags & 8772) !== 0 || e) {
                e = B.T,
                B.T = null;
                var a = J.p;
                J.p = 2;
                var n = vt;
                vt |= 4;
                try {
                    Rd(t, l.alternate, l)
                } finally {
                    vt = n,
                    J.p = a,
                    B.T = e
                }
            }
            Rt = 3
        }
    }
    function Wf() {
        if (Rt === 4 || Rt === 3) {
            Rt = 0;
            var t = Ia;
            Ia = null,
            Gh();
            var l = Vl
              , e = Sa
              , a = ae
              , n = Jd
              , u = (a & 335544064) === a ? 10262 : 10256;
            if ((e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0 ? Rt = 5 : (Rt = 0,
            Sa = Vl = null,
            i0(l, l.pendingLanes)),
            u = l.pendingLanes,
            u === 0 && (Qe = null),
            ac(a),
            e = e.stateNode,
            bl && typeof bl.onCommitFiberRoot == "function")
                try {
                    bl.onCommitFiberRoot(yn, e, void 0, (e.current.flags & 128) === 128)
                } catch {}
            if (n !== null) {
                e = B.T,
                u = J.p,
                J.p = 2,
                B.T = null;
                try {
                    for (var i = l.onRecoverableError, c = 0; c < n.length; c++) {
                        var r = n[c];
                        i(r.value, {
                            componentStack: r.stack
                        })
                    }
                } finally {
                    B.T = e,
                    J.p = u
                }
            }
            if (n = Pa,
            i = tn,
            tn = null,
            n !== null && (Pa = null,
            i === null && (i = []),
            t !== null))
                for (r = 0; r < n.length; r++)
                    e = (0,
                    n[r])(i),
                    e !== void 0 && t.finished.finally(e);
            (ae & 3) !== 0 && _i(),
            ne(l),
            u = l.pendingLanes,
            (a & 261930) !== 0 && (u & 42) !== 0 ? l === xi ? $n++ : ($n = 0,
            xi = l) : ($n = 0,
            xi = null),
            In(0)
        }
    }
    function i0(t, l) {
        (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache,
        l != null && (t.pooledCache = null,
        Dn(l)))
    }
    function _i() {
        return Ia !== null && (Ia.skipTransition(),
        Ia = null),
        Kf(),
        Jf(),
        Wf(),
        Ff()
    }
    function Ff() {
        if (Rt !== 5)
            return !1;
        var t = Vl
          , l = kf;
        kf = 0;
        var e = ac(ae)
          , a = B.T
          , n = J.p;
        try {
            J.p = 32 > e ? 32 : e,
            B.T = null,
            e = Vf,
            Vf = null;
            var u = Vl
              , i = ae;
            if (Rt = 0,
            Sa = Vl = null,
            ae = 0,
            (vt & 6) !== 0)
                throw Error(h(331));
            var c = vt;
            if (vt |= 4,
            Xd(u.current),
            Qd(u, u.current, i, e),
            vt = c,
            In(0, !1),
            bl && typeof bl.onPostCommitFiberRoot == "function")
                try {
                    bl.onPostCommitFiberRoot(yn, u)
                } catch {}
            return !0
        } finally {
            J.p = n,
            B.T = a,
            i0(t, l)
        }
    }
    function c0(t, l, e) {
        l = Dl(e, l),
        l = hf(t.stateNode, l, 2),
        t = Ue(t, l, 2),
        t !== null && (pn(t, 2),
        ne(t))
    }
    function bt(t, l, e) {
        if (t.tag === 3)
            c0(t, t, e);
        else
            for (; l !== null; ) {
                if (l.tag === 3) {
                    c0(l, t, e);
                    break
                } else if (l.tag === 1) {
                    var a = l.stateNode;
                    if (typeof l.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Qe === null || !Qe.has(a))) {
                        t = Dl(e, t),
                        e = ad(2),
                        a = Ue(l, e, 2),
                        a !== null && (nd(e, a, l, t),
                        pn(a, 2),
                        ne(a));
                        break
                    }
                }
                l = l.return
            }
    }
    function $f(t, l, e) {
        var a = t.pingCache;
        if (a === null) {
            a = t.pingCache = new S2;
            var n = new Set;
            a.set(l, n)
        } else
            n = a.get(l),
            n === void 0 && (n = new Set,
            a.set(l, n));
        n.has(e) || (Gf = !0,
        n.add(e),
        t = _2.bind(null, t, l, e),
        l.then(t, t))
    }
    function _2(t, l, e) {
        var a = t.pingCache;
        a !== null && a.delete(l),
        t.pingedLanes |= t.suspendedLanes & e,
        t.warmLanes &= ~e,
        zt === t && (ct & e) === e && ((Ht === 4 || Ht === 3 && (ct & 62914560) === ct && 300 > Sl() - bi) && (vt & 2) === 0 ? en(t, 0) : Si |= e,
        $a === ct && ($a = 0)),
        ne(t)
    }
    function f0(t, l) {
        l === 0 && (l = Ko()),
        t = aa(t, l),
        t !== null && (pn(t, l),
        ne(t))
    }
    function A2(t) {
        var l = t.memoizedState
          , e = 0;
        l !== null && (e = l.retryLane),
        f0(t, e)
    }
    function j2(t, l) {
        var e = 0;
        switch (t.tag) {
        case 31:
        case 13:
            var a = t.stateNode
              , n = t.memoizedState;
            n !== null && (e = n.retryLane);
            break;
        case 19:
            a = t.stateNode;
            break;
        case 22:
            a = t.stateNode._retryCache;
            break;
        default:
            throw Error(h(314))
        }
        a !== null && a.delete(l),
        f0(t, e)
    }
    function C2(t, l) {
        return Pi(t, l)
    }
    var nn = null
      , un = null
      , If = !1
      , Ai = !1
      , Pf = !1
      , Ve = 0;
    function ne(t) {
        t !== un && t.next === null && (un === null ? nn = un = t : un = un.next = t),
        Ai = !0,
        If || (If = !0,
        D2())
    }
    function In(t, l) {
        if (!Pf && Ai) {
            Pf = !0;
            do
                for (var e = !1, a = nn; a !== null; ) {
                    if (t !== 0) {
                        var n = a.pendingLanes;
                        if (n === 0)
                            var u = 0;
                        else {
                            var i = a.suspendedLanes
                              , c = a.pingedLanes;
                            u = (1 << 31 - Tl(42 | t) + 1) - 1,
                            u &= n & ~(i & ~c),
                            u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0
                        }
                        u !== 0 && (e = !0,
                        d0(a, u))
                    } else
                        u = ct,
                        u = Su(a, a === zt ? u : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1),
                        (u & 3) === 0 || gn(a, u) || (e = !0,
                        d0(a, u));
                    a = a.next
                }
            while (e);
            Pf = !1
        }
    }
    function M2() {
        o0()
    }
    function o0() {
        Ai = If = !1;
        var t = 0;
        Ve !== 0 && k2() && (t = Ve);
        for (var l = Sl(), e = null, a = nn; a !== null; ) {
            var n = a.next
              , u = r0(a, l);
            u === 0 ? (a.next = null,
            e === null ? nn = n : e.next = n,
            n === null && (un = e)) : (e = a,
            (t !== 0 || (u & 3) !== 0) && (Ai = !0)),
            a = n
        }
        Rt !== 0 && Rt !== 5 || In(t),
        Ve !== 0 && (Ve = 0)
    }
    function r0(t, l) {
        for (var e = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
            var i = 31 - Tl(u)
              , c = 1 << i
              , r = n[i];
            r === -1 ? ((c & e) === 0 || (c & a) !== 0) && (n[i] = Wh(c, l)) : r <= l && (t.expiredLanes |= c),
            u &= ~c
        }
        if (l = zt,
        e = ct,
        e = Su(t, t === l ? e : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
        a = t.callbackNode,
        e === 0 || t === l && (St === 2 || St === 9) || t.cancelPendingCommit !== null)
            return a !== null && a !== null && tc(a),
            t.callbackNode = null,
            t.callbackPriority = 0;
        if ((e & 3) === 0 || gn(t, e)) {
            if (l = e & -e,
            l === t.callbackPriority)
                return l;
            switch (a !== null && tc(a),
            ac(e)) {
            case 2:
            case 8:
                e = Vo;
                break;
            case 32:
                e = vu;
                break;
            case 268435456:
                e = Xo;
                break;
            default:
                e = vu
            }
            return a = s0.bind(null, t),
            e = Pi(e, a),
            t.callbackPriority = l,
            t.callbackNode = e,
            l
        }
        return a !== null && a !== null && tc(a),
        t.callbackPriority = 2,
        t.callbackNode = null,
        2
    }
    function s0(t, l) {
        if (Rt !== 0 && Rt !== 5)
            return t.callbackNode = null,
            t.callbackPriority = 0,
            null;
        var e = t.callbackNode;
        if (_i() && t.callbackNode !== e)
            return null;
        var a = ct;
        return a = Su(t, t === zt ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
        a === 0 ? null : (Fd(t, a, l),
        r0(t, Sl()),
        t.callbackNode != null && t.callbackNode === e ? s0.bind(null, t) : null)
    }
    function d0(t, l) {
        if (_i())
            return null;
        Fd(t, l, !0)
    }
    function D2() {
        X2(function() {
            (vt & 6) !== 0 ? Pi(ko, M2) : o0()
        })
    }
    function to() {
        if (Ve === 0) {
            var t = oa;
            t === 0 && (t = yu,
            yu <<= 1,
            (yu & 261888) === 0 && (yu = 256)),
            Ve = t
        }
        return Ve
    }
    function h0(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : zu(t)
    }
    function R2(t, l, e, a, n) {
        if (l === "submit" && e && e.stateNode === n) {
            var u = h0((n[rl] || null).action)
              , i = a.submitter;
            i && (l = (l = i[rl] || null) ? h0(l.formAction) : i.getAttribute("formAction"),
            l !== null && (u = l,
            i = null));
            var c = new Au("action","action",null,a,n);
            t.push({
                event: c,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (a.defaultPrevented) {
                            if (Ve !== 0) {
                                var r = new FormData(n,i);
                                ff(e, {
                                    pending: !0,
                                    data: r,
                                    method: n.method,
                                    action: u
                                }, null, r)
                            }
                        } else
                            typeof u == "function" && (c.preventDefault(),
                            r = new FormData(n,i),
                            ff(e, {
                                pending: !0,
                                data: r,
                                method: n.method,
                                action: u
                            }, u, r))
                    },
                    currentTarget: n
                }]
            })
        }
    }
    for (var lo = 0; lo < Nc.length; lo++) {
        var eo = Nc[lo]
          , U2 = eo.toLowerCase()
          , H2 = eo[0].toUpperCase() + eo.slice(1);
        Yl(U2, "on" + H2)
    }
    Yl(qr, "onAnimationEnd"),
    Yl(Yr, "onAnimationIteration"),
    Yl(Gr, "onAnimationStart"),
    Yl("dblclick", "onDoubleClick"),
    Yl("focusin", "onFocus"),
    Yl("focusout", "onBlur"),
    Yl(V1, "onTransitionRun"),
    Yl(X1, "onTransitionStart"),
    Yl(Z1, "onTransitionCancel"),
    Yl(Qr, "onTransitionEnd"),
    _a("onMouseEnter", ["mouseout", "mouseover"]),
    _a("onMouseLeave", ["mouseout", "mouseover"]),
    _a("onPointerEnter", ["pointerout", "pointerover"]),
    _a("onPointerLeave", ["pointerout", "pointerover"]),
    ta("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    ta("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    ta("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ta("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    ta("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    ta("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Pn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , w2 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pn));
    function m0(t, l) {
        l = (l & 4) !== 0;
        for (var e = 0; e < t.length; e++) {
            var a = t[e]
              , n = a.event;
            a = a.listeners;
            t: {
                var u = void 0;
                if (l)
                    for (var i = a.length - 1; 0 <= i; i--) {
                        var c = a[i]
                          , r = c.instance
                          , y = c.currentTarget;
                        if (c = c.listener,
                        r !== u && n.isPropagationStopped())
                            break t;
                        u = c,
                        n.currentTarget = y;
                        try {
                            u(n)
                        } catch (S) {
                            Mu(S)
                        }
                        n.currentTarget = null,
                        u = r
                    }
                else
                    for (i = 0; i < a.length; i++) {
                        if (c = a[i],
                        r = c.instance,
                        y = c.currentTarget,
                        c = c.listener,
                        r !== u && n.isPropagationStopped())
                            break t;
                        u = c,
                        n.currentTarget = y;
                        try {
                            u(n)
                        } catch (S) {
                            Mu(S)
                        }
                        n.currentTarget = null,
                        u = r
                    }
            }
        }
    }
    function it(t, l) {
        var e = l[Po];
        e === void 0 && (e = l[Po] = new Set);
        var a = t + "__bubble";
        e.has(a) || (v0(l, t, 2, !1),
        e.add(a))
    }
    function ao(t, l, e) {
        var a = 0;
        l && (a |= 4),
        v0(e, t, a, l)
    }
    var ji = "_reactListening" + Math.random().toString(36).slice(2);
    function no(t) {
        if (!t[ji]) {
            t[ji] = !0,
            er.forEach(function(e) {
                e !== "selectionchange" && (w2.has(e) || ao(e, !1, t),
                ao(e, !0, t))
            });
            var l = t.nodeType === 9 ? t : t.ownerDocument;
            l === null || l[ji] || (l[ji] = !0,
            ao("selectionchange", !1, l))
        }
    }
    function v0(t, l, e, a) {
        switch (nh(l)) {
        case 2:
            var n = Am;
            break;
        case 8:
            n = jm;
            break;
        default:
            n = No
        }
        e = n.bind(null, l, e, t),
        n = void 0,
        !sc || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (n = !0),
        a ? n !== void 0 ? t.addEventListener(l, e, {
            capture: !0,
            passive: n
        }) : t.addEventListener(l, e, !0) : n !== void 0 ? t.addEventListener(l, e, {
            passive: n
        }) : t.addEventListener(l, e, !1)
    }
    function uo(t, l, e, a, n) {
        var u = a;
        if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
            t: for (; ; ) {
                if (a === null)
                    return;
                var i = a.tag;
                if (i === 3 || i === 4) {
                    var c = a.stateNode.containerInfo;
                    if (c === n)
                        break;
                    if (i === 4)
                        for (i = a.return; i !== null; ) {
                            var r = i.tag;
                            if ((r === 3 || r === 4) && i.stateNode.containerInfo === n)
                                return;
                            i = i.return
                        }
                    for (; c !== null; ) {
                        if (i = Pe(c),
                        i === null)
                            return;
                        if (r = i.tag,
                        r === 5 || r === 6 || r === 26 || r === 27) {
                            a = u = i;
                            continue t
                        }
                        c = c.parentNode
                    }
                }
                a = a.return
            }
        vr(function() {
            var y = u
              , S = oc(e)
              , E = [];
            t: {
                var m = kr.get(t);
                if (m !== void 0) {
                    var p = Au
                      , _ = t;
                    switch (t) {
                    case "keypress":
                        if (Ou(e) === 0)
                            break t;
                    case "keydown":
                    case "keyup":
                        p = b1;
                        break;
                    case "focusin":
                        _ = "focus",
                        p = vc;
                        break;
                    case "focusout":
                        _ = "blur",
                        p = vc;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        p = vc;
                        break;
                    case "click":
                        if (e.button === 2)
                            break t;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        p = pr;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        p = f1;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        p = N1;
                        break;
                    case qr:
                    case Yr:
                    case Gr:
                        p = s1;
                        break;
                    case Qr:
                        p = _1;
                        break;
                    case "scroll":
                    case "scrollend":
                        p = i1;
                        break;
                    case "wheel":
                        p = j1;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        p = h1;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        p = br;
                        break;
                    case "submit":
                        p = x1;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        p = M1
                    }
                    var U = (l & 4) !== 0
                      , lt = !U && (t === "scroll" || t === "scrollend")
                      , v = U ? m !== null ? m + "Capture" : null : m;
                    U = [];
                    for (var s = y, g; s !== null; ) {
                        var T = s;
                        if (g = T.stateNode,
                        T = T.tag,
                        T !== 5 && T !== 26 && T !== 27 || g === null || v === null || (T = Tn(s, v),
                        T != null && U.push(tu(s, T, g))),
                        lt)
                            break;
                        s = s.return
                    }
                    0 < U.length && (m = new p(m,_,null,e,S),
                    E.push({
                        event: m,
                        listeners: U
                    }))
                }
            }
            if ((l & 7) === 0) {
                t: {
                    if (p = t === "mouseover" || t === "pointerover",
                    m = t === "mouseout" || t === "pointerout",
                    p && e !== fc && (_ = e.relatedTarget || e.fromElement) && (Pe(_) || _[za]))
                        break t;
                    (m || p) && (_ = S.window === S ? S : (p = S.ownerDocument) ? p.defaultView || p.parentWindow : window,
                    m ? (p = e.relatedTarget || e.toElement,
                    m = y,
                    p = p ? Pe(p) : null,
                    p !== null && (lt = O(p),
                    U = p.tag,
                    p !== lt || U !== 5 && U !== 27 && U !== 6) && (p = null)) : (m = null,
                    p = y),
                    m !== p && (U = pr,
                    T = "onMouseLeave",
                    v = "onMouseEnter",
                    s = "mouse",
                    (t === "pointerout" || t === "pointerover") && (U = br,
                    T = "onPointerLeave",
                    v = "onPointerEnter",
                    s = "pointer"),
                    lt = m == null ? _ : bn(m),
                    g = p == null ? _ : bn(p),
                    _ = new U(T,s + "leave",m,e,S),
                    _.target = lt,
                    _.relatedTarget = g,
                    T = null,
                    Pe(S) === y && (U = new U(v,s + "enter",p,e,S),
                    U.target = g,
                    U.relatedTarget = lt,
                    T = U),
                    lt = T,
                    U = m && p ? P(m, p, B2) : null,
                    m !== null && y0(E, _, m, U, !1),
                    p !== null && lt !== null && y0(E, lt, p, U, !0)))
                }
                t: {
                    if (m = y ? bn(y) : window,
                    p = m.nodeName && m.nodeName.toLowerCase(),
                    p === "select" || p === "input" && m.type === "file")
                        var R = Ar;
                    else if (Or(m))
                        if (jr)
                            R = G1;
                        else {
                            R = q1;
                            var ft = L1
                        }
                    else
                        p = m.nodeName,
                        !p || p.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? y && cc(y.elementType) && (R = Ar) : R = Y1;
                    if (R && (R = R(t, y))) {
                        _r(E, R, e, S);
                        break t
                    }
                    ft && ft(t, m, y)
                }
                switch (ft = y ? bn(y) : window,
                t) {
                case "focusin":
                    (Or(ft) || ft.contentEditable === "true") && (Ra = ft,
                    Ec = y,
                    jn = null);
                    break;
                case "focusout":
                    jn = Ec = Ra = null;
                    break;
                case "mousedown":
                    xc = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    xc = !1,
                    Br(E, e, S);
                    break;
                case "selectionchange":
                    if (k1)
                        break;
                case "keydown":
                case "keyup":
                    Br(E, e, S)
                }
                var L;
                if (gc)
                    t: {
                        switch (t) {
                        case "compositionstart":
                            var Z = "onCompositionStart";
                            break t;
                        case "compositionend":
                            Z = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            Z = "onCompositionUpdate";
                            break t
                        }
                        Z = void 0
                    }
                else
                    Da ? zr(t, e) && (Z = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (Z = "onCompositionStart");
                Z && (Tr && e.locale !== "ko" && (Da || Z !== "onCompositionStart" ? Z === "onCompositionEnd" && Da && (L = yr()) : (Ne = S,
                dc = "value" in Ne ? Ne.value : Ne.textContent,
                Da = !0)),
                ft = Ci(y, Z),
                0 < ft.length && (Z = new Sr(Z,t,null,e,S),
                E.push({
                    event: Z,
                    listeners: ft
                }),
                L ? Z.data = L : (L = Nr(e),
                L !== null && (Z.data = L)))),
                (L = R1 ? U1(t, e) : H1(t, e)) && (Z = Ci(y, "onBeforeInput"),
                0 < Z.length && (ft = new Sr("onBeforeInput","beforeinput",null,e,S),
                E.push({
                    event: ft,
                    listeners: Z
                }),
                ft.data = L)),
                R2(E, t, y, e, S)
            }
            m0(E, l)
        })
    }
    function tu(t, l, e) {
        return {
            instance: t,
            listener: l,
            currentTarget: e
        }
    }
    function Ci(t, l) {
        for (var e = l + "Capture", a = []; t !== null; ) {
            var n = t
              , u = n.stateNode;
            if (n = n.tag,
            n !== 5 && n !== 26 && n !== 27 || u === null || (n = Tn(t, e),
            n != null && a.unshift(tu(t, n, u)),
            n = Tn(t, l),
            n != null && a.push(tu(t, n, u))),
            t.tag === 3)
                return a;
            t = t.return
        }
        return []
    }
    function B2(t) {
        if (t === null)
            return null;
        do
            t = t.return;
        while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }
    function y0(t, l, e, a, n) {
        for (var u = l._reactName, i = []; e !== null && e !== a; ) {
            var c = e
              , r = c.alternate
              , y = c.stateNode;
            if (c = c.tag,
            r !== null && r === a)
                break;
            c !== 5 && c !== 26 && c !== 27 || y === null || (r = y,
            n ? (y = Tn(e, u),
            y != null && i.unshift(tu(e, y, r))) : n || (y = Tn(e, u),
            y != null && i.push(tu(e, y, r)))),
            e = e.return
        }
        i.length !== 0 && t.push({
            event: l,
            listeners: i
        })
    }
    var L2 = /\r\n?/g
      , q2 = /\u0000|\uFFFD/g;
    function g0(t) {
        return (typeof t == "string" ? t : "" + t).replace(L2, `
`).replace(q2, "")
    }
    function p0(t, l) {
        return l = g0(l),
        g0(t) === l
    }
    function Tt(t, l, e, a, n, u) {
        switch (e) {
        case "children":
            if (typeof a == "string")
                l === "body" || l === "textarea" && a === "" || ja(t, a);
            else if (typeof a == "number" || typeof a == "bigint")
                l !== "body" && ja(t, "" + a);
            else
                return;
            break;
        case "className":
            xu(t, "class", a);
            break;
        case "tabIndex":
            xu(t, "tabindex", a);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            xu(t, e, a);
            break;
        case "style":
            hr(t, a, u);
            return;
        case "data":
            if (l !== "object") {
                xu(t, "data", a);
                break
            }
        case "src":
        case "href":
            if (a === "" && (l !== "a" || e !== "href")) {
                t.removeAttribute(e);
                break
            }
            if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
                t.removeAttribute(e);
                break
            }
            a = zu(a),
            t.setAttribute(e, a);
            break;
        case "action":
        case "formAction":
            if (typeof a == "function") {
                t.setAttribute(e, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof u == "function" && (e === "formAction" ? (l !== "input" && Tt(t, l, "name", n.name, n, null),
                Tt(t, l, "formEncType", n.formEncType, n, null),
                Tt(t, l, "formMethod", n.formMethod, n, null),
                Tt(t, l, "formTarget", n.formTarget, n, null)) : (Tt(t, l, "encType", n.encType, n, null),
                Tt(t, l, "method", n.method, n, null),
                Tt(t, l, "target", n.target, n, null)));
            if (a == null || typeof a == "symbol" || typeof a == "boolean") {
                t.removeAttribute(e);
                break
            }
            a = zu(a),
            t.setAttribute(e, a);
            break;
        case "onClick":
            a != null && (t.onclick = Jl);
            return;
        case "onScroll":
            a != null && it("scroll", t);
            return;
        case "onScrollEnd":
            a != null && it("scrollend", t);
            return;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html" in a))
                    throw Error(h(61));
                if (e = a.__html,
                e != null) {
                    if (n.children != null)
                        throw Error(h(60));
                    u?.__html !== e && (t.innerHTML = e)
                }
            }
            break;
        case "multiple":
            t.multiple = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "muted":
            t.muted = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
                t.removeAttribute("xlink:href");
                break
            }
            e = zu(a),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
            break;
        case "capture":
        case "download":
            a === !0 ? t.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(e, a) : t.removeAttribute(e);
            break;
        case "rowSpan":
        case "start":
            a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(e) : t.setAttribute(e, a);
            break;
        case "popover":
            it("beforetoggle", t),
            it("toggle", t),
            Eu(t, "popover", a);
            break;
        case "xlinkActuate":
            fe(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
            break;
        case "xlinkArcrole":
            fe(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
            break;
        case "xlinkRole":
            fe(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
            break;
        case "xlinkShow":
            fe(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
            break;
        case "xlinkTitle":
            fe(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
            break;
        case "xlinkType":
            fe(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
            break;
        case "xmlBase":
            fe(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
            break;
        case "xmlLang":
            fe(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
            break;
        case "xmlSpace":
            fe(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
            break;
        case "is":
            Eu(t, "is", a);
            break;
        case "innerText":
        case "textContent":
            return;
        default:
            if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
                e = n1.get(e) || e,
                Eu(t, e, a);
            else
                return
        }
        ht = !0
    }
    function io(t, l, e, a, n, u) {
        switch (e) {
        case "style":
            hr(t, a, u);
            return;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html" in a))
                    throw Error(h(61));
                if (e = a.__html,
                e != null) {
                    if (n.children != null)
                        throw Error(h(60));
                    u?.__html !== e && (t.innerHTML = e)
                }
            }
            break;
        case "children":
            if (typeof a == "string")
                ja(t, a);
            else if (typeof a == "number" || typeof a == "bigint")
                ja(t, "" + a);
            else
                return;
            break;
        case "onScroll":
            a != null && it("scroll", t);
            return;
        case "onScrollEnd":
            a != null && it("scrollend", t);
            return;
        case "onClick":
            a != null && (t.onclick = Jl);
            return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            return;
        case "innerText":
        case "textContent":
            return;
        default:
            if (!ar.hasOwnProperty(e))
                t: {
                    if (e[0] === "o" && e[1] === "n" && (n = e.endsWith("Capture"),
                    u = e.slice(2, n ? e.length - 7 : void 0),
                    l = t[rl] || null,
                    l = l != null ? l[e] : null,
                    typeof l == "function" && t.removeEventListener(u, l, n),
                    typeof a == "function")) {
                        typeof l != "function" && l !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)),
                        t.addEventListener(u, a, n);
                        break t
                    }
                    ht = !0,
                    e in t ? t[e] = a : a === !0 ? t.setAttribute(e, "") : Eu(t, e, a)
                }
            return
        }
        ht = !0
    }
    function tl(t, l, e) {
        switch (l) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            it("error", t),
            it("load", t);
            var a = !1, n = !1, u;
            for (u in e)
                if (e.hasOwnProperty(u)) {
                    var i = e[u];
                    if (i != null)
                        switch (u) {
                        case "src":
                            a = !0;
                            break;
                        case "srcSet":
                            n = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(h(137, l));
                        default:
                            Tt(t, l, u, i, e, null)
                        }
                }
            n && Tt(t, l, "srcSet", e.srcSet, e, null),
            a && Tt(t, l, "src", e.src, e, null);
            return;
        case "input":
            it("invalid", t);
            var c = u = i = n = null
              , r = null
              , y = null;
            for (a in e)
                if (e.hasOwnProperty(a)) {
                    var S = e[a];
                    if (S != null)
                        switch (a) {
                        case "name":
                            n = S;
                            break;
                        case "type":
                            i = S;
                            break;
                        case "checked":
                            r = S;
                            break;
                        case "defaultChecked":
                            y = S;
                            break;
                        case "value":
                            u = S;
                            break;
                        case "defaultValue":
                            c = S;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (S != null)
                                throw Error(h(137, l));
                            break;
                        default:
                            Tt(t, l, a, S, e, null)
                        }
                }
            or(t, u, c, r, y, i, n, !1);
            return;
        case "select":
            it("invalid", t),
            a = i = u = null;
            for (n in e)
                if (e.hasOwnProperty(n) && (c = e[n],
                c != null))
                    switch (n) {
                    case "value":
                        u = c;
                        break;
                    case "defaultValue":
                        i = c;
                        break;
                    case "multiple":
                        a = c;
                    default:
                        Tt(t, l, n, c, e, null)
                    }
            l = u,
            e = i,
            t.multiple = !!a,
            l != null ? Aa(t, !!a, l, !1) : e != null && Aa(t, !!a, e, !0);
            return;
        case "textarea":
            it("invalid", t),
            u = n = a = null;
            for (i in e)
                if (e.hasOwnProperty(i) && (c = e[i],
                c != null))
                    switch (i) {
                    case "value":
                        a = c;
                        break;
                    case "defaultValue":
                        n = c;
                        break;
                    case "children":
                        u = c;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (c != null)
                            throw Error(h(91));
                        break;
                    default:
                        Tt(t, l, i, c, e, null)
                    }
            sr(t, a, n, u);
            return;
        case "option":
            for (r in e)
                e.hasOwnProperty(r) && (a = e[r],
                a != null) && (r === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Tt(t, l, r, a, e, null));
            return;
        case "dialog":
            it("beforetoggle", t),
            it("toggle", t),
            it("cancel", t),
            it("close", t);
            break;
        case "iframe":
        case "object":
            it("load", t);
            break;
        case "video":
        case "audio":
            for (a = 0; a < Pn.length; a++)
                it(Pn[a], t);
            break;
        case "image":
            it("error", t),
            it("load", t);
            break;
        case "details":
            it("toggle", t);
            break;
        case "embed":
        case "source":
        case "link":
            it("error", t),
            it("load", t);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (y in e)
                if (e.hasOwnProperty(y) && (a = e[y],
                a != null))
                    switch (y) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(h(137, l));
                    default:
                        Tt(t, l, y, a, e, null)
                    }
            return;
        default:
            if (cc(l)) {
                for (S in e)
                    e.hasOwnProperty(S) && (a = e[S],
                    a !== void 0 && io(t, l, S, a, e, void 0));
                return
            }
        }
        for (c in e)
            e.hasOwnProperty(c) && (a = e[c],
            a != null && Tt(t, l, c, a, e, null))
    }
    var Y2 = {};
    function G2(t, l, e, a) {
        switch (l) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var n = null
              , u = null
              , i = null
              , c = null
              , r = null
              , y = null
              , S = null;
            for (p in e) {
                var E = e[p];
                if (e.hasOwnProperty(p) && E != null)
                    switch (p) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        r = E;
                    default:
                        a.hasOwnProperty(p) || Tt(t, l, p, null, a, E)
                    }
            }
            for (var m in a) {
                var p = a[m];
                if (E = e[m],
                a.hasOwnProperty(m) && (p != null || E != null))
                    switch (m) {
                    case "type":
                        p !== E && (ht = !0),
                        u = p;
                        break;
                    case "name":
                        p !== E && (ht = !0),
                        n = p;
                        break;
                    case "checked":
                        p !== E && (ht = !0),
                        y = p;
                        break;
                    case "defaultChecked":
                        p !== E && (ht = !0),
                        S = p;
                        break;
                    case "value":
                        p !== E && (ht = !0),
                        i = p;
                        break;
                    case "defaultValue":
                        p !== E && (ht = !0),
                        c = p;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (p != null)
                            throw Error(h(137, l));
                        break;
                    default:
                        p !== E && Tt(t, l, m, p, a, E)
                    }
            }
            uc(t, i, c, r, y, S, u, n);
            return;
        case "select":
            p = i = c = m = null;
            for (u in e)
                if (r = e[u],
                e.hasOwnProperty(u) && r != null)
                    switch (u) {
                    case "value":
                        break;
                    case "multiple":
                        p = r;
                    default:
                        a.hasOwnProperty(u) || Tt(t, l, u, null, a, r)
                    }
            for (n in a)
                if (u = a[n],
                r = e[n],
                a.hasOwnProperty(n) && (u != null || r != null))
                    switch (n) {
                    case "value":
                        u !== r && (ht = !0),
                        m = u;
                        break;
                    case "defaultValue":
                        u !== r && (ht = !0),
                        c = u;
                        break;
                    case "multiple":
                        u !== r && (ht = !0),
                        i = u;
                    default:
                        u !== r && Tt(t, l, n, u, a, r)
                    }
            l = c,
            e = i,
            a = p,
            m != null ? Aa(t, !!e, m, !1) : !!a != !!e && (l != null ? Aa(t, !!e, l, !0) : Aa(t, !!e, e ? [] : "", !1));
            return;
        case "textarea":
            p = m = null;
            for (c in e)
                if (n = e[c],
                e.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
                    switch (c) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        Tt(t, l, c, null, a, n)
                    }
            for (i in a)
                if (n = a[i],
                u = e[i],
                a.hasOwnProperty(i) && (n != null || u != null))
                    switch (i) {
                    case "value":
                        n !== u && (ht = !0),
                        m = n;
                        break;
                    case "defaultValue":
                        n !== u && (ht = !0),
                        p = n;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (n != null)
                            throw Error(h(91));
                        break;
                    default:
                        n !== u && Tt(t, l, i, n, a, u)
                    }
            rr(t, m, p);
            return;
        case "option":
            for (var _ in e)
                m = e[_],
                e.hasOwnProperty(_) && m != null && !a.hasOwnProperty(_) && (_ === "selected" ? t.selected = !1 : Tt(t, l, _, null, a, m));
            for (r in a)
                m = a[r],
                p = e[r],
                a.hasOwnProperty(r) && m !== p && (m != null || p != null) && (r === "selected" ? (m !== p && (ht = !0),
                t.selected = m && typeof m != "function" && typeof m != "symbol") : Tt(t, l, r, m, a, p));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var U in e)
                m = e[U],
                e.hasOwnProperty(U) && m != null && !a.hasOwnProperty(U) && Tt(t, l, U, null, a, m);
            for (y in a)
                if (m = a[y],
                p = e[y],
                a.hasOwnProperty(y) && m !== p && (m != null || p != null))
                    switch (y) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (m != null)
                            throw Error(h(137, l));
                        break;
                    default:
                        Tt(t, l, y, m, a, p)
                    }
            return;
        default:
            if (cc(l)) {
                for (var lt in e)
                    m = e[lt],
                    e.hasOwnProperty(lt) && m !== void 0 && !a.hasOwnProperty(lt) && io(t, l, lt, void 0, a, m);
                for (S in a)
                    m = a[S],
                    p = e[S],
                    !a.hasOwnProperty(S) || m === p || m === void 0 && p === void 0 || io(t, l, S, m, a, p);
                return
            }
        }
        for (var v in e)
            m = e[v],
            e.hasOwnProperty(v) && m != null && !a.hasOwnProperty(v) && Tt(t, l, v, null, a, m);
        for (E in a)
            m = a[E],
            p = e[E],
            !a.hasOwnProperty(E) || m === p || m == null && p == null || Tt(t, l, E, m, a, p)
    }
    function S0(t) {
        switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function Q2() {
        if (typeof performance.getEntriesByType == "function") {
            for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
                var n = e[a]
                  , u = n.transferSize
                  , i = n.initiatorType
                  , c = n.duration;
                if (u && c && S0(i)) {
                    for (i = 0,
                    c = n.responseEnd,
                    a += 1; a < e.length; a++) {
                        var r = e[a]
                          , y = r.startTime;
                        if (y > c)
                            break;
                        var S = r.transferSize
                          , E = r.initiatorType;
                        S && S0(E) && (r = r.responseEnd,
                        i += S * (r < c ? 1 : (c - y) / (r - y)))
                    }
                    if (--a,
                    l += 8 * (u + i) / (n.duration / 1e3),
                    t++,
                    10 < t)
                        break
                }
            }
            if (0 < t)
                return l / t / 1e6
        }
        return navigator.connection && (t = navigator.connection.downlink,
        typeof t == "number") ? t : 5
    }
    var co = null
      , fo = null;
    function lu(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }
    function b0(t) {
        switch (t) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function T0(t, l) {
        if (t === 0)
            switch (l) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return t === 1 && l === "foreignObject" ? 0 : t
    }
    function E0(t, l, e, a) {
        return e = lu(e).createElement(t),
        e[Wt] = a,
        e[rl] = l,
        tl(e, t, l),
        kt(e),
        e
    }
    function oo(t, l) {
        return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null
    }
    var ro = null;
    function k2() {
        var t = window.event;
        return t && t.type === "popstate" ? t === ro ? !1 : (ro = t,
        !0) : (ro = null,
        !1)
    }
    var so = typeof setTimeout == "function" ? setTimeout : void 0
      , V2 = typeof clearTimeout == "function" ? clearTimeout : void 0
      , x0 = typeof Promise == "function" ? Promise : void 0
      , z0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : so
      , X2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof x0 < "u" ? function(t) {
        return x0.resolve(null).then(t).catch(Z2)
    }
    : so;
    function Z2(t) {
        setTimeout(function() {
            throw t
        })
    }
    function Xe(t) {
        return t === "head"
    }
    function N0(t, l) {
        var e = l
          , a = 0;
        do {
            var n = e.nextSibling;
            if (t.removeChild(e),
            n && n.nodeType === 8)
                if (e = n.data,
                e === "/$" || e === "/&") {
                    if (a === 0) {
                        t.removeChild(n),
                        hn(l);
                        return
                    }
                    a--
                } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
                    a++;
                else if (e === "html")
                    bo(t.ownerDocument.documentElement);
                else if (e === "head") {
                    e = t.ownerDocument.head,
                    bo(e);
                    for (var u = e.firstChild; u; ) {
                        var i = u.nextSibling
                          , c = u.nodeName;
                        u[Sn] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || e.removeChild(u),
                        u = i
                    }
                } else
                    e === "body" && bo(t.ownerDocument.body);
            e = n
        } while (e);
        hn(l)
    }
    function O0(t, l) {
        var e = t;
        t = 0;
        do {
            var a = e.nextSibling;
            if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display,
            e.style.display = "none") : (e.style.display = e._stashedDisplay || "",
            e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue,
            e.nodeValue = "") : e.nodeValue = e._stashedText || ""),
            a && a.nodeType === 8)
                if (e = a.data,
                e === "/$") {
                    if (t === 0)
                        break;
                    t--
                } else
                    e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
            e = a
        } while (e)
    }
    function _0(t, l, e) {
        if (l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l,
        t.style.viewTransitionName = l,
        e != null && (t.style.viewTransitionClass = e),
        e = getComputedStyle(t),
        e.display === "inline") {
            if (l = t.getClientRects(),
            l.length === 1)
                var a = 1;
            else
                for (var n = a = 0; n < l.length; n++) {
                    var u = l[n];
                    0 < u.width && 0 < u.height && a++
                }
            a === 1 && (t = t.style,
            t.display = l.length === 1 ? "inline-block" : "block",
            t.marginTop = "-" + e.paddingTop,
            t.marginBottom = "-" + e.paddingBottom)
        }
    }
    function A0(t, l) {
        t = t.style,
        l = l.style;
        var e = l != null ? l.hasOwnProperty("viewTransitionName") ? l.viewTransitionName : l.hasOwnProperty("view-transition-name") ? l["view-transition-name"] : null : null;
        t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(),
        e = l != null ? l.hasOwnProperty("viewTransitionClass") ? l.viewTransitionClass : l.hasOwnProperty("view-transition-class") ? l["view-transition-class"] : null : null,
        t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(),
        t.display === "inline-block" && (l == null ? t.display = t.margin = "" : (e = l.display,
        t.display = e == null || typeof e == "boolean" ? "" : e,
        e = l.margin,
        e != null ? t.margin = e : (e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"],
        t.marginTop = e == null || typeof e == "boolean" ? "" : e,
        l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"],
        t.marginBottom = l == null || typeof l == "boolean" ? "" : l)))
    }
    function K2(t, l, e) {
        return e = e.ownerDocument.defaultView,
        {
            rect: t,
            abs: l.position === "absolute" || l.position === "fixed",
            clip: l.clipPath !== "none" || l.overflow !== "visible" || l.filter !== "none" || l.mask !== "none" || l.mask !== "none" || l.borderRadius !== "0px",
            view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
        }
    }
    function ho(t) {
        var l = t.getBoundingClientRect()
          , e = getComputedStyle(t);
        return K2(l, e, t)
    }
    function J2(t) {
        return t.documentElement.clientHeight
    }
    function W2(t) {
        this.addEventListener("load", t),
        this.addEventListener("error", t)
    }
    function F2(t, l, e, a, n, u, i, c, r) {
        var y = l.nodeType === 9 ? l : l.ownerDocument;
        try {
            var S = y.startViewTransition({
                update: function() {
                    var m = y.defaultView
                      , p = m.navigation && m.navigation.transition
                      , _ = y.fonts.status;
                    a();
                    var U = [];
                    if (_ === "loaded" && (J2(y),
                    y.fonts.status === "loading" && U.push(y.fonts.ready)),
                    _ = U.length,
                    t !== null)
                        for (var lt = t.suspenseyImages, v = 0, s = 0; s < lt.length; s++) {
                            var g = lt[s];
                            if (!g.complete) {
                                var T = g.getBoundingClientRect();
                                if (0 < T.bottom && 0 < T.right && T.top < m.innerHeight && T.left < m.innerWidth) {
                                    if (v += W0(g),
                                    v > Ri) {
                                        U.length = _;
                                        break
                                    }
                                    g = new Promise(W2.bind(g)),
                                    U.push(g)
                                }
                            }
                        }
                    if (0 < U.length)
                        return m = Promise.race([Promise.all(U), new Promise(function(R) {
                            return setTimeout(R, 500)
                        }
                        )]).then(n, n),
                        (p ? Promise.allSettled([p.finished, m]) : m).then(u, u);
                    if (n(),
                    p)
                        return p.finished.then(u, u);
                    u()
                },
                types: e
            });
            y.__reactViewTransition = S;
            var E = [];
            return S.ready.then(function() {
                for (var m = y.documentElement.getAnimations({
                    subtree: !0
                }), p = 0; p < m.length; p++) {
                    var _ = m[p]
                      , U = _.effect
                      , lt = U.pseudoElement;
                    if (lt != null && lt.startsWith("::view-transition")) {
                        E.push(_),
                        _ = U.getKeyframes();
                        for (var v = lt = void 0, s = !0, g = 0; g < _.length; g++) {
                            var T = _[g]
                              , R = T.width;
                            if (lt === void 0)
                                lt = R;
                            else if (lt !== R) {
                                s = !1;
                                break
                            }
                            if (R = T.height,
                            v === void 0)
                                v = R;
                            else if (v !== R) {
                                s = !1;
                                break
                            }
                            delete T.width,
                            delete T.height,
                            T.transform === "none" && delete T.transform
                        }
                        s && lt !== void 0 && v !== void 0 && (U.setKeyframes(_),
                        s = getComputedStyle(U.target, U.pseudoElement),
                        s.width !== lt || s.height !== v) && (s = _[0],
                        s.width = lt,
                        s.height = v,
                        s = _[_.length - 1],
                        s.width = lt,
                        s.height = v,
                        U.setKeyframes(_))
                    }
                }
                i()
            }, function(m) {
                y.__reactViewTransition === S && (y.__reactViewTransition = null);
                try {
                    typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null),
                    m !== null && r(m)
                } finally {
                    a(),
                    n(),
                    i()
                }
            }),
            S.finished.finally(function() {
                for (var m = 0; m < E.length; m++)
                    E[m].cancel();
                y.__reactViewTransition === S && (y.__reactViewTransition = null),
                c()
            }),
            S
        } catch {
            return a(),
            n(),
            i(),
            null
        }
    }
    function ba(t, l) {
        this._scope = document.documentElement,
        this._selector = "::view-transition-" + t + "(" + l + ")"
    }
    ba.prototype.animate = function(t, l) {
        return l = typeof l == "number" ? {
            duration: l
        } : w({}, l),
        l.pseudoElement = this._selector,
        this._scope.animate(t, l)
    }
    ,
    ba.prototype.getAnimations = function() {
        for (var t = this._scope, l = this._selector, e = t.getAnimations({
            subtree: !0
        }), a = [], n = 0; n < e.length; n++) {
            var u = e[n].effect;
            u !== null && u.target === t && u.pseudoElement === l && a.push(e[n])
        }
        return a
    }
    ,
    ba.prototype.getComputedStyle = function() {
        return getComputedStyle(this._scope, this._selector)
    }
    ;
    function j0(t) {
        return {
            name: t,
            group: new ba("group",t),
            imagePair: new ba("image-pair",t),
            old: new ba("old",t),
            new: new ba("new",t)
        }
    }
    function jl(t) {
        this._fragmentFiber = t,
        this._observers = this._eventListeners = null
    }
    jl.prototype.addEventListener = function(t, l, e) {
        var a = null
          , n = null;
        if (!(e != null && typeof e != "boolean" && (a = e.signal || null,
        a !== null && a.aborted))) {
            this._eventListeners === null && (this._eventListeners = []);
            var u = this._eventListeners;
            if (M0(u, t, l, e) === -1) {
                var i = this
                  , c = l;
                e != null && typeof e != "boolean" && e.once === !0 && (c = function(r) {
                    i.removeEventListener(t, l, e),
                    typeof l == "function" ? l.call(this, r) : l.handleEvent(r)
                }
                ),
                a !== null && (n = i.removeEventListener.bind(i, t, l, e),
                a.addEventListener("abort", n, {
                    once: !0
                }),
                n = a.removeEventListener.bind(a, "abort", n)),
                a = cn(e),
                u.push({
                    type: t,
                    listener: l,
                    optionsOrUseCapture: e,
                    attachedListener: c,
                    cleanup: n
                }),
                b(this._fragmentFiber.child, !1, $2, t, c, a)
            }
            this._eventListeners = u
        }
    }
    ;
    function $2(t, l, e, a) {
        return F(t).addEventListener(l, e, a),
        !1
    }
    jl.prototype.removeEventListener = function(t, l, e) {
        var a = this._eventListeners;
        if (a !== null && (l = M0(a, t, l, e),
        l !== -1)) {
            var n = a[l];
            e = n.attachedListener;
            var u = n.cleanup;
            n = cn(n.optionsOrUseCapture),
            b(this._fragmentFiber.child, !1, I2, t, e, n),
            a.splice(l, 1),
            u !== null && u()
        }
    }
    ;
    function I2(t, l, e, a) {
        return F(t).removeEventListener(l, e, a),
        !1
    }
    function cn(t) {
        return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? {
            capture: t.capture,
            passive: t.passive
        } : t
    }
    function C0(t) {
        return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0")
    }
    function M0(t, l, e, a) {
        if (t.length === 0)
            return -1;
        a = C0(a);
        for (var n = 0; n < t.length; n++) {
            var u = t[n];
            if (u.type === l && u.listener === e && C0(u.optionsOrUseCapture) === a)
                return n
        }
        return -1
    }
    jl.prototype.dispatchEvent = function(t) {
        var l = M(this._fragmentFiber);
        if (l === null)
            return !0;
        l = F(l);
        var e = this._eventListeners;
        if (e !== null && 0 < e.length || !t.bubbles) {
            var a = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
            if (e)
                for (var n = 0; n < e.length; n++) {
                    var u = e[n];
                    a.addEventListener(u.type, u.attachedListener, cn(u.optionsOrUseCapture))
                }
            if (l.appendChild(a),
            t = a.dispatchEvent(t),
            e)
                for (n = 0; n < e.length; n++)
                    u = e[n],
                    a.removeEventListener(u.type, u.attachedListener, cn(u.optionsOrUseCapture));
            return l.removeChild(a),
            t
        }
        return l.dispatchEvent(t)
    }
    ,
    jl.prototype.focus = function(t) {
        b(this._fragmentFiber.child, !0, D0, t, void 0, void 0)
    }
    ;
    function D0(t, l) {
        return t.tag === 6 ? !1 : (t = F(t),
        rm(t, l))
    }
    jl.prototype.focusLast = function(t) {
        var l = [];
        b(this._fragmentFiber.child, !0, mo, l, void 0, void 0);
        for (var e = l.length - 1; 0 <= e && !D0(l[e], t); e--)
            ;
    }
    ;
    function mo(t, l) {
        return l.push(t),
        !1
    }
    jl.prototype.blur = function() {
        var t = M(this._fragmentFiber);
        t !== null && (t = F(t),
        t = lu(t).activeElement,
        t !== null && b(this._fragmentFiber.child, !1, P2, t, void 0, void 0))
    }
    ;
    function P2(t, l) {
        return t.tag === 6 ? !1 : (t = F(t),
        t === l || t.contains(l) ? (l.blur(),
        !0) : !1)
    }
    jl.prototype.observeUsing = function(t) {
        this._observers === null && (this._observers = new Set),
        this._observers.add(t),
        b(this._fragmentFiber.child, !1, tm, t, void 0, void 0)
    }
    ;
    function tm(t, l) {
        return t.tag === 6 || (t = F(t),
        l.observe(t)),
        !1
    }
    jl.prototype.unobserveUsing = function(t) {
        var l = this._observers;
        if (l !== null && l.has(t)) {
            l.delete(t),
            b(this._fragmentFiber.child, !1, lm, t, void 0, void 0);
            for (var e = l = 0; e < Xl.length; e++) {
                var a = Xl[e];
                a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Xl[l++] = a
            }
            Xl.length = l
        }
    }
    ;
    function lm(t, l) {
        return t.tag === 6 || (t = F(t),
        l.unobserve(t)),
        !1
    }
    var Xl = []
      , vo = !1;
    function em(t, l, e) {
        Xl.push({
            fragmentInstance: t,
            observer: l,
            instance: e
        }),
        vo || (vo = !0,
        sm(function() {
            vo = !1;
            var a = Xl;
            Xl = [];
            for (var n = 0; n < a.length; n++) {
                var u = a[n];
                u.observer.unobserve(u.instance)
            }
        }))
    }
    jl.prototype.getClientRects = function() {
        var t = [];
        return b(this._fragmentFiber.child, !1, am, t, void 0, void 0),
        t
    }
    ;
    function am(t, l) {
        if (t.tag === 6) {
            t = t.stateNode;
            var e = t.ownerDocument.createRange();
            e.selectNodeContents(t),
            l.push.apply(l, e.getClientRects())
        } else
            t = F(t),
            l.push.apply(l, t.getClientRects());
        return !1
    }
    jl.prototype.getRootNode = function(t) {
        var l = M(this._fragmentFiber);
        return l === null ? this : F(l).getRootNode(t)
    }
    ,
    jl.prototype.compareDocumentPosition = function(t) {
        var l = M(this._fragmentFiber);
        if (l === null)
            return Node.DOCUMENT_POSITION_DISCONNECTED;
        var e = [];
        b(this._fragmentFiber.child, !1, mo, e, void 0, void 0);
        var a = F(l);
        if (e.length === 0) {
            if (e = a,
            I(this._fragmentFiber)) {
                t: {
                    for (l = this._fragmentFiber.return; l !== null; ) {
                        if (l.tag === 4) {
                            l = l.stateNode.containerInfo;
                            break t
                        }
                        if (l.tag === 3 || l.tag === 5 || l.tag === 27)
                            break;
                        l = l.return
                    }
                    l = null
                }
                l != null && (e = l)
            }
            l = this._fragmentFiber;
            var n = a = e.compareDocumentPosition(t);
            return e === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = Ct(l)[1],
            e === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = F(e).compareDocumentPosition(t),
            n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)),
            n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
        }
        l = F(e[0]),
        n = F(e[e.length - 1]);
        var u = I(this._fragmentFiber) ? l.parentElement : a;
        if (u == null)
            return Node.DOCUMENT_POSITION_DISCONNECTED;
        a = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY,
        u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
        var i = l.compareDocumentPosition(t)
          , c = n.compareDocumentPosition(t)
          , r = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return c = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING,
        l = a && l === t || u && n === t || r || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && l === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i,
        l & Node.DOCUMENT_POSITION_DISCONNECTED || l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || nm(l, this._fragmentFiber, e[0], e[e.length - 1], t) ? l : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
    }
    ;
    function nm(t, l, e, a, n) {
        var u = Pe(n);
        if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
            if (e = !!u)
                t: {
                    for (; u !== null; ) {
                        if (u.tag === 7 && (u === l || u.alternate === l)) {
                            e = !0;
                            break t
                        }
                        u = u.return
                    }
                    e = !1
                }
            return e
        }
        if (t & Node.DOCUMENT_POSITION_CONTAINS) {
            if (u === null)
                return u = n.ownerDocument,
                n === u || n === u.documentElement || n === u.body;
            t: {
                for (u = l,
                l = M(l); u !== null; ) {
                    if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== l && u.alternate !== l)) {
                        u = !0;
                        break t
                    }
                    u = u.return
                }
                u = !1
            }
            return u
        }
        return t & Node.DOCUMENT_POSITION_PRECEDING ? ((l = !!u) && !(l = u === e) && (l = P(e, u, nt),
        l === null ? l = !1 : (b(l, !0, fl, u, e),
        u = yt,
        yt = null,
        l = u !== null)),
        l) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((l = !!u) && !(l = u === a) && (l = P(a, u, nt),
        l === null ? l = !1 : (b(l, !0, ol, u, a),
        u = yt,
        Mt = yt = null,
        l = u !== null)),
        l) : !1
    }
    function R0(t, l) {
        var e = t.ownerDocument.createRange();
        e.selectNodeContents(t),
        t = e.getBoundingClientRect(),
        window.scrollTo(window.scrollX + t.left, l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight)
    }
    jl.prototype.scrollIntoView = function(t) {
        if (typeof t == "object")
            throw Error(h(566));
        var l = [];
        b(this._fragmentFiber.child, !1, mo, l, void 0, void 0);
        var e = t !== !1;
        if (l.length === 0) {
            var a = Ct(this._fragmentFiber);
            if (a = e ? a[1] || a[0] || M(this._fragmentFiber) : a[0] || a[1],
            a === null)
                return;
            if (a.tag === 6) {
                t = F(a),
                R0(t, e);
                return
            }
            if (a = F(a),
            a.nodeType !== 9) {
                if (a.nodeType === 11) {
                    e = "host" in a ? a.host : null,
                    e !== null && e.scrollIntoView(t);
                    return
                }
                a.scrollIntoView(t)
            }
        }
        for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length); ) {
            var n = l[a];
            n.tag === 6 ? (n = F(n),
            R0(n, e)) : F(n).scrollIntoView(t),
            a += e ? -1 : 1
        }
    }
    ;
    function um(t, l) {
        return t = F(t),
        U0(t, l),
        !1
    }
    function U0(t, l) {
        t.reactFragments == null && (t.reactFragments = new Set),
        t.reactFragments.add(l)
    }
    function H0(t, l) {
        var e = l._eventListeners;
        if (e !== null)
            for (var a = 0; a < e.length; a++) {
                var n = e[a];
                t.addEventListener(n.type, n.attachedListener, cn(n.optionsOrUseCapture))
            }
        t.nodeType !== 3 && (e = l._observers,
        e !== null && e.forEach(function(u) {
            for (var i = 0, c = 0; c < Xl.length; c++) {
                var r = Xl[c];
                (r.fragmentInstance !== l || r.observer !== u || r.instance !== t) && (Xl[i++] = r)
            }
            Xl.length = i,
            u.observe(t)
        }),
        U0(t, l))
    }
    function im(t, l) {
        var e = l._eventListeners;
        if (e !== null)
            for (var a = 0; a < e.length; a++) {
                var n = e[a];
                t.removeEventListener(n.type, n.attachedListener, cn(n.optionsOrUseCapture))
            }
        t.nodeType !== 3 && (e = l._observers,
        e !== null && e.forEach(function(u) {
            typeof u.rootMargin == "string" ? em(l, u, t) : u.unobserve(t)
        }),
        t.reactFragments != null && t.reactFragments.delete(l))
    }
    function yo(t) {
        var l = t.firstChild;
        for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
            var e = l;
            switch (l = l.nextSibling,
            e.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                yo(e),
                Tu(e);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (e.rel.toLowerCase() === "stylesheet")
                    continue
            }
            t.removeChild(e)
        }
    }
    function cm(t, l, e, a) {
        for (; t.nodeType === 1; ) {
            var n = e;
            if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
                if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
                    break
            } else if (a) {
                if (!t[Sn])
                    switch (l) {
                    case "meta":
                        if (!t.hasAttribute("itemprop"))
                            break;
                        return t;
                    case "link":
                        if (u = t.getAttribute("rel"),
                        u === "stylesheet" && t.hasAttribute("data-precedence"))
                            break;
                        if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                            break;
                        return t;
                    case "style":
                        if (t.hasAttribute("data-precedence"))
                            break;
                        return t;
                    case "script":
                        if (u = t.getAttribute("src"),
                        (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                            break;
                        return t;
                    default:
                        return t
                    }
            } else if (l === "input" && t.type === "hidden") {
                var u = n.name == null ? null : "" + n.name;
                if (n.type === "hidden" && t.getAttribute("name") === u)
                    return t
            } else
                return t;
            if (t = Bl(t.nextSibling),
            t === null)
                break
        }
        return null
    }
    function fm(t, l, e) {
        if (l === "")
            return null;
        for (; t.nodeType !== 3; )
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Bl(t.nextSibling),
            t === null))
                return null;
        return t
    }
    function w0(t, l) {
        for (; t.nodeType !== 8; )
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Bl(t.nextSibling),
            t === null))
                return null;
        return t
    }
    function go(t) {
        return t.data === "$?" || t.data === "$~"
    }
    function po(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading"
    }
    function om(t, l) {
        var e = t.ownerDocument;
        if (t.data === "$~")
            t._reactRetry = l;
        else if (t.data !== "$?" || e.readyState !== "loading")
            l();
        else {
            var a = function() {
                l(),
                e.removeEventListener("DOMContentLoaded", a)
            };
            e.addEventListener("DOMContentLoaded", a),
            t._reactRetry = a
        }
    }
    function Bl(t) {
        for (; t != null; t = t.nextSibling) {
            var l = t.nodeType;
            if (l === 1 || l === 3)
                break;
            if (l === 8) {
                if (l = t.data,
                l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
                    break;
                if (l === "/$" || l === "/&")
                    return null
            }
        }
        return t
    }
    var So = null;
    function B0(t) {
        t = t.nextSibling;
        for (var l = 0; t; ) {
            if (t.nodeType === 8) {
                var e = t.data;
                if (e === "/$" || e === "/&") {
                    if (l === 0)
                        return Bl(t.nextSibling);
                    l--
                } else
                    e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++
            }
            t = t.nextSibling
        }
        return null
    }
    function L0(t) {
        t = t.previousSibling;
        for (var l = 0; t; ) {
            if (t.nodeType === 8) {
                var e = t.data;
                if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
                    if (l === 0)
                        return t;
                    l--
                } else
                    e !== "/$" && e !== "/&" || l++
            }
            t = t.previousSibling
        }
        return null
    }
    function rm(t, l) {
        function e() {
            a = !0
        }
        if (t.ownerDocument.activeElement === t)
            return !0;
        var a = !1;
        try {
            t.ownerDocument.addEventListener("focus", e, !0),
            (t.focus || HTMLElement.prototype.focus).call(t, l)
        } finally {
            t.ownerDocument.removeEventListener("focus", e, !0)
        }
        return a
    }
    function sm(t) {
        z0(function() {
            z0(function(l) {
                return t(l)
            })
        })
    }
    function q0(t, l, e) {
        switch (l = lu(e),
        t) {
        case "html":
            if (t = l.documentElement,
            !t)
                throw Error(h(452));
            return t;
        case "head":
            if (t = l.head,
            !t)
                throw Error(h(453));
            return t;
        case "body":
            if (t = l.body,
            !t)
                throw Error(h(454));
            return t;
        default:
            throw Error(h(451))
        }
    }
    function Y0(t, l, e) {
        for (var a in e) {
            var n = e[a];
            e.hasOwnProperty(a) && n != null && Tt(t, l, a, null, Y2, n)
        }
        e.dangerouslySetInnerHTML != null && (t.textContent = ""),
        t.onclick === Jl && (t.onclick = null),
        Tu(t)
    }
    function bo(t) {
        for (var l = t.attributes; l.length; )
            t.removeAttributeNode(l[0]);
        Tu(t)
    }
    var Ll = new Map
      , G0 = new Set;
    function eu(t) {
        if (typeof t.getRootNode == "function") {
            var l = t.getRootNode();
            if (l.nodeType === 9 || l.nodeType === 11)
                return l
        }
        return t.nodeType === 9 ? t : t.ownerDocument
    }
    var Te = J.d;
    J.d = {
        f: dm,
        r: hm,
        D: mm,
        C: vm,
        L: ym,
        m: gm,
        X: Sm,
        S: pm,
        M: bm
    };
    function dm() {
        var t = Te.f()
          , l = zi();
        return t || l
    }
    function hm(t) {
        var l = Na(t);
        l !== null && l.tag === 5 && l.type === "form" ? ks(l) : Te.r(t)
    }
    var fn = typeof document > "u" ? null : document;
    function Q0(t, l, e) {
        var a = fn;
        if (a && typeof l == "string" && l) {
            var n = Cl(l);
            n = 'link[rel="' + t + '"][href="' + n + '"]',
            typeof e == "string" && (n += '[crossorigin="' + e + '"]'),
            G0.has(n) || (G0.add(n),
            t = {
                rel: t,
                crossOrigin: e,
                href: l
            },
            a.querySelector(n) === null && (l = a.createElement("link"),
            tl(l, "link", t),
            kt(l),
            a.head.appendChild(l)))
        }
    }
    function mm(t) {
        Te.D(t),
        Q0("dns-prefetch", t, null)
    }
    function vm(t, l) {
        Te.C(t, l),
        Q0("preconnect", t, l)
    }
    function ym(t, l, e) {
        Te.L(t, l, e);
        var a = fn;
        if (a && t && l) {
            var n = 'link[rel="preload"][as="' + Cl(l) + '"]';
            l === "image" && e && e.imageSrcSet ? (n += '[imagesrcset="' + Cl(e.imageSrcSet) + '"]',
            typeof e.imageSizes == "string" && (n += '[imagesizes="' + Cl(e.imageSizes) + '"]')) : n += '[href="' + Cl(t) + '"]';
            var u = n;
            switch (l) {
            case "style":
                u = on(t);
                break;
            case "script":
                u = rn(t)
            }
            if (!(Ll.has(u) || (t = w({
                rel: "preload",
                href: l === "image" && e && e.imageSrcSet ? void 0 : t,
                as: l
            }, e),
            Ll.set(u, t),
            a.querySelector(n) !== null || l === "style" && a.querySelector(au(u)) || l === "script" && a.querySelector(nu(u))))) {
                var i = a.createElement("link");
                tl(i, "link", t),
                l === "style" && (i[bu] = !0,
                i.onload = i.onerror = function() {
                    lr(i)
                }
                ),
                kt(i),
                a.head.appendChild(i)
            }
        }
    }
    function gm(t, l) {
        Te.m(t, l);
        var e = fn;
        if (e && t) {
            var a = l && typeof l.as == "string" ? l.as : "script"
              , n = 'link[rel="modulepreload"][as="' + Cl(a) + '"][href="' + Cl(t) + '"]'
              , u = n;
            switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                u = rn(t)
            }
            if (!Ll.has(u) && (t = w({
                rel: "modulepreload",
                href: t
            }, l),
            Ll.set(u, t),
            e.querySelector(n) === null)) {
                switch (a) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (e.querySelector(nu(u)))
                        return
                }
                a = e.createElement("link"),
                tl(a, "link", t),
                kt(a),
                e.head.appendChild(a)
            }
        }
    }
    function pm(t, l, e) {
        Te.S(t, l, e);
        var a = fn;
        if (a && t) {
            var n = Oa(a).hoistableStyles
              , u = on(t);
            l = l || "default";
            var i = n.get(u);
            if (!i) {
                var c = {
                    loading: 0,
                    preload: null
                };
                if (i = a.querySelector(au(u)))
                    c.loading = 5;
                else {
                    t = w({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": l
                    }, e),
                    (e = Ll.get(u)) && To(t, e);
                    var r = i = a.createElement("link");
                    kt(r),
                    tl(r, "link", t),
                    r._p = new Promise(function(y, S) {
                        r.onload = y,
                        r.onerror = S
                    }
                    ),
                    r.addEventListener("load", function() {
                        c.loading |= 1
                    }),
                    r.addEventListener("error", function() {
                        c.loading |= 2
                    }),
                    c.loading |= 4,
                    Mi(i, l, a)
                }
                i = {
                    type: "stylesheet",
                    instance: i,
                    count: 1,
                    state: c
                },
                n.set(u, i)
            }
        }
    }
    function Sm(t, l) {
        Te.X(t, l);
        var e = fn;
        if (e && t) {
            var a = Oa(e).hoistableScripts
              , n = rn(t)
              , u = a.get(n);
            u || (u = e.querySelector(nu(n)),
            u || (t = w({
                src: t,
                async: !0
            }, l),
            (l = Ll.get(n)) && Eo(t, l),
            u = e.createElement("script"),
            kt(u),
            tl(u, "link", t),
            e.head.appendChild(u)),
            u = {
                type: "script",
                instance: u,
                count: 1,
                state: null
            },
            a.set(n, u))
        }
    }
    function bm(t, l) {
        Te.M(t, l);
        var e = fn;
        if (e && t) {
            var a = Oa(e).hoistableScripts
              , n = rn(t)
              , u = a.get(n);
            u || (u = e.querySelector(nu(n)),
            u || (t = w({
                src: t,
                async: !0,
                type: "module"
            }, l),
            (l = Ll.get(n)) && Eo(t, l),
            u = e.createElement("script"),
            kt(u),
            tl(u, "link", t),
            e.head.appendChild(u)),
            u = {
                type: "script",
                instance: u,
                count: 1,
                state: null
            },
            a.set(n, u))
        }
    }
    function k0(t, l, e, a) {
        var n = (n = Ee.current) ? eu(n) : null;
        if (!n)
            throw Error(h(446));
        switch (t) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof e.precedence == "string" && typeof e.href == "string" ? (e = on(e.href),
            l = Oa(n).hoistableStyles,
            a = l.get(e),
            a || (a = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            l.set(e, a)),
            a) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
                t = on(e.href);
                var u = Oa(n).hoistableStyles
                  , i = u.get(t);
                if (i || (n = n.ownerDocument || n,
                i = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                u.set(t, i),
                (u = n.querySelector(au(t))) ? u._p || (i.instance = u,
                i.state.loading = 5) : (u = Ll.get(t),
                u || (u = {
                    rel: "preload",
                    as: "style",
                    href: e.href,
                    crossOrigin: e.crossOrigin,
                    integrity: e.integrity,
                    media: e.media,
                    hrefLang: e.hrefLang,
                    referrerPolicy: e.referrerPolicy
                },
                Ll.set(t, u)),
                Tm(n, t, u, i.state))),
                l && a === null)
                    throw Error(h(528, ""));
                return i
            }
            if (l && a !== null)
                throw Error(h(529, ""));
            return null;
        case "script":
            return l = e.async,
            e = e.src,
            typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (e = rn(e),
            l = Oa(n).hoistableScripts,
            a = l.get(e),
            a || (a = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            l.set(e, a)),
            a) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(h(444, t))
        }
    }
    function on(t) {
        return 'href="' + Cl(t) + '"'
    }
    function au(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }
    function V0(t) {
        return w({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }
    function Tm(t, l, e, a) {
        if (l = t.querySelector('link[rel="preload"][as="style"][' + l + "]")) {
            if (l[bu] !== !0) {
                a.loading = 1;
                return
            }
        } else
            l = t.createElement("link"),
            l[bu] = !0,
            l.onload = l.onerror = lr.bind(null, l),
            tl(l, "link", e),
            kt(l),
            t.head.appendChild(l);
        a.preload = l,
        l.addEventListener("load", function() {
            return a.loading |= 1
        }),
        l.addEventListener("error", function() {
            return a.loading |= 2
        })
    }
    function rn(t) {
        return '[src="' + Cl(t) + '"]'
    }
    function nu(t) {
        return "script[async]" + t
    }
    function X0(t, l, e) {
        if (l.count++,
        l.instance === null)
            switch (l.type) {
            case "style":
                var a = t.querySelector('style[data-href~="' + Cl(e.href) + '"]');
                if (a)
                    return l.instance = a,
                    kt(a),
                    a;
                var n = w({}, e, {
                    "data-href": e.href,
                    "data-precedence": e.precedence,
                    href: null,
                    precedence: null
                });
                return a = (t.ownerDocument || t).createElement("style"),
                kt(a),
                tl(a, "style", n),
                Mi(a, e.precedence, t),
                l.instance = a;
            case "stylesheet":
                n = on(e.href);
                var u = t.querySelector(au(n));
                if (u)
                    return l.state.loading |= 4,
                    l.instance = u,
                    kt(u),
                    u;
                a = V0(e),
                (n = Ll.get(n)) && To(a, n),
                u = (t.ownerDocument || t).createElement("link"),
                kt(u);
                var i = u;
                return i._p = new Promise(function(c, r) {
                    i.onload = c,
                    i.onerror = r
                }
                ),
                tl(u, "link", a),
                l.state.loading |= 4,
                Mi(u, e.precedence, t),
                l.instance = u;
            case "script":
                return u = rn(e.src),
                (n = t.querySelector(nu(u))) ? (l.instance = n,
                kt(n),
                n) : (a = e,
                (n = Ll.get(u)) && (a = w({}, e),
                Eo(a, n)),
                t = t.ownerDocument || t,
                n = t.createElement("script"),
                kt(n),
                tl(n, "link", a),
                t.head.appendChild(n),
                l.instance = n);
            case "void":
                return null;
            default:
                throw Error(h(443, l.type))
            }
        else
            l.type === "stylesheet" && (l.state.loading & 4) === 0 && (a = l.instance,
            l.state.loading |= 4,
            Mi(a, e.precedence, t));
        return l.instance
    }
    function Mi(t, l, e) {
        for (var a = e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
            var c = a[i];
            if (c.dataset.precedence === l)
                u = c;
            else if (u !== n)
                break
        }
        u ? u.parentNode.insertBefore(t, u.nextSibling) : (l = e.nodeType === 9 ? e.head : e,
        l.insertBefore(t, l.firstChild))
    }
    function To(t, l) {
        t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
        t.title == null && (t.title = l.title)
    }
    function Eo(t, l) {
        t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
        t.integrity == null && (t.integrity = l.integrity)
    }
    var Di = null;
    function Z0(t, l, e) {
        if (Di === null) {
            var a = new Map
              , n = Di = new Map;
            n.set(e, a)
        } else
            n = Di,
            a = n.get(e),
            a || (a = new Map,
            n.set(e, a));
        if (a.has(t))
            return a;
        for (a.set(t, null),
        e = e.getElementsByTagName(t),
        n = 0; n < e.length; n++) {
            var u = e[n];
            if (!(u[Sn] || u[Wt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
                var i = u.getAttribute(l) || "";
                i = t + i;
                var c = a.get(i);
                c ? c.push(u) : a.set(i, [u])
            }
        }
        return a
    }
    function xo(t, l, e) {
        t = t.ownerDocument || t,
        t.head.insertBefore(e, l === "title" ? t.querySelector("head > title") : null)
    }
    function Em(t, l, e) {
        if (e === 1 || l.itemProp != null)
            return !1;
        switch (t) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
                break;
            return !0;
        case "link":
            if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
                break;
            return l.rel === "stylesheet" ? (t = l.disabled,
            typeof l.precedence == "string" && t == null) : !0;
        case "script":
            if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
                return !0
        }
        return !1
    }
    function K0(t, l) {
        return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy"
    }
    function J0(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }
    function W0(t) {
        return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25
    }
    function F0(t, l) {
        typeof l.decode == "function" && (t.imgCount++,
        l.complete || (t.imgBytes += W0(l),
        t.suspenseyImages.push(l)),
        t = Nm.bind(t),
        l.decode().then(t, t))
    }
    function xm(t, l, e, a) {
        if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
            if (e.instance === null) {
                var n = on(a.href)
                  , u = l.querySelector(au(n));
                if (u) {
                    l = u._p,
                    l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++,
                    t = uu.bind(t),
                    l.then(t, t)),
                    e.state.loading |= 4,
                    e.instance = u,
                    kt(u);
                    return
                }
                u = l.ownerDocument || l,
                a = V0(a),
                (n = Ll.get(n)) && To(a, n),
                u = u.createElement("link"),
                kt(u);
                var i = u;
                i._p = new Promise(function(c, r) {
                    i.onload = c,
                    i.onerror = r
                }
                ),
                tl(u, "link", a),
                e.instance = u
            }
            t.stylesheets === null && (t.stylesheets = new Map),
            t.stylesheets.set(e, l),
            (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++,
            e = uu.bind(t),
            l.addEventListener("load", e),
            l.addEventListener("error", e))
        }
    }
    var Ri = 0;
    function zm(t, l) {
        return t.stylesheets && t.count === 0 && Hi(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount ? function(e) {
            var a = setTimeout(function() {
                if (t.stylesheets && Hi(t, t.stylesheets),
                t.unsuspend) {
                    var u = t.unsuspend;
                    t.unsuspend = null,
                    u()
                }
            }, 6e4 + l);
            0 < t.imgBytes && Ri === 0 && (Ri = 62500 * Q2());
            var n = setTimeout(function() {
                if (t.waitingForImages = !1,
                t.count === 0 && (t.stylesheets && Hi(t, t.stylesheets),
                t.unsuspend)) {
                    var u = t.unsuspend;
                    t.unsuspend = null,
                    u()
                }
            }, (t.imgBytes > Ri ? 50 : 800) + l);
            return t.unsuspend = e,
            function() {
                t.unsuspend = null,
                clearTimeout(a),
                clearTimeout(n)
            }
        }
        : null
    }
    function $0(t) {
        if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
            if (t.stylesheets)
                Hi(t, t.stylesheets);
            else if (t.unsuspend) {
                var l = t.unsuspend;
                t.unsuspend = null,
                l()
            }
        }
    }
    function uu() {
        this.count--,
        $0(this)
    }
    function Nm() {
        this.imgCount--,
        $0(this)
    }
    var Ui = null;
    function Hi(t, l) {
        t.stylesheets = null,
        t.unsuspend !== null && (t.count++,
        Ui = new Map,
        l.forEach(Om, t),
        Ui = null,
        uu.call(t))
    }
    function Om(t, l) {
        if (!(l.state.loading & 4)) {
            var e = Ui.get(t);
            if (e)
                var a = e.get(null);
            else {
                e = new Map,
                Ui.set(t, e);
                for (var n = t.querySelectorAll("link[data-precedence],style[data-precedence]"), u = 0; u < n.length; u++) {
                    var i = n[u];
                    (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i),
                    a = i)
                }
                a && e.set(null, a)
            }
            n = l.instance,
            i = n.getAttribute("data-precedence"),
            u = e.get(i) || a,
            u === a && e.set(null, n),
            e.set(i, n),
            this.count++,
            a = uu.bind(this),
            n.addEventListener("load", a),
            n.addEventListener("error", a),
            u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t,
            t.insertBefore(n, t.firstChild)),
            l.state.loading |= 4
        }
    }
    var sn = {
        $$typeof: Et,
        Provider: null,
        Consumer: null,
        _currentValue: ie,
        _currentValue2: ie,
        _threadCount: 0
    };
    function _m(t, l, e, a, n, u, i, c, r) {
        this.tag = 1,
        this.containerInfo = t,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = lc(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = lc(0),
        this.hiddenUpdates = lc(null),
        this.identifierPrefix = a,
        this.onUncaughtError = n,
        this.onCaughtError = u,
        this.onRecoverableError = i,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = r,
        this.transitionTypes = null,
        this.incompleteTransitions = new Map
    }
    function I0(t, l, e, a, n, u, i, c, r, y, S, E) {
        return t = new _m(t,l,e,i,r,y,S,E,c),
        l = 1,
        u === !0 && (l |= 24),
        u = sl(3, null, null, l),
        t.current = u,
        u.stateNode = t,
        l = wc(),
        l.refCount++,
        t.pooledCache = l,
        l.refCount++,
        u.memoizedState = {
            element: a,
            isDehydrated: e,
            cache: l
        },
        Yc(u),
        t
    }
    function P0(t) {
        return t ? (t = wa,
        t) : wa
    }
    function th(t, l, e, a, n, u) {
        n = P0(n),
        a.context === null ? a.context = n : a.pendingContext = n,
        a = Re(l),
        a.payload = {
            element: e
        },
        u = u === void 0 ? null : u,
        u !== null && (a.callback = u),
        e = Ue(t, a, l),
        e !== null && (vl(e, t, l),
        wn(e, t, l))
    }
    function lh(t, l) {
        if (t = t.memoizedState,
        t !== null && t.dehydrated !== null) {
            var e = t.retryLane;
            t.retryLane = e !== 0 && e < l ? e : l
        }
    }
    function zo(t, l) {
        lh(t, l),
        (t = t.alternate) && lh(t, l)
    }
    function eh(t) {
        if (t.tag === 13 || t.tag === 31) {
            var l = aa(t, 67108864);
            l !== null && vl(l, t, 67108864),
            zo(t, 67108864)
        }
    }
    function ah(t) {
        if (t.tag === 13 || t.tag === 31) {
            var l = Al();
            l = ec(l);
            var e = aa(t, l);
            e !== null && vl(e, t, l),
            zo(t, l)
        }
    }
    var dn = !0;
    function Am(t, l, e, a) {
        var n = B.T;
        B.T = null;
        var u = J.p;
        try {
            J.p = 2,
            No(t, l, e, a)
        } finally {
            J.p = u,
            B.T = n
        }
    }
    function jm(t, l, e, a) {
        var n = B.T;
        B.T = null;
        var u = J.p;
        try {
            J.p = 8,
            No(t, l, e, a)
        } finally {
            J.p = u,
            B.T = n
        }
    }
    function No(t, l, e, a) {
        if (dn) {
            var n = Oo(a);
            if (n === null)
                uo(t, l, a, wi, e),
                uh(t, a);
            else if (Mm(n, t, l, e, a))
                a.stopPropagation();
            else if (uh(t, a),
            l & 4 && -1 < Cm.indexOf(t)) {
                for (; n !== null; ) {
                    var u = Na(n);
                    if (u !== null)
                        switch (u.tag) {
                        case 3:
                            if (u = u.stateNode,
                            u.current.memoizedState.isDehydrated) {
                                var i = Ie(u.pendingLanes);
                                if (i !== 0) {
                                    var c = u;
                                    for (c.pendingLanes |= 2,
                                    c.entangledLanes |= 2; i; ) {
                                        var r = 1 << 31 - Tl(i);
                                        c.entanglements[1] |= r,
                                        i &= ~r
                                    }
                                    ne(u),
                                    (vt & 6) === 0 && (Ti = Sl() + 500,
                                    In(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            c = aa(u, 2),
                            c !== null && vl(c, u, 2),
                            zi(),
                            zo(u, 2)
                        }
                    if (u = Oo(a),
                    u === null && uo(t, l, a, wi, e),
                    u === n)
                        break;
                    n = u
                }
                n !== null && a.stopPropagation()
            } else
                uo(t, l, a, null, e)
        }
    }
    function Oo(t) {
        return t = oc(t),
        _o(t)
    }
    var wi = null;
    function _o(t) {
        if (wi = null,
        t = Pe(t),
        t !== null) {
            var l = O(t);
            if (l === null)
                t = null;
            else {
                var e = l.tag;
                if (e === 13) {
                    if (t = H(l),
                    t !== null)
                        return t;
                    t = null
                } else if (e === 31) {
                    if (t = K(l),
                    t !== null)
                        return t;
                    t = null
                } else if (e === 3) {
                    if (l.stateNode.current.memoizedState.isDehydrated)
                        return l.tag === 3 ? l.stateNode.containerInfo : null;
                    t = null
                } else
                    l !== t && (t = null)
            }
        }
        return wi = t,
        null
    }
    function nh(t) {
        switch (t) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch (Qh()) {
            case ko:
                return 2;
            case Vo:
                return 8;
            case vu:
            case kh:
                return 32;
            case Xo:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var Ao = !1
      , Ze = null
      , Ke = null
      , Je = null
      , iu = new Map
      , cu = new Map
      , We = []
      , Cm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function uh(t, l) {
        switch (t) {
        case "focusin":
        case "focusout":
            Ze = null;
            break;
        case "dragenter":
        case "dragleave":
            Ke = null;
            break;
        case "mouseover":
        case "mouseout":
            Je = null;
            break;
        case "pointerover":
        case "pointerout":
            iu.delete(l.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            cu.delete(l.pointerId)
        }
    }
    function fu(t, l, e, a, n, u) {
        return t === null || t.nativeEvent !== u ? (t = {
            blockedOn: l,
            domEventName: e,
            eventSystemFlags: a,
            nativeEvent: u,
            targetContainers: [n]
        },
        l !== null && (l = Na(l),
        l !== null && eh(l)),
        t) : (t.eventSystemFlags |= a,
        l = t.targetContainers,
        n !== null && l.indexOf(n) === -1 && l.push(n),
        t)
    }
    function Mm(t, l, e, a, n) {
        switch (l) {
        case "focusin":
            return Ze = fu(Ze, t, l, e, a, n),
            !0;
        case "dragenter":
            return Ke = fu(Ke, t, l, e, a, n),
            !0;
        case "mouseover":
            return Je = fu(Je, t, l, e, a, n),
            !0;
        case "pointerover":
            var u = n.pointerId;
            return iu.set(u, fu(iu.get(u) || null, t, l, e, a, n)),
            !0;
        case "gotpointercapture":
            return u = n.pointerId,
            cu.set(u, fu(cu.get(u) || null, t, l, e, a, n)),
            !0
        }
        return !1
    }
    function ih(t) {
        var l = Pe(t.target);
        if (l !== null) {
            var e = O(l);
            if (e !== null) {
                if (l = e.tag,
                l === 13) {
                    if (l = H(e),
                    l !== null) {
                        t.blockedOn = l,
                        Io(t.priority, function() {
                            ah(e)
                        });
                        return
                    }
                } else if (l === 31) {
                    if (l = K(e),
                    l !== null) {
                        t.blockedOn = l,
                        Io(t.priority, function() {
                            ah(e)
                        });
                        return
                    }
                } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }
    function Bi(t) {
        if (t.blockedOn !== null)
            return !1;
        for (var l = t.targetContainers; 0 < l.length; ) {
            var e = Oo(t.nativeEvent);
            if (e === null) {
                e = t.nativeEvent;
                var a = new e.constructor(e.type,e);
                fc = a,
                e.target.dispatchEvent(a),
                fc = null
            } else
                return l = Na(e),
                l !== null && eh(l),
                t.blockedOn = e,
                !1;
            l.shift()
        }
        return !0
    }
    function ch(t, l, e) {
        Bi(t) && e.delete(l)
    }
    function Dm() {
        Ao = !1,
        Ze !== null && Bi(Ze) && (Ze = null),
        Ke !== null && Bi(Ke) && (Ke = null),
        Je !== null && Bi(Je) && (Je = null),
        iu.forEach(ch),
        cu.forEach(ch)
    }
    function Li(t, l) {
        t.blockedOn === l && (t.blockedOn = null,
        Ao || (Ao = !0,
        f.unstable_scheduleCallback(f.unstable_NormalPriority, Dm)))
    }
    var qi = null;
    function fh(t) {
        qi !== t && (qi = t,
        f.unstable_scheduleCallback(f.unstable_NormalPriority, function() {
            qi === t && (qi = null);
            for (var l = 0; l < t.length; l += 3) {
                var e = t[l]
                  , a = t[l + 1]
                  , n = t[l + 2];
                if (typeof a != "function") {
                    if (_o(a || e) === null)
                        continue;
                    break
                }
                var u = Na(e);
                u !== null && (t.splice(l, 3),
                l -= 3,
                ff(u, {
                    pending: !0,
                    data: n,
                    method: e.method,
                    action: a
                }, a, n))
            }
        }))
    }
    function hn(t) {
        function l(r) {
            return Li(r, t)
        }
        Ze !== null && Li(Ze, t),
        Ke !== null && Li(Ke, t),
        Je !== null && Li(Je, t),
        iu.forEach(l),
        cu.forEach(l);
        for (var e = 0; e < We.length; e++) {
            var a = We[e];
            a.blockedOn === t && (a.blockedOn = null)
        }
        for (; 0 < We.length && (e = We[0],
        e.blockedOn === null); )
            ih(e),
            e.blockedOn === null && We.shift();
        if (e = (t.ownerDocument || t).$$reactFormReplay,
        e != null)
            for (a = 0; a < e.length; a += 3) {
                var n = e[a]
                  , u = e[a + 1]
                  , i = n[rl] || null;
                if (typeof u == "function")
                    i || fh(e);
                else if (i) {
                    var c = null;
                    if (u && u.hasAttribute("formAction")) {
                        if (n = u,
                        i = u[rl] || null)
                            c = i.formAction;
                        else if (_o(n) !== null)
                            continue
                    } else
                        c = i.action;
                    typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3),
                    a -= 3),
                    fh(e)
                }
            }
    }
    function oh() {
        function t(u) {
            u.canIntercept && u.info === "react-transition" && u.intercept({
                handler: function() {
                    return new Promise(function(i) {
                        return n = i
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function l() {
            n !== null && (n(),
            n = null),
            a || setTimeout(e, 20)
        }
        function e() {
            if (!a && !navigation.transition) {
                var u = navigation.currentEntry;
                u && u.url != null && navigation.navigate(u.url, {
                    state: u.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var a = !1
              , n = null;
            return navigation.addEventListener("navigate", t),
            navigation.addEventListener("navigatesuccess", l),
            navigation.addEventListener("navigateerror", l),
            setTimeout(e, 100),
            function() {
                a = !0,
                navigation.removeEventListener("navigate", t),
                navigation.removeEventListener("navigatesuccess", l),
                navigation.removeEventListener("navigateerror", l),
                n !== null && (n(),
                n = null)
            }
        }
    }
    function jo(t) {
        this._internalRoot = t
    }
    Yi.prototype.render = jo.prototype.render = function(t) {
        var l = this._internalRoot;
        if (l === null)
            throw Error(h(409));
        var e = l.current
          , a = Al();
        th(e, a, t, l, null, null)
    }
    ,
    Yi.prototype.unmount = jo.prototype.unmount = function() {
        var t = this._internalRoot;
        if (t !== null) {
            this._internalRoot = null;
            var l = t.containerInfo;
            th(t.current, 2, null, t, null, null),
            zi(),
            l[za] = null
        }
    }
    ;
    function Yi(t) {
        this._internalRoot = t
    }
    Yi.prototype.unstable_scheduleHydration = function(t) {
        if (t) {
            var l = $o();
            t = {
                blockedOn: null,
                target: t,
                priority: l
            };
            for (var e = 0; e < We.length && l !== 0 && l < We[e].priority; e++)
                ;
            We.splice(e, 0, t),
            e === 0 && ih(t)
        }
    }
    ;
    var rh = x.version;
    if (rh !== "19.3.1")
        throw Error(h(527, rh, "19.3.1"));
    J.findDOMNode = function(t) {
        var l = t._reactInternals;
        if (l === void 0)
            throw typeof t.render == "function" ? Error(h(188)) : (t = Object.keys(t).join(","),
            Error(h(268, t)));
        return t = V(l),
        t = t !== null ? A(t) : null,
        t = t === null ? null : t.stateNode,
        t
    }
    ;
    var Rm = {
        bundleType: 0,
        version: "19.3.1",
        rendererPackageName: "react-dom",
        currentDispatcherRef: B,
        reconcilerVersion: "19.3.1"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Gi.isDisabled && Gi.supportsFiber)
            try {
                yn = Gi.inject(Rm),
                bl = Gi
            } catch {}
    }
    return ru.createRoot = function(t, l) {
        if (!D(t))
            throw Error(h(299));
        var e = !1
          , a = ""
          , n = Ps
          , u = td
          , i = ld;
        return l != null && (l.unstable_strictMode === !0 && (e = !0),
        l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
        l.onUncaughtError !== void 0 && (n = l.onUncaughtError),
        l.onCaughtError !== void 0 && (u = l.onCaughtError),
        l.onRecoverableError !== void 0 && (i = l.onRecoverableError)),
        l = I0(t, 1, !1, null, null, e, a, null, n, u, i, oh),
        t[za] = l.current,
        no(t),
        new jo(l)
    }
    ,
    ru.hydrateRoot = function(t, l, e) {
        if (!D(t))
            throw Error(h(299));
        var a = !1
          , n = ""
          , u = Ps
          , i = td
          , c = ld
          , r = null;
        return e != null && (e.unstable_strictMode === !0 && (a = !0),
        e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
        e.onUncaughtError !== void 0 && (u = e.onUncaughtError),
        e.onCaughtError !== void 0 && (i = e.onCaughtError),
        e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
        e.formState !== void 0 && (r = e.formState)),
        l = I0(t, 1, !0, l, e ?? null, a, n, r, u, i, c, oh),
        l.context = P0(null),
        e = l.current,
        a = Al(),
        a = ec(a),
        n = Re(a),
        n.callback = null,
        Ue(e, n, a),
        e = a,
        l.current.lanes = e,
        pn(l, e),
        ne(l),
        t[za] = l.current,
        no(t),
        new Yi(l)
    }
    ,
    ru.version = "19.3.1",
    ru
}
var bh;
function Vm() {
    if (bh)
        return Do.exports;
    bh = 1;
    function f() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)
            } catch (x) {
                console.error(x)
            }
    }
    return f(),
    Do.exports = km(),
    Do.exports
}
var Xm = Vm();
const Zm = "modulepreload"
  , Km = function(f) {
    return "/" + f
}
  , Th = {}
  , Jm = function(x, N, h) {
    let D = Promise.resolve();
    if (N && N.length > 0) {
        let Q = function(V) {
            return Promise.all(V.map(A => Promise.resolve(A).then(b => ({
                status: "fulfilled",
                value: b
            }), b => ({
                status: "rejected",
                reason: b
            }))))
        };
        document.getElementsByTagName("link");
        const H = document.querySelector("meta[property=csp-nonce]")
          , K = H?.nonce || H?.getAttribute("nonce");
        D = Q(N.map(V => {
            if (V = Km(V),
            V in Th)
                return;
            Th[V] = !0;
            const A = V.endsWith(".css")
              , b = A ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${V}"]${b}`))
                return;
            const M = document.createElement("link");
            if (M.rel = A ? "stylesheet" : Zm,
            A || (M.as = "script"),
            M.crossOrigin = "",
            M.href = V,
            K && M.setAttribute("nonce", K),
            document.head.appendChild(M),
            A)
                return new Promise( (I, Ct) => {
                    M.addEventListener("load", I),
                    M.addEventListener("error", () => Ct(new Error(`Unable to preload CSS for ${V}`)))
                }
                )
        }
        ))
    }
    function O(H) {
        const K = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (K.payload = H,
        window.dispatchEvent(K),
        !K.defaultPrevented)
            throw H
    }
    return D.then(H => {
        for (const K of H || [])
            K.status === "rejected" && O(K.reason);
        return x().catch(O)
    }
    )
};
var jh = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0
}
  , Eh = Ta.createContext && Ta.createContext(jh)
  , Wm = ["attr", "size", "title"];
function Fm(f, x) {
    if (f == null)
        return {};
    var N, h, D = $m(f, x);
    if (Object.getOwnPropertySymbols) {
        var O = Object.getOwnPropertySymbols(f);
        for (h = 0; h < O.length; h++)
            N = O[h],
            x.indexOf(N) === -1 && {}.propertyIsEnumerable.call(f, N) && (D[N] = f[N])
    }
    return D
}
function $m(f, x) {
    if (f == null)
        return {};
    var N = {};
    for (var h in f)
        if ({}.hasOwnProperty.call(f, h)) {
            if (x.indexOf(h) !== -1)
                continue;
            N[h] = f[h]
        }
    return N
}
function Xi() {
    return Xi = Object.assign ? Object.assign.bind() : function(f) {
        for (var x = 1; x < arguments.length; x++) {
            var N = arguments[x];
            for (var h in N)
                ({}).hasOwnProperty.call(N, h) && (f[h] = N[h])
        }
        return f
    }
    ,
    Xi.apply(null, arguments)
}
function xh(f, x) {
    var N = Object.keys(f);
    if (Object.getOwnPropertySymbols) {
        var h = Object.getOwnPropertySymbols(f);
        x && (h = h.filter(function(D) {
            return Object.getOwnPropertyDescriptor(f, D).enumerable
        })),
        N.push.apply(N, h)
    }
    return N
}
function Zi(f) {
    for (var x = 1; x < arguments.length; x++) {
        var N = arguments[x] != null ? arguments[x] : {};
        x % 2 ? xh(Object(N), !0).forEach(function(h) {
            Im(f, h, N[h])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(f, Object.getOwnPropertyDescriptors(N)) : xh(Object(N)).forEach(function(h) {
            Object.defineProperty(f, h, Object.getOwnPropertyDescriptor(N, h))
        })
    }
    return f
}
function Im(f, x, N) {
    return (x = Pm(x)) in f ? Object.defineProperty(f, x, {
        value: N,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : f[x] = N,
    f
}
function Pm(f) {
    var x = tv(f, "string");
    return typeof x == "symbol" ? x : x + ""
}
function tv(f, x) {
    if (typeof f != "object" || !f)
        return f;
    var N = f[Symbol.toPrimitive];
    if (N !== void 0) {
        var h = N.call(f, x);
        if (typeof h != "object")
            return h;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (x === "string" ? String : Number)(f)
}
function Ch(f) {
    return f && f.map( (x, N) => Ta.createElement(x.tag, Zi({
        key: N
    }, x.attr), Ch(x.child)))
}
function C(f) {
    return x => Ta.createElement(lv, Xi({
        attr: Zi({}, f.attr)
    }, x), Ch(f.child))
}
function lv(f) {
    var x = N => {
        var h = f.attr, D = f.size, O = f.title, H = Fm(f, Wm), K = D || N.size || "1em", Q;
        return N.className && (Q = N.className),
        f.className && (Q = (Q ? Q + " " : "") + f.className),
        Ta.createElement("svg", Xi({
            stroke: "currentColor",
            fill: "currentColor",
            strokeWidth: "0"
        }, N.attr, h, H, {
            className: Q,
            style: Zi(Zi({
                color: f.color || N.color
            }, N.style), f.style),
            height: K,
            width: K,
            xmlns: "http://www.w3.org/2000/svg"
        }), O && Ta.createElement("title", null, O), f.children)
    }
    ;
    return Eh !== void 0 ? Ta.createElement(Eh.Consumer, null, N => x(N)) : x(jh)
}
function wv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polygon",
            attr: {
                points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
            },
            child: []
        }]
    })(f)
}
function Mh(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "18",
                y1: "6",
                x2: "6",
                y2: "18"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "6",
                y1: "6",
                x2: "18",
                y2: "18"
            },
            child: []
        }]
    })(f)
}
function Bv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "circle",
            attr: {
                cx: "12",
                cy: "12",
                r: "10"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "15",
                y1: "9",
                x2: "9",
                y2: "15"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "9",
                y1: "9",
                x2: "15",
                y2: "15"
            },
            child: []
        }]
    })(f)
}
function Lv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M5 12.55a11 11 0 0 1 14.08 0"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M1.42 9a16 16 0 0 1 21.16 0"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M8.53 16.11a6 6 0 0 1 6.95 0"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "20",
                x2: "12.01",
                y2: "20"
            },
            child: []
        }]
    })(f)
}
function qv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polygon",
            attr: {
                points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "23",
                y1: "9",
                x2: "17",
                y2: "15"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "17",
                y1: "9",
                x2: "23",
                y2: "15"
            },
            child: []
        }]
    })(f)
}
function Yv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polygon",
            attr: {
                points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"
            },
            child: []
        }]
    })(f)
}
function Gv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "3 6 5 6 21 6"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "10",
                y1: "11",
                x2: "10",
                y2: "17"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "14",
                y1: "11",
                x2: "14",
                y2: "17"
            },
            child: []
        }]
    })(f)
}
function ev(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "4 17 10 11 4 5"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "19",
                x2: "20",
                y2: "19"
            },
            child: []
        }]
    })(f)
}
function Qv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polygon",
            attr: {
                points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            },
            child: []
        }]
    })(f)
}
function kv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "rect",
            attr: {
                x: "3",
                y: "3",
                width: "18",
                height: "18",
                rx: "2",
                ry: "2"
            },
            child: []
        }]
    })(f)
}
function av(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            },
            child: []
        }]
    })(f)
}
function Vv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "circle",
            attr: {
                cx: "18",
                cy: "5",
                r: "3"
            },
            child: []
        }, {
            tag: "circle",
            attr: {
                cx: "6",
                cy: "12",
                r: "3"
            },
            child: []
        }, {
            tag: "circle",
            attr: {
                cx: "18",
                cy: "19",
                r: "3"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "8.59",
                y1: "13.51",
                x2: "15.42",
                y2: "17.49"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "15.41",
                y1: "6.51",
                x2: "8.59",
                y2: "10.49"
            },
            child: []
        }]
    })(f)
}
function Dh(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "rect",
            attr: {
                x: "2",
                y: "2",
                width: "20",
                height: "8",
                rx: "2",
                ry: "2"
            },
            child: []
        }, {
            tag: "rect",
            attr: {
                x: "2",
                y: "14",
                width: "20",
                height: "8",
                rx: "2",
                ry: "2"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "6",
                y1: "6",
                x2: "6.01",
                y2: "6"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "6",
                y1: "18",
                x2: "6.01",
                y2: "18"
            },
            child: []
        }]
    })(f)
}
function Xv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "circle",
            attr: {
                cx: "11",
                cy: "11",
                r: "8"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "21",
                y1: "21",
                x2: "16.65",
                y2: "16.65"
            },
            child: []
        }]
    })(f)
}
function Zv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "23 4 23 10 17 10"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10"
            },
            child: []
        }]
    })(f)
}
function Kv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "1 4 1 10 7 10"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10"
            },
            child: []
        }]
    })(f)
}
function Jv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "23 4 23 10 17 10"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "1 20 1 14 7 14"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"
            },
            child: []
        }]
    })(f)
}
function Wv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M18.36 6.64a9 9 0 1 1-12.73 0"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "2",
                x2: "12",
                y2: "12"
            },
            child: []
        }]
    })(f)
}
function nv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "12",
                y1: "5",
                x2: "12",
                y2: "19"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "5",
                y1: "12",
                x2: "19",
                y2: "12"
            },
            child: []
        }]
    })(f)
}
function Fv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polygon",
            attr: {
                points: "5 3 19 12 5 21 5 3"
            },
            child: []
        }]
    })(f)
}
function $v(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "16 2 16 8 22 8"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "23",
                y1: "1",
                x2: "16",
                y2: "8"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
            },
            child: []
        }]
    })(f)
}
function Iv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polygon",
            attr: {
                points: "3 11 22 2 13 21 11 13 3 11"
            },
            child: []
        }]
    })(f)
}
function Pv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M9 18V5l12-2v13"
            },
            child: []
        }, {
            tag: "circle",
            attr: {
                cx: "6",
                cy: "18",
                r: "3"
            },
            child: []
        }, {
            tag: "circle",
            attr: {
                cx: "18",
                cy: "16",
                r: "3"
            },
            child: []
        }]
    })(f)
}
function ty(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
            },
            child: []
        }]
    })(f)
}
function Rh(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "rect",
            attr: {
                x: "2",
                y: "3",
                width: "20",
                height: "14",
                rx: "2",
                ry: "2"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "8",
                y1: "21",
                x2: "16",
                y2: "21"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "17",
                x2: "12",
                y2: "21"
            },
            child: []
        }]
    })(f)
}
function ly(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "5",
                y1: "12",
                x2: "19",
                y2: "12"
            },
            child: []
        }]
    })(f)
}
function ey(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"
            },
            child: []
        }]
    })(f)
}
function ay(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "4 14 10 14 10 20"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "20 10 14 10 14 4"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "14",
                y1: "10",
                x2: "21",
                y2: "3"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "3",
                y1: "21",
                x2: "10",
                y2: "14"
            },
            child: []
        }]
    })(f)
}
function ny(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
            },
            child: []
        }]
    })(f)
}
function uv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "3",
                y1: "12",
                x2: "21",
                y2: "12"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "3",
                y1: "6",
                x2: "21",
                y2: "6"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "3",
                y1: "18",
                x2: "21",
                y2: "18"
            },
            child: []
        }]
    })(f)
}
function uy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
            },
            child: []
        }]
    })(f)
}
function iy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "15 3 21 3 21 9"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "9 21 3 21 3 15"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "21",
                y1: "3",
                x2: "14",
                y2: "10"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "3",
                y1: "21",
                x2: "10",
                y2: "14"
            },
            child: []
        }]
    })(f)
}
function iv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
            },
            child: []
        }, {
            tag: "circle",
            attr: {
                cx: "12",
                cy: "10",
                r: "3"
            },
            child: []
        }]
    })(f)
}
function cy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "22,6 12,13 2,6"
            },
            child: []
        }]
    })(f)
}
function fy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "16 17 21 12 16 7"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "21",
                y1: "12",
                x2: "9",
                y2: "12"
            },
            child: []
        }]
    })(f)
}
function oy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "rect",
            attr: {
                x: "3",
                y: "11",
                width: "18",
                height: "11",
                rx: "2",
                ry: "2"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M7 11V7a5 5 0 0 1 10 0v4"
            },
            child: []
        }]
    })(f)
}
function cv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
            },
            child: []
        }, {
            tag: "rect",
            attr: {
                x: "2",
                y: "9",
                width: "4",
                height: "12"
            },
            child: []
        }, {
            tag: "circle",
            attr: {
                cx: "4",
                cy: "4",
                r: "2"
            },
            child: []
        }]
    })(f)
}
function ry(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
            },
            child: []
        }]
    })(f)
}
function fv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polygon",
            attr: {
                points: "12 2 2 7 12 12 22 7 12 2"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "2 17 12 22 22 17"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "2 12 12 17 22 12"
            },
            child: []
        }]
    })(f)
}
function sy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "rect",
            attr: {
                x: "3",
                y: "3",
                width: "18",
                height: "18",
                rx: "2",
                ry: "2"
            },
            child: []
        }, {
            tag: "circle",
            attr: {
                cx: "8.5",
                cy: "8.5",
                r: "1.5"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "21 15 16 10 5 21"
            },
            child: []
        }]
    })(f)
}
function dy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "9 22 9 12 15 12 15 22"
            },
            child: []
        }]
    })(f)
}
function hy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M3 18v-6a9 9 0 0 1 18 0v6"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
            },
            child: []
        }]
    })(f)
}
function my(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "4",
                y1: "9",
                x2: "20",
                y2: "9"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "4",
                y1: "15",
                x2: "20",
                y2: "15"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "10",
                y1: "3",
                x2: "8",
                y2: "21"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "16",
                y1: "3",
                x2: "14",
                y2: "21"
            },
            child: []
        }]
    })(f)
}
function ov(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "circle",
            attr: {
                cx: "12",
                cy: "12",
                r: "10"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "2",
                y1: "12",
                x2: "22",
                y2: "12"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
            },
            child: []
        }]
    })(f)
}
function rv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
            },
            child: []
        }]
    })(f)
}
function vy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
            },
            child: []
        }]
    })(f)
}
function yy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polygon",
            attr: {
                points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"
            },
            child: []
        }]
    })(f)
}
function gy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "13 2 13 9 20 9"
            },
            child: []
        }]
    })(f)
}
function py(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "14 2 14 8 20 8"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "16",
                y1: "13",
                x2: "8",
                y2: "13"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "16",
                y1: "17",
                x2: "8",
                y2: "17"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "10 9 9 9 8 9"
            },
            child: []
        }]
    })(f)
}
function Sy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "15 3 21 3 21 9"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "10",
                y1: "14",
                x2: "21",
                y2: "3"
            },
            child: []
        }]
    })(f)
}
function by(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M12 20h9"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
            },
            child: []
        }]
    })(f)
}
function Ty(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "7 10 12 15 17 10"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "15",
                x2: "12",
                y2: "3"
            },
            child: []
        }]
    })(f)
}
function Ey(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "circle",
            attr: {
                cx: "12",
                cy: "12",
                r: "10"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "22",
                y1: "12",
                x2: "18",
                y2: "12"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "6",
                y1: "12",
                x2: "2",
                y2: "12"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "6",
                x2: "12",
                y2: "2"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "22",
                x2: "12",
                y2: "18"
            },
            child: []
        }]
    })(f)
}
function xy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "9 10 4 15 9 20"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M20 4v7a4 4 0 0 1-4 4H4"
            },
            child: []
        }]
    })(f)
}
function sv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "rect",
            attr: {
                x: "9",
                y: "9",
                width: "13",
                height: "13",
                rx: "2",
                ry: "2"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
            },
            child: []
        }]
    })(f)
}
function dv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "16 18 22 12 16 6"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "8 6 2 12 8 18"
            },
            child: []
        }]
    })(f)
}
function zy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "circle",
            attr: {
                cx: "12",
                cy: "12",
                r: "10"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "12 6 12 12 16 14"
            },
            child: []
        }]
    })(f)
}
function Ny(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "circle",
            attr: {
                cx: "12",
                cy: "12",
                r: "10"
            },
            child: []
        }]
    })(f)
}
function Oy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "9 18 15 12 9 6"
            },
            child: []
        }]
    })(f)
}
function _y(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "15 18 9 12 15 6"
            },
            child: []
        }]
    })(f)
}
function Ay(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "6 9 12 15 18 9"
            },
            child: []
        }]
    })(f)
}
function Uh(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "20 6 9 17 4 12"
            },
            child: []
        }]
    })(f)
}
function jy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "9 11 12 14 22 4"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
            },
            child: []
        }]
    })(f)
}
function Cy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "22 4 12 14.01 9 11.01"
            },
            child: []
        }]
    })(f)
}
function My(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "rect",
            attr: {
                x: "2",
                y: "7",
                width: "20",
                height: "14",
                rx: "2",
                ry: "2"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
            },
            child: []
        }]
    })(f)
}
function hv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
            },
            child: []
        }, {
            tag: "path",
            attr: {
                d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
            },
            child: []
        }]
    })(f)
}
function mv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "circle",
            attr: {
                cx: "12",
                cy: "8",
                r: "7"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88"
            },
            child: []
        }]
    })(f)
}
function vv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "12",
                y1: "19",
                x2: "12",
                y2: "5"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "5 12 12 5 19 12"
            },
            child: []
        }]
    })(f)
}
function mn(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "7",
                y1: "17",
                x2: "17",
                y2: "7"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "7 7 17 7 17 17"
            },
            child: []
        }]
    })(f)
}
function yv(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "5",
                y1: "12",
                x2: "19",
                y2: "12"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "12 5 19 12 12 19"
            },
            child: []
        }]
    })(f)
}
function Dy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "19",
                y1: "12",
                x2: "5",
                y2: "12"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "12 19 5 12 12 5"
            },
            child: []
        }]
    })(f)
}
function Hh(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "line",
            attr: {
                x1: "12",
                y1: "5",
                x2: "12",
                y2: "19"
            },
            child: []
        }, {
            tag: "polyline",
            attr: {
                points: "19 12 12 19 5 12"
            },
            child: []
        }]
    })(f)
}
function Ry(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "9",
                x2: "12",
                y2: "13"
            },
            child: []
        }, {
            tag: "line",
            attr: {
                x1: "12",
                y1: "17",
                x2: "12.01",
                y2: "17"
            },
            child: []
        }]
    })(f)
}
function Uy(f) {
    return C({
        attr: {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        child: [{
            tag: "polyline",
            attr: {
                points: "22 12 18 12 15 21 9 3 6 12 2 12"
            },
            child: []
        }]
    })(f)
}
const Lo = [{
    name: "About",
    href: "#about"
}, {
    name: "Skills",
    href: "#skills"
}, {
    name: "Experience",
    href: "#experience"
}, {
    name: "Projects",
    href: "#projects"
}, {
    name: "Education",
    href: "#education"
}, {
    name: "Contact",
    href: "#contact"
}]
  , yl = {
    name: "John Rey Iglesia",
    email: "johnreyiglesia308@gmail.com",
    location: "Pangasinan, PH",
    github: "https://github.com/Zoulred",
    linkedin: "https://www.linkedin.com/in/iglesia/",
    techdesk: "https://techdesk-mocha.vercel.app/"
}
  , wh = [{
    id: "ip-location-tracker",
    number: "01",
    title: "IP Location Tracker",
    category: "Browser app · Location & device dashboard",
    description: "A browser-based dashboard for viewing location, public IP, network, and device information alongside an interactive map.",
    stack: ["JavaScript", "Browser Geolocation", "Leaflet", "OpenStreetMap", "IP Geolocation"],
    scope: "Personal project · Browser-based",
    image: {
        src: "/assets/Images/project1.png",
        width: 1626,
        height: 1068,
        alt: "IP Location Tracker dashboard showing location, IP, device, and network information"
    },
    problem: "Location, network, and device details are often spread across different tools. This dashboard brings them together with a map and simple controls to retry location detection.",
    approach: "It requests browser geolocation permission when available and falls back to IP-based location when coordinates cannot be obtained. Leaflet and OpenStreetMap display the detected coordinates, while reverse geocoding resolves them to a nearby place. The dashboard also presents browser, device, and network details.",
    decision: "Browser location requires visitor permission. Facebook Login and EmailJS reporting are optional integrations and should only be enabled with a clear privacy notice and user consent.",
    note: "Use only for lawful self-diagnostics or with informed visitor consent. External location services require an internet connection."
}, {
    id: "inventra",
    number: "02",
    title: "Inventra",
    category: "Flutter app · IT asset management",
    description: "A Flutter app for IT asset inventory and support operations. Admins manage employees, devices, assignments, maintenance, reports, and support requests; employees can view assigned devices, report issues, request equipment or maintenance, and track responses.",
    stack: ["Flutter", "Dart", "Supabase", "Supabase Storage", "PDF reports"],
    scope: "Personal project · Android",
    galleryLayout: "slider",
    gallery: [{
        src: "/assets/Images/a1.jpg",
        width: 1220,
        height: 2619,
        alt: "Inventra dashboard with device status counts and recent devices"
    }, {
        src: "/assets/Images/inv1.png",
        width: 1220,
        height: 2619,
        alt: "Inventra screenshot 1"
    }, {
        src: "/assets/Images/inv2.png",
        width: 1220,
        height: 2619,
        alt: "Inventra screenshot 2"
    }, {
        src: "/assets/Images/inv3.png",
        width: 1220,
        height: 2619,
        alt: "Inventra screenshot 3"
    }, {
        src: "/assets/Images/inv4.png",
        width: 1220,
        height: 2619,
        alt: "Inventra screenshot 4"
    }, {
        src: "/assets/Images/inv5.png",
        width: 1220,
        height: 2619,
        alt: "Inventra screenshot 5"
    }, {
        src: "/assets/Images/inv6.png",
        width: 1220,
        height: 2619,
        alt: "Inventra screenshot 6"
    }, {
        src: "/assets/Images/inv7.png",
        width: 1220,
        height: 2619,
        alt: "Inventra screenshot 7"
    }, {
        src: "/assets/Images/inv8.png",
        width: 1220,
        height: 2619,
        alt: "Inventra screenshot 8"
    }],
    problem: "Organizations need a secure way to manage IT equipment and support operations, while giving employees a clear way to report issues, request help, and follow progress.",
    approach: "Admins can manage employee accounts, inventory, assignments, maintenance, support tickets, and equipment requests. Employees can view their assigned devices, report issues with attachments, request equipment or maintenance, and track responses. The app also includes QR lookup, notifications, activity history, inventory reports, and PDF export or printing. Supabase provides authentication, database access, and private image storage.",
    decision: "Navigation checks are backed by Supabase row-level security, database triggers, and protected RPCs. New accounts default to Employee, and only an active Admin can manage account roles. The app also shows a retry screen when Supabase is unreachable.",
    note: "Requires Supabase migrations and first-Admin setup. The Flutter client uses only a publishable/anon key; never embed a service-role key. Sign out before leaving a shared device."
}, {
    id: "techdesk",
    number: "03",
    title: "TechDesk",
    category: "IT support · Helpdesk application",
    description: "An offline, browser-only IT support and helpdesk management portfolio application with demo roles, service records, and local data management.",
    stack: ["HTML5", "CSS3", "ES6 JavaScript", "SQLite / SQL.js", "IndexedDB", "Chart.js"],
    scope: "Personal project · Offline browser app",
    galleryLayout: "stack",
    gallery: [{
        src: "/assets/Images/pro33.png",
        width: 1400,
        height: 562,
        alt: "TechDesk IT support and helpdesk dashboard"
    }, {
        src: "/assets/Images/pro3.png",
        width: 1400,
        height: 511,
        alt: "TechDesk local helpdesk management interface"
    }],
    problem: "IT support teams need a simple way to organize users, tickets, assets, and local operational data without relying on a network service.",
    approach: "TechDesk uses HTML5, CSS3, ES6 JavaScript, SQL.js with IndexedDB persistence, Chart.js, Lucide Icons, and SweetAlert2. It provides administrator, technician, and employee demo accounts for exploring helpdesk workflows entirely in the browser.",
    decision: "All records stay local in the browser. SQL.js data is persisted through IndexedDB, and the app includes database backup management so demo records and user data can be exported and restored.",
    note: "Browser role checks are demonstration controls, not production authentication or authorization. Seeded records are clearly marked as demo data.",
    link: yl.techdesk
}]
  , Bh = [{
    icon: "network",
    title: "Networking",
    detail: "Connectivity, performance & troubleshooting",
    skills: ["TCP/IP & subnetting", "DNS & DHCP", "Routing & switching basics", "Windows network tuning", "Latency & packet-loss diagnosis", "LAN troubleshooting"]
}, {
    icon: "support",
    title: "IT Support & Systems",
    detail: "Keeping people and machines working",
    skills: ["Windows 10/11 support", "Hardware diagnostics & repair", "PC builds & upgrades", "Device setup & readiness checks", "Service-request tracking", "Microsoft 365 & Outlook"]
}, {
    icon: "security",
    title: "Security",
    detail: "Foundations from a security-focused degree",
    skills: ["Security fundamentals", "Access control & least privilege", "Endpoint hardening", "Malware identification & removal", "Secure configuration", "Data handling & privacy"]
}, {
    icon: "software",
    title: "Software Development",
    detail: "Mobile, frontend & backend development",
    skills: ["Flutter", "HTML", "CSS", "JavaScript", "Firebase", "MySQL", "Supabase","SQLite",  "Laravel"]
}]
  , gv = [{
    title: "Front-End Designer / Technical Associate Intern",
    company: "Makerspace Innovhub OPC",
    location: "Business Consultant · Web Development · Digital Marketing & AI",
    dates: "February 9, 2026 — May 15, 2026",
    description: "Designed client-facing web interfaces and provided technical support, troubleshooting, and system assistance. Created project documentation, coordinated with clients and team members, tested digital tools, managed user accounts and records, and supported project tasks to ensure clear and reliable results."
}, {
    title: "Web Developer & Graphic Designer",
    company: "Jesus Reigns Ministries",
    location: "Sison, Pangasinan",
    dates: "April 1, 2024 — December 31, 2025",
    description: "Developed and maintained the church website and designed responsive pages for announcements, events, ministries, and organizational information. Created graphics and promotional materials for church events and programs, organized and managed graphic assets and templates, and refined designs based on feedback to ensure clear communication and visual consistency."
}]
  , $e = {
    degree: "Bachelor of Science Information Technology",
    school: "University of Eastern Pangasinan",
    location: "Pangasinan",
    date: "June 2026",
    honors: "Sui Move in Campus Seminar — Game Development Seminar Winner",
    secondary: "High School Diploma · Alejandro F. Oligan NHS · Pangasinan · June 2022"
}
  , Lh = [{
    name: "TESDA Computer Systems Servicing NC II",
    issuer: "TESDA",
    date: "In progress",
    inProgress: !0
}, {
    name: "Cyber Threat Management",
    issuer: "Cisco",
    date: "December 2025"
}, {
    name: "Introduction to Cyber Security",
    issuer: "Cisco",
    date: "December 2025"
}, {
    name: "Advance Mobile Marketing",
    issuer: "Simplilearn",
    date: "June 2025"
}];
function pv() {
    const [f,x] = $.useState(!1)
      , [N,h] = $.useState("")
      , D = $.useRef(null)
      , O = $.useRef(null);
    return $.useEffect( () => {
        const H = new IntersectionObserver(K => {
            K.forEach(Q => {
                Q.isIntersecting && h("#" + Q.target.id)
            }
            )
        }
        ,{
            rootMargin: "-15% 0px -55% 0px"
        });
        return [{
            href: "#home"
        }, ...Lo].forEach( ({href: K}) => {
            const Q = document.querySelector(K);
            Q && H.observe(Q)
        }
        ),
        () => H.disconnect()
    }
    , []),
    $.useEffect( () => {
        if (!f)
            return;
        const H = A => {
            A.key === "Escape" && (x(!1),
            D.current?.focus())
        }
          , K = A => {
            O.current?.contains(A.target) || x(!1)
        }
          , Q = window.matchMedia("(min-width: 960px)")
          , V = () => {
            Q.matches && x(!1)
        }
        ;
        return document.addEventListener("keydown", H),
        document.addEventListener("pointerdown", K),
        Q.addEventListener("change", V),
        () => {
            document.removeEventListener("keydown", H),
            document.removeEventListener("pointerdown", K),
            Q.removeEventListener("change", V)
        }
    }
    , [f]),
    o.jsx("header", {
        className: "site-header",
        ref: O,
        children: o.jsxs("div", {
            className: "container header-inner",
            children: [o.jsx("a", {
                className: "wordmark",
                href: "#home",
                onClick: () => x(!1),
                "aria-label": "John Rey Iglesia, home",
                children: "John Rey Iglesia"
            }), o.jsx("button", {
                className: "menu-toggle",
                ref: D,
                onClick: () => x(!f),
                "aria-expanded": f,
                "aria-controls": "site-navigation",
                "aria-label": f ? "Close navigation" : "Open navigation",
                children: f ? o.jsx(Mh, {
                    "aria-hidden": "true"
                }) : o.jsx(uv, {
                    "aria-hidden": "true"
                })
            }), o.jsxs("nav", {
                id: "site-navigation",
                className: "navigation" + (f ? " is-open" : ""),
                "aria-label": "Main navigation",
                children: [Lo.map(H => o.jsx("a", {
                    href: H.href,
                    "aria-current": N === H.href ? "location" : void 0,
                    onClick: () => x(!1),
                    children: H.name
                }, H.href)), o.jsxs("a", {
                    className: "nav-cta",
                    href: yl.linkedin,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: ["LinkedIn ", o.jsx(mn, {
                        "aria-hidden": "true"
                    })]
                })]
            })]
        })
    })
}
function Sv() {
    return o.jsxs("section", {
        id: "home",
        className: "hero container",
        tabIndex: -1,
        "aria-labelledby": "hero-title",
        children: [o.jsxs("div", {
            className: "hero-copy",
            children: [o.jsxs("p", {
                className: "eyebrow",
                children: [o.jsx("span", {
                    className: "status-dot"
                }), " Open to IT, networking, and software opportunities"]
            }), o.jsx("h1", {
                id: "hero-title",
                children: "John Rey Iglesia"
            }), o.jsxs("p", {
                className: "hero-role",
                children: ["IT Support ", o.jsx("span", {
                    children: "·"
                }), " Networking ", o.jsx("span", {
                    children: "·"
                }), " Software Development"]
            }), o.jsx("p", {
                className: "hero-intro",
                children: "Detail-oriented IT graduate with hands-on experience in technical support, troubleshooting, documentation, data management, and web development. Skilled in building responsive digital solutions while providing reliable customer and technical support."
            }), o.jsxs("ul", {
                className: "hero-credentials",
                "aria-label": "Background",
                children: [o.jsx("li", {
                    children: "Bachelor of Science Information Technology"
                })]
            }), o.jsxs("div", {
                className: "hero-actions",
                children: [o.jsxs("a", {
                    className: "button button-primary",
                    href: "#contact",
                    children: ["Contact Me ", o.jsx(mn, {
                        "aria-hidden": "true"
                    })]
                }), o.jsxs("a", {
                    className: "text-link",
                    href: "#projects",
                    children: ["View Projects ", o.jsx(Hh, {
                        "aria-hidden": "true"
                    })]
                })]
            }), o.jsxs("div", {
                className: "hero-socials",
                children: [o.jsxs("a", {
                    href: yl.github,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: [o.jsx(rv, {
                        "aria-hidden": "true"
                    }), " GitHub"]
                }), o.jsxs("a", {
                    href: yl.linkedin,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: [o.jsx(cv, {
                        "aria-hidden": "true"
                    }), " LinkedIn"]
                }), o.jsxs("span", {
                    children: [o.jsx(iv, {
                        "aria-hidden": "true"
                    }), " "]
                })]
            })]
        }), o.jsx("figure", {
            className: "portrait",
            children: o.jsx("div", {
                className: "portrait-image",
                children: o.jsx("img", {
                    src: "/assets/Images/prof.jpg",
                    alt: "John Rey Iglesia portrait",
                    width: "1254",
                    height: "1254",
                    fetchPriority: "high"
                })
            })
        })]
    })
}
function bv() {
    return o.jsxs("section", {
        id: "about",
        className: "section container about-section",
        tabIndex: -1,
        "aria-labelledby": "about-title",
        children: [o.jsxs("div", {
            children: [o.jsx("p", {
                className: "eyebrow",
                children: "Background"
            }), o.jsx("h2", {
                id: "about-title",
                children: "About Me"
            }), o.jsx("p", {
                className: "section-description",
                children: "Technical support, systems troubleshooting, and practical software development."
            }), o.jsxs("a", {
                className: "text-link",
                href: "#experience",
                children: ["See my experience ", o.jsx(Hh, {
                    "aria-hidden": "true"
                })]
            })]
        }), o.jsxs("div", {
            className: "about-copy",
            children: [o.jsx("p", {
                className: "lead",
                children: "I am a detail-oriented and customer-focused IT graduate with hands-on experience in technical support, troubleshooting, documentation, and data management."
            }), o.jsx("p", {
               children: "I am completing a Bachelor of Science in Information Technology at the University of Eastern Pangasinan. I combine problem-solving, clear communication, and analytical thinking to help users resolve technology concerns and keep systems running smoothly."
            }), o.jsx("p", {
                children: "My experience includes technical support, web development, data entry, networking fundamentals, system testing, Google Workspace administration, and stakeholder documentation. I also served as team leader for my capstone project and enjoy organizing work, coordinating teams, and improving processes."
            }), o.jsxs("div", {
                id: "professional-context",
                className: "context-note",
                tabIndex: -1,
                children: [o.jsx("span", {
                    className: "eyebrow",
                    children: "Professional context"
                }), o.jsx("p", {
                    children: "I have experience as an IT Technical Associate Intern, providing user support, troubleshooting, account setup, documentation, website testing, and technical coordination. I have also worked in data entry and as a web developer and graphic designer."
                })]
            })]
        })]
    })
}
const Tv = {
    network: Dh,
    support: Rh,
    security: av,
    software: dv
};
function Ev() {
    return o.jsxs("section", {
        id: "skills",
        className: "skills-section container",
        tabIndex: -1,
        "aria-labelledby": "skills-title",
        children: [o.jsx("p", {
            className: "eyebrow",
            children: "Toolkit"
        }), o.jsx("h2", {
            id: "skills-title",
            children: "Technical Skills"
        }), o.jsx("p", {
            className: "skills-intro",
            children: "Grounded in a computer security and networking degree, sharpened by running a network optimization business and building internal tools."
        }), o.jsx("div", {
            className: "skills-grid",
            children: Bh.map(f => {
                const x = Tv[f.icon];
                return o.jsxs("div", {
                    className: "skill-group",
                    children: [o.jsx("span", {
                        className: "skill-icon",
                        children: o.jsx(x, {
                            "aria-hidden": "true"
                        })
                    }), o.jsx("h3", {
                        children: f.title
                    }), o.jsx("p", {
                        children: f.detail
                    }), o.jsx("ul", {
                        children: f.skills.map(N => o.jsx("li", {
                            children: N
                        }, N))
                    })]
                }, f.title)
            }
            )
        })]
    })
}
function xv() {
    return o.jsx("section", {
        id: "experience",
        className: "section experience-section",
        tabIndex: -1,
        "aria-labelledby": "experience-title",
        children: o.jsxs("div", {
            className: "container experience-grid",
            children: [o.jsxs("div", {
                children: [o.jsx("p", {
                    className: "eyebrow",
                    children: "Work history"
                }), o.jsx("h2", {
                    id: "experience-title",
                    children: "Experience"
                }), o.jsx("p", {
                    className: "section-description",
                    children: "Work that calls for accuracy, follow-through, and a practical approach to solving problems."
                })]
            }), o.jsx("div", {
                className: "timeline",
                children: gv.map(f => o.jsxs("article", {
                    className: "job",
                    children: [o.jsxs("div", {
                        className: "job-date",
                        children: [o.jsx("span", {
                            className: "mono",
                            children: f.dates
                        }), f.current && o.jsx("span", {
                            className: "current-label",
                            children: "Current"
                        })]
                    }), o.jsx("h3", {
                        children: f.title
                    }), o.jsxs("p", {
                        className: "job-company",
                        children: [f.company, " ", o.jsxs("span", {
                            children: ["· ", f.location]
                        })]
                    }), o.jsx("p", {
                        children: f.description
                    })]
                }, f.title))
            })]
        })
    })
}
function zv({type: f}) {
    return f === "repurpose" ? o.jsxs("div", {
        className: "project-visual workflow-visual",
        "aria-label": "Workflow overview: Outlook and Dynamics imports feed a parser, then queue, print, and export",
        role: "img",
        children: [o.jsxs("div", {
            className: "visual-toolbar",
            children: [o.jsxs("span", {
                children: [o.jsx("i", {}), o.jsx("i", {}), o.jsx("i", {})]
            }), o.jsx("span", {
                children: "repurpose / workflow"
            }), o.jsx(fv, {})]
        }), o.jsxs("div", {
            className: "workflow-sources",
            children: [o.jsx("span", {
                children: "Outlook"
            }), o.jsx("span", {
                children: "Dynamics 365"
            })]
        }), o.jsx("div", {
            className: "flow-connector"
        }), o.jsxs("div", {
            className: "parser-node",
            children: [o.jsx("span", {
                className: "code-mark",
                children: "{ }"
            }), o.jsxs("div", {
                children: [o.jsx("strong", {
                    children: "Shared parser"
                }), o.jsx("span", {
                    children: "Structured work-order data"
                })]
            }), o.jsx(Uh, {})]
        }), o.jsx("div", {
            className: "flow-connector"
        }), o.jsxs("div", {
            className: "workflow-outputs",
            children: [o.jsx("span", {
                children: "Queue"
            }), o.jsx("span", {
                children: "Print"
            }), o.jsx("span", {
                children: "Export"
            })]
        }), o.jsxs("div", {
            className: "visual-caption",
            children: ["Architecture overview ", o.jsx("span", {
                children: "C++20 / Qt 6"
            })]
        })]
    }) : o.jsxs("div", {
        className: "project-visual network-visual",
        "aria-label": "TechDesk overview: offline IT support and helpdesk management",
        role: "img",
        children: [o.jsxs("div", {
            className: "visual-toolbar",
            children: [o.jsx("span", {
                children: "techdesk / helpdesk"
            }), o.jsx(yv, {})]
        }), o.jsxs("div", {
            className: "network-path",
            children: [o.jsxs("div", {
                children: [o.jsx(Rh, {}), o.jsx("span", {
                    children: "Windows"
                })]
            }), o.jsx("span", {
                className: "network-line"
            }), o.jsxs("div", {
                className: "network-hub",
                children: [o.jsx(ov, {}), o.jsx("span", {
                    children: "TechDesk"
                })]
            }), o.jsx("span", {
                className: "network-line"
            }), o.jsxs("div", {
                children: [o.jsx(Dh, {}), o.jsx("span", {
                    children: "Network"
                })]
            })]
        }), o.jsx("p", {
            className: "network-label",
            children: "Offline IT support & helpdesk tools"
        }), o.jsxs("div", {
            className: "visual-caption",
            children: ["Product overview ", o.jsx("span", {
                children: "Personal project"
            })]
        })]
    })
}
function Nv() {
    const [preview,setPreview] = $.useState(null);
    return o.jsx("section", {
        id: "projects",
        className: "work-section section",
        tabIndex: -1,
        "aria-labelledby": "work-title",
        children: o.jsxs("div", {
            className: "container",
            children: [o.jsxs("div", {
                className: "section-heading",
                children: [o.jsxs("div", {
                    children: [o.jsx("p", {
                        className: "eyebrow",
                        children: "Software & automation"
                    }), o.jsx("h2", {
                        id: "work-title",
                        children: "Featured Projects"
                    })]
                }), o.jsx("p", {
                    children: "A closer look at the tools I build, the problems they address, and the decisions behind them."
                })]
            }), o.jsx("div", {
                className: "project-list",
                children: wh.map(f => o.jsxs("article", {
                    className: "project project-" + f.id,
                    "aria-labelledby": f.id + "-title",
                    children: [f.gallery ? o.jsx("div", {
                        className: "project-visual project-gallery" + (f.galleryLayout === "stack" ? " is-stacked" : f.galleryLayout === "slider" ? " is-slider" : ""),
                        role: f.galleryLayout === "slider" ? "region" : void 0,
                        "aria-label": f.galleryLayout === "slider" ? f.title + " screenshots" : void 0,
                        tabIndex: f.galleryLayout === "slider" ? 0 : void 0,
                        children: f.gallery.map((x, i) => o.jsx("button", {
                            type: "button",
                            className: "project-preview-button",
                            onClick: () => setPreview(x),
                            "aria-label": "Open full-size: " + x.alt,
                            children: o.jsx("img", {
                                src: x.src,
                                alt: x.alt,
                                width: x.width,
                                height: x.height,
                                loading: "lazy",
                                decoding: "async"
                            })
                        }, x.src + "-" + i))
                    }) : f.image ? o.jsx("button", {
                        type: "button",
                        className: "project-visual project-shot project-preview-button",
                        onClick: () => setPreview(f.image),
                        "aria-label": "Open full-size screenshot of " + f.title,
                        children: o.jsx("img", {
                            src: f.image.src,
                            alt: f.image.alt,
                            width: f.image.width,
                            height: f.image.height,
                            loading: "lazy",
                            decoding: "async"
                        })
                    }) : o.jsx(zv, {
                        type: f.id
                    }), o.jsxs("div", {
                        className: "project-copy",
                        children: [o.jsx("div", {
                            className: "project-kicker",
                            children: f.category
                        }), o.jsx("h3", {
                            id: f.id + "-title",
                            children: f.title
                        }), o.jsx("p", {
                            className: "project-description",
                            children: f.description
                        }), o.jsx("ul", {
                            className: "tags",
                            "aria-label": "Technologies",
                            children: f.stack.map(x => o.jsx("li", {
                                children: x
                            }, x))
                        }), o.jsxs("div", {
                            className: "project-meta",
                            children: [o.jsx("span", {
                                children: f.scope
                            }), f.link && o.jsxs("a", {
                                className: "text-link",
                                href: f.link,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: ["Visit site ", o.jsx(mn, {
                                    "aria-hidden": "true"
                                })]
                            })]
                        }), o.jsxs("details", {
                            className: "engineering-notes",
                            children: [o.jsxs("summary", {
                                children: ["Project details", " ", o.jsxs("span", {
                                    className: "sr-only",
                                    children: ["for ", f.title]
                                }), o.jsx(nv, {
                                    "aria-hidden": "true"
                                })]
                            }), o.jsxs("div", {
                                className: "notes-content",
                                children: [o.jsx("h4", {
                                    children: "The problem"
                                }), o.jsx("p", {
                                    children: f.problem
                                }), o.jsx("h4", {
                                    children: "The implementation"
                                }), o.jsx("p", {
                                    children: f.approach
                                }), o.jsx("h4", {
                                    children: "A deliberate decision"
                                }), o.jsx("p", {
                                    children: f.decision
                                }), o.jsx("p", {
                                    className: "project-note",
                                    children: f.note
                                })]
                            })]
                        })]
                    })]
                }, f.id))
            }), preview ? o.jsx("div", {
                className: "image-preview",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": preview.alt,
                tabIndex: -1,
                onKeyDown: e => {
                    if (e.key === "Escape")
                        setPreview(null)
                },
                onClick: e => {
                    if (e.target === e.currentTarget)
                        setPreview(null)
                },
                children: o.jsxs("div", {
                    className: "image-preview-panel",
                    children: [o.jsx("button", {
                        type: "button",
                        className: "image-preview-close",
                        onClick: () => setPreview(null),
                        "aria-label": "Close image preview",
                        children: "×"
                    }), o.jsx("img", {
                        src: preview.src,
                        alt: preview.alt
                    })]
                })
            }) : null]
        })
    })
}
function Ov() {
    return o.jsxs("section", {
        id: "education",
        className: "section container education-section",
        tabIndex: -1,
        "aria-labelledby": "education-title",
        children: [o.jsx("p", {
            className: "eyebrow",
            children: "Education & credentials"
        }), o.jsx("h2", {
            id: "education-title",
            children: "Education"
        }), o.jsxs("div", {
            className: "edu-grid",
            children: [o.jsxs("article", {
                className: "edu-card",
                children: [o.jsx("span", {
                    className: "edu-icon",
                    children: o.jsx(hv, {
                        "aria-hidden": "true"
                    })
                }), o.jsxs("p", {
                    className: "edu-label",
                    children: ["Degree · ", $e.date]
                }), o.jsx("h3", {
                    children: $e.degree
                }), o.jsxs("p", {
                    className: "edu-school",
                    children: [$e.school, " · ", $e.location]
                }), o.jsx("span", {
                    className: "edu-honors",
                    children: $e.honors
                }), o.jsx("p", {
                    className: "edu-secondary",
                    children: $e.secondary
                })]
            }), o.jsxs("article", {
                id: "credentials",
                className: "edu-card",
                tabIndex: -1,
                children: [o.jsx("span", {
                    className: "edu-icon",
                    children: o.jsx(mv, {
                        "aria-hidden": "true"
                    })
                }), o.jsx("p", {
                    className: "edu-label",
                    children: "Certifications"
                }), o.jsx("ul", {
                    className: "cred-list",
                    children: Lh.map(f => o.jsxs("li", {
                        children: [o.jsxs("div", {
                            children: [o.jsx("strong", {
                                children: f.name
                            }), o.jsx("span", {
                                children: f.issuer
                            })]
                        }), o.jsx("span", {
                            className: "cred-date" + (f.inProgress ? " is-progress" : ""),
                            children: f.date
                        })]
                    }, f.name))
                })]
            })]
        })]
    })
}
function _v() {
    const [f,x] = $.useState("idle")
      , N = async () => {
        x("copying");
        try {
            await navigator.clipboard.writeText(yl.email),
            x("copied")
        } catch {
            x("error")
        }
    }
    ;
    return o.jsx("section", {
        id: "contact",
        className: "contact-section section",
        tabIndex: -1,
        "aria-labelledby": "contact-title",
        children: o.jsxs("div", {
            className: "container",
            children: [o.jsx("div", {
                className: "contact-top",
                children: o.jsx("p", {
                    className: "eyebrow",
                    children: "Contact"
                })
            }), o.jsx("h2", {
                id: "contact-title",
                children: "Get in Touch"
            }), o.jsx("p", {
                className: "contact-intro",
                children: "Interested in IT support, networking, and software roles. Email is the best way to reach me."
            }), o.jsxs("div", {
                className: "contact-bottom",
                children: [o.jsxs("div", {
                    className: "email-group",
                    children: [o.jsxs("a", {
                        className: "email-link",
                        href: "mailto:" + yl.email,
                        children: [yl.email, o.jsx(mn, {
                            "aria-hidden": "true"
                        })]
                    }), o.jsx("button", {
                        className: "copy-button",
                        onClick: N,
                        disabled: f === "copying",
                        "aria-label": "Copy email address",
                        children: f === "copied" ? o.jsx(Uh, {
                            "aria-hidden": "true"
                        }) : o.jsx(sv, {
                            "aria-hidden": "true"
                        })
                    }), o.jsx("p", {
                        className: "copy-feedback",
                        role: "status",
                        children: f === "copied" ? "Email address copied." : f === "error" ? "Copy unavailable. Select the email address to copy it, or open it in your mail app." : ""
                    })]
                }), o.jsxs("div", {
                    className: "contact-links",
                    children: [o.jsxs("a", {
                        href: yl.github,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: ["GitHub ", o.jsx(mn, {
                            "aria-hidden": "true"
                        })]
                    }), o.jsxs("a", {
                        href: yl.linkedin,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: ["LinkedIn ", o.jsx(mn, {
                            "aria-hidden": "true"
                        })]
                    })]
                })]
            })]
        })
    })
}
const Yo = $.createContext({
    boot: () => {}
    ,
    toggleTerminal: () => {}
    ,
    terminalOpen: !1,
    prefetch: () => {}
});
function Av() {
    const {toggleTerminal: f, terminalOpen: x} = $.useContext(Yo);
    return o.jsxs("footer", {
        className: "container footer",
        children: [o.jsxs("span", {
            children: ["© ", new Date().getFullYear(), " John Rey Iglesia"]
        }), o.jsx("span", {
            children: "IT support, networking, and software development."
        }), o.jsxs("div", {
            className: "footer-actions",
            children: [o.jsxs("button", {
                type: "button",
                className: "terminal-launch",
                onClick: f,
                "aria-expanded": x,
                "aria-haspopup": "dialog",
                title: "Open the terminal (shortcut: `)",
                children: [o.jsx(ev, {
                    "aria-hidden": "true"
                }), " ", o.jsx("span", {
                    children: "Terminal"
                })]
            }), o.jsxs("a", {
                href: "#home",
                children: ["Back to top ", o.jsx(vv, {
                    "aria-hidden": "true"
                })]
            })]
        })]
    })
}
function jv() {
    return o.jsxs(o.Fragment, {
        children: [o.jsx("a", {
            className: "skip-link",
            href: "#main-content",
            children: "Skip to content"
        }), o.jsx(pv, {}), o.jsxs("main", {
            id: "main-content",
            tabIndex: -1,
            children: [o.jsx(Sv, {}), o.jsx(bv, {}), o.jsx(Ev, {}), o.jsx(xv, {}), o.jsx(Nv, {}), o.jsx(Ov, {}), o.jsx(_v, {})]
        }), o.jsx(Av, {})]
    })
}
const zh = ["home", ...Lo.map(f => f.href.slice(1))]
  , Cv = ["boot", "start", "play", "enter", "os", "loopback", "startx", "run", "ssh"]
  , Nh = "guest@Johnrey.dev:~$"
  , Oh = [{
    t: "John Rey Iglesia's portfolio shell",
    c: "accent"
}, {
    t: "Type help for commands, try static network-command demos, or boot to visit Loopback.",
    c: "dim"
}, {
    t: ""
}];
function wo(f) {
    const x = document.getElementById(f);
    return x ? (x.scrollIntoView({
        behavior: "smooth",
        block: "start"
    }),
    !0) : !1
}
function Mv({open: f, onClose: x}) {
    const N = $.useContext(Yo)
      , [h,D] = $.useState(Oh)
      , [O,H] = $.useState("")
      , [K,Q] = $.useState([])
      , [V,A] = $.useState(-1)
      , [b,M] = $.useState(!1)
      , I = $.useRef(null)
      , Ct = $.useRef(null)
      , Nt = $.useRef(null)
      , F = $.useRef([]);
    $.useEffect( () => {
        if (f) {
            Nt.current = document.activeElement;
            const nt = setTimeout( () => I.current?.focus({
                preventScroll: !0
            }), 30);
            return () => clearTimeout(nt)
        }
        Nt.current && document.contains(Nt.current) && Nt.current.focus({
            preventScroll: !0
        })
    }
    , [f]),
    $.useEffect( () => {
        Ct.current && (Ct.current.scrollTop = Ct.current.scrollHeight)
    }
    , [h]),
    $.useEffect( () => {
        if (!f)
            return;
        const nt = P => {
            P.key === "Escape" && (P.preventDefault(),
            x())
        }
        ;
        return window.addEventListener("keydown", nt),
        () => window.removeEventListener("keydown", nt)
    }
    , [f, x]),
    $.useEffect( () => () => F.current.forEach(clearTimeout), []);
    const yt = (nt, P) => F.current.push(setTimeout(nt, P))
      , Mt = nt => D(P => [...P, ...nt].slice(-300))
      , fl = nt => {
        const [P="",...w] = nt.trim().split(/\s+/)
          , k = P.toLowerCase();
        if (!k)
            return [];
        if (Cv.includes(k)) {
            if (N.inFrame)
                return [{
                    t: "You're already inside Loopback. One computer at a time.",
                    c: "warn"
                }];
            M(!0);
            const et = Promise.race([N.prefetch(), new Promise(Bt => setTimeout(Bt, 6e3))]);
            return yt( () => Mt([{
                t: "Resolving 127.0.0.1...",
                c: "dim"
            }]), 220),
            yt( () => Mt([{
                t: "There's no place like home. Hold on.",
                c: "ok"
            }]), 600),
            yt(async () => {
                await et,
                N.boot(),
                yt( () => {
                    M(!1),
                    D(Oh)
                }
                , 1800)
            }
            , 950),
            [{
                t: "Connecting to Loopback...",
                c: "accent"
            }]
        }
        switch (k) {
        case "help":
            return [{
                t: "boot              Visit Loopback, the computer hidden in this site",
                c: "accent"
            }, {
                t: "about             Who Brendan is"
            }, {
                t: "projects          Featured projects"
            }, {
                t: "skills            Technical skills"
            }, {
                t: "education         Degree and certifications"
            }, {
                t: "contact           Email, GitHub, LinkedIn"
            }, {
                t: "ls / cd <section> List sections, jump to one"
            }, {
                t: "ipconfig [/all|/release|/renew|/flushdns|/displaydns|/registerdns] Static demo output"
            }, {
                t: "getmac [/v], hostname  Static demo output"
            }, {
                t: "clear, exit       Clear the screen, close the terminal"
            }];
        case "about":
            return wo("about"),
            [{
                t: "IT support, networking, and software development in " + yl.location + "."
            }, {
                t: "BS Information Technology graduate profile. Technical support, troubleshooting, data management, web development."
            }];
        case "projects":
            return wo("projects"),
            wh.map(et => ({
                t: `${et.title.padEnd(14)} ${et.category}`
            }));
        case "skills":
            return Bh.map(et => ({
                t: `${et.title}: ${et.skills.join(", ")}`
            }));
        case "education":
            return [{
                t: `${$e.degree}, ${$e.date}`
            }, ...Lh.map(et => ({
                t: `  ${et.name} (${et.date})`,
                c: et.inProgress ? "warn" : void 0
            }))];
        case "contact":
            return [{
                t: "email     " + yl.email
            }, {
                t: "github    " + yl.github
            }, {
                t: "linkedin  " + yl.linkedin
            }];
        case "github":
        case "linkedin":
            return window.open(yl[k], "_blank", "noopener"),
            [{
                t: `Opening ${k}...`,
                c: "dim"
            }];
        case "ls":
            return [{
                t: zh.join("  ")
            }];
        case "cd":
            {
                const et = (w[0] || "home").replace(/^[#/~]+/, "").toLowerCase();
                return !zh.includes(et) || !wo(et) ? [{
                    t: `cd: ${w[0]}: no such section`,
                    c: "error"
                }] : (x(),
                [])
            }
        case "ping":
            return [{
                t: `PING ${w[0] || "127.0.0.1"}: 64 bytes, time=0.04 ms. Still home.`
            }];
        case "ipconfig":
            {
                const args = w.join(" ").toLowerCase();
                const demoOutput = {
                    "": [
                        "Windows IP Configuration",
                        "",
                        "Ethernet adapter Ethernet:",
                        "   IPv4 Address. . . . . . . . . . . : 192.0.2.25",
                        "   Subnet Mask . . . . . . . . . . . : 255.255.255.0",
                        "   Default Gateway . . . . . . . . . : 192.0.2.1"
                    ],
                    "/all": [
                        "Windows IP Configuration",
                        "   Host Name . . . . . . . . . . . . : JOHNREY-PC (demo)",
                        "   Primary DNS Suffix  . . . . . . . : example",
                        "",
                        "Ethernet adapter Ethernet:",
                        "   Description . . . . . . . . . . . : Demo Network Adapter",
                        "   Physical Address. . . . . . . . . : 02-00-00-00-00-01",
                        "   DHCP Enabled. . . . . . . . . . . : Yes",
                        "   IPv4 Address. . . . . . . . . . . : 192.0.2.25",
                        "   Subnet Mask . . . . . . . . . . . : 255.255.255.0",
                        "   Default Gateway . . . . . . . . . : 192.0.2.1",
                        "   DHCP Server . . . . . . . . . . . : 192.0.2.1",
                        "   DNS Servers . . . . . . . . . . . : 198.51.100.53"
                    ],
                    "/release": [
                        "Demo only: DHCP release was not run and no network settings changed."
                    ],
                    "/renew": [
                        "Demo only: DHCP renew was not run and no network settings changed."
                    ],
                    "/flushdns": [
                        "Demo only: DNS cache was not cleared."
                    ],
                    "/displaydns": [
                        "Windows IP Configuration",
                        "",
                        "Record Name . . . . . : example.com",
                        "Record Type . . . . . : 1",
                        "Time To Live  . . . . : 300",
                        "A (Host) Record . . . : 192.0.2.80",
                        "",
                        "Static sample record; no device DNS cache was read."
                    ],
                    "/registerdns": [
                        "Demo only: DNS registration was not requested."
                    ]
                }[args];
                return demoOutput ? [{
                    t: "Static demo output; no system command was run.",
                    c: "dim"
                }, ...demoOutput.map(t => ({
                    t
                }))] : [{
                    t: `ipconfig ${args}: unsupported demo option. Type help.`,
                    c: "error"
                }]
            }
        case "getmac":
            {
                const args = w.join(" ").toLowerCase();
                const demoOutput = args === "" ? [
                    "Physical Address    Transport Name",
                    "02-00-00-00-00-01   Demo adapter"
                ] : args === "/v" ? [
                    "Connection Name  Network Adapter       Physical Address    Transport Name",
                    "Ethernet         Demo Network Adapter  02-00-00-00-00-01   Demo adapter"
                ] : null;
                return demoOutput ? [{
                    t: "Static demo output; no system command was run.",
                    c: "dim"
                }, ...demoOutput.map(t => ({
                    t
                }))] : [{
                    t: `getmac ${args}: unsupported demo option. Type help.`,
                    c: "error"
                }]
            }
        case "hostname":
            return [{
                t: "Static demo output; no system command was run.",
                c: "dim"
            }, {
                t: "JOHNREY-PC"
            }];
        case "whoami":
            return [{
                t: "guest"
            }];
        case "sudo":
            return [{
                t: "Nice try. Type boot instead.",
                c: "error"
            }];
        case "clear":
        case "cls":
            return D([]),
            null;
        case "exit":
        case "quit":
            return x(),
            [];
        default:
            return [{
                t: `${P}: command not found. Try help, or boot.`,
                c: "error"
            }]
        }
    }
      , ol = nt => {
        if (nt.preventDefault(),
        b)
            return;
        const P = O;
        H(""),
        A(-1),
        P.trim() && Q(et => [P, ...et].slice(0, 30));
        const w = {
            t: `${Nh} ${P}`,
            c: "cmd"
        }
          , k = fl(P);
        k !== null && Mt([w, ...k])
    }
    ;
    return o.jsxs("div", {
        className: "site-term-layer" + (f ? " open" : ""),
        "aria-hidden": !f,
        inert: !f,
        children: [o.jsx("div", {
            className: "site-term-backdrop",
            onMouseDown: x
        }), o.jsxs("section", {
            className: "site-term",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Terminal",
            children: [o.jsxs("header", {
                children: [o.jsxs("span", {
                    className: "st-dots",
                    "aria-hidden": "true",
                    children: [o.jsx("i", {}), o.jsx("i", {}), o.jsx("i", {})]
                }), o.jsx("span", {
                    className: "st-title",
                    children: "guest@Johnrey.dev"
                }), o.jsx("button", {
                    onClick: x,
                    "aria-label": "Close terminal",
                    children: o.jsx(Mh, {})
                })]
            }), o.jsxs("div", {
                className: "site-term-body",
                ref: Ct,
                onMouseUp: () => !window.getSelection()?.toString() && I.current?.focus({
                    preventScroll: !0
                }),
                children: [h.map( (nt, P) => o.jsx("div", {
                    className: "st-line " + (nt.c || ""),
                    children: nt.t || " "
                }, P)), o.jsxs("form", {
                    onSubmit: ol,
                    className: "st-input",
                    children: [o.jsx("label", {
                        htmlFor: "site-term-input",
                        children: Nh
                    }), o.jsx("input", {
                        id: "site-term-input",
                        ref: I,
                        value: O,
                        readOnly: b,
                        onChange: nt => H(nt.target.value),
                        onKeyDown: nt => {
                            if (nt.key === "`")
                                nt.preventDefault(),
                                x();
                            else if (nt.key === "ArrowUp") {
                                nt.preventDefault();
                                const P = Math.min(V + 1, K.length - 1);
                                K[P] !== void 0 && (A(P),
                                H(K[P]))
                            } else if (nt.key === "ArrowDown") {
                                nt.preventDefault();
                                const P = V - 1;
                                A(Math.max(P, -1)),
                                H(P >= 0 ? K[P] : "")
                            }
                        }
                        ,
                        autoComplete: "off",
                        spellCheck: !1,
                        autoCapitalize: "off",
                        enterKeyHint: "go"
                    })]
                })]
            }), o.jsxs("footer", {
                children: [o.jsx("button", {
                    onClick: () => {
                        H("boot"),
                        I.current?.focus({
                            preventScroll: !0
                        })
                    }
                    ,
                    children: "Try: boot"
                }), o.jsx("span", {
                    children: "Esc to close"
                })]
            })]
        })]
    })
}
const Dv = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function Bo({direction: f="in", onPeak: x, startAtPeak: N=!1}={}) {
    return new Promise(h => {
        if (Dv()) {
            const w = document.createElement("div");
            w.style.cssText = "position:fixed;inset:0;z-index:2147483600;background:#02040a;opacity:0;transition:opacity .25s",
            document.body.appendChild(w),
            requestAnimationFrame( () => w.style.opacity = "1"),
            setTimeout(async () => {
                await x?.(),
                w.style.opacity = "0",
                setTimeout( () => {
                    w.remove(),
                    h()
                }
                , 260)
            }
            , N ? 0 : 260);
            return
        }
        const D = document.createElement("canvas");
        D.setAttribute("aria-hidden", "true"),
        D.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:2147483600;pointer-events:none",
        document.body.appendChild(D);
        const O = D.getContext("2d")
          , H = Math.min(window.devicePixelRatio || 1, 2)
          , K = D.width = Math.floor(window.innerWidth * H)
          , Q = D.height = Math.floor(window.innerHeight * H)
          , V = K / 2
          , A = Q / 2
          , b = Math.hypot(V, A)
          , M = 2e3
          , I = 1050
          , Ct = Array.from({
            length: 900
        }, () => ({
            a: Math.random() * Math.PI * 2,
            d: Math.random() ** 1.6,
            s: .6 + Math.random() * .9,
            hue: Math.random() < .18 ? 280 + Math.random() * 30 : 200 + Math.random() * 25,
            w: .5 + Math.random() * 1.6
        }))
          , Nt = f === "out";
        let F = !1
          , yt = !1
          , Mt = performance.now() - (N ? I : 0)
          , fl = !1;
        const ol = () => {
            O.clearRect(0, 0, K, Q);
            const w = O.createRadialGradient(V, A, 0, V, A, b);
            w.addColorStop(0, "rgb(240, 246, 255)"),
            w.addColorStop(.5, "rgb(196, 216, 255)"),
            w.addColorStop(1, "rgb(150, 178, 240)"),
            O.fillStyle = w,
            O.fillRect(0, 0, K, Q),
            O.fillStyle = "rgba(40, 62, 110, 0.55)",
            O.font = `500 ${13 * H}px "DM Sans", system-ui, sans-serif`,
            O.textAlign = "center",
            O.fillText(Nt ? "" : "Loading", V, Q - 48 * H)
        }
          , nt = w => {
            if (w < I) {
                const et = w / I;
                return et * et * et
            }
            const k = (w - I) / (M - I);
            return Math.max(0, 1 - k) ** 2
        }
          , P = w => {
            if (F && !yt && w - Mt > I + 60) {
                fl || (ol(),
                fl = !0),
                Mt = w - I - 60,
                requestAnimationFrame(P);
                return
            }
            const k = w - Mt
              , et = nt(k)
              , Bt = k < I ? Math.min(1, k / 520) : Math.max(0, 1 - (k - I) / (M - I)) ** .7;
            O.clearRect(0, 0, K, Q),
            O.fillStyle = `rgba(2, 4, 12, ${Bt})`,
            O.fillRect(0, 0, K, Q);
            const Kt = O.createRadialGradient(V, A, 0, V, A, b);
            Kt.addColorStop(0, `rgba(120, 170, 255, ${.35 * et * Bt})`),
            Kt.addColorStop(.35, `rgba(60, 90, 200, ${.14 * et * Bt})`),
            Kt.addColorStop(1, "rgba(0, 0, 0, 0)"),
            O.fillStyle = Kt,
            O.fillRect(0, 0, K, Q);
            const al = k / 140 % 1;
            for (let jt = 0; jt < 5; jt++) {
                let Et = ((jt + al) / 5) ** 2;
                Nt && (Et = 1 - Et),
                O.beginPath(),
                O.ellipse(V, A, Et * b, Et * b * .62, 0, 0, Math.PI * 2),
                O.strokeStyle = `rgba(150, 190, 255, ${.16 * et * Bt * (1 - Math.abs(Et - .5))})`,
                O.lineWidth = (2 + Et * 10) * H,
                O.stroke()
            }
            O.lineCap = "round";
            for (const jt of Ct) {
                const Et = (jt.d + k / 1e3 * jt.s * (.15 + et * 2.4)) % 1
                  , j = Nt ? 1 - Et : Et
                  , G = j ** 2.2 * b * 1.05
                  , X = (Nt ? -1 : 1) * (8 + et * 260 * j) * H
                  , pt = V + Math.cos(jt.a) * G
                  , st = A + Math.sin(jt.a) * G
                  , pl = V + Math.cos(jt.a) * (G + X)
                  , ql = A + Math.sin(jt.a) * (G + X)
                  , ue = Math.min(1, j * 2.2) * Bt * (.35 + et * .65);
                O.strokeStyle = `hsla(${jt.hue}, 100%, ${78 + et * 18}%, ${ue})`,
                O.lineWidth = jt.w * H * (.7 + et * 1.4),
                O.beginPath(),
                O.moveTo(pt, st),
                O.lineTo(pl, ql),
                O.stroke()
            }
            const gl = Math.max(0, 1 - Math.abs(k - I) / 260);
            if (gl > 0) {
                const jt = O.createRadialGradient(V, A, 0, V, A, b);
                jt.addColorStop(0, `rgba(235, 243, 255, ${gl})`),
                jt.addColorStop(.5, `rgba(170, 205, 255, ${gl * .85})`),
                jt.addColorStop(1, `rgba(110, 150, 255, ${gl * .6})`),
                O.fillStyle = jt,
                O.fillRect(0, 0, K, Q)
            }
            !F && k >= I && (F = !0,
            Promise.resolve().then( () => x?.()).catch( () => {}
            ).finally( () => {
                yt = !0
            }
            )),
            k < M ? requestAnimationFrame(P) : (D.remove(),
            h())
        }
        ;
        requestAnimationFrame(P)
    }
    )
}
let Qi = null;
const su = () => (Qi || (Qi = Jm( () => import("./Game-CkE05_2A.js").then(f => f.U), __vite__mapDeps([0, 1, 2])).catch(f => {
    throw Qi = null,
    f
}
)),
Qi)
  , Rv = $.lazy(su)
  , ki = () => window.location.pathname.replace(/\/+$/, "") === "/os"
  , Vi = window.self !== window.top
  , Uv = f => window.requestIdleCallback ? window.requestIdleCallback(f, {
    timeout: 2e3
}) : setTimeout(f, 200)
  , _h = f => new Promise(x => setTimeout(x, f))
  , Ah = () => {
    let f;
    return {
        promise: new Promise(N => f = N),
        resolve: f
    }
}
;
function Hv() {
    const [f,x] = $.useState( () => ki() && !Vi ? "game" : "site")
      , [N,h] = $.useState( () => ki() && !Vi ? "arriving" : null)
      , [D,O] = $.useState(!1)
      , H = $.useRef(!1)
      , K = $.useRef(0)
      , Q = $.useRef(!1)
      , V = $.useRef(null)
      , A = $.useRef(Ah())
      , b = $.useCallback( () => A.current.resolve(), []);
    $.useEffect( () => {
        f === "game" && N === "arriving" && !Q.current && (Q.current = !0,
        H.current = !0,
        Bo({
            direction: "in",
            startAtPeak: !0,
            onPeak: async () => {
                await su().catch( () => {}
                ),
                await Promise.race([A.current.promise, _h(15e3)])
            }
        }).then( () => {
            H.current = !1,
            h(null)
        }
        ))
    }
    , [f, N]),
    $.useEffect( () => {
        document.documentElement.style.overflow = f === "game" ? "hidden" : "",
        document.title = f === "game" ? "Loopback | John Rey Iglesia" : "John Rey Iglesia | Portfolio"
    }
    , [f]);
    const M = $.useCallback(async ({push: F=!0}={}) => {
        if (H.current || Vi)
            return;
        H.current = !0,
        K.current = window.scrollY;
        const yt = su();
        V.current && (V.current.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`),
        O(!1),
        h("site-leave");
        try {
            await Bo({
                direction: "in",
                onPeak: async () => {
                    await yt,
                    A.current = Ah(),
                    x("game"),
                    h("arriving"),
                    F && window.history.pushState({
                        bos: !0
                    }, "", "/os"),
                    await Promise.race([A.current.promise, _h(15e3)])
                }
            })
        } catch {
            x("site")
        }
        h(null),
        H.current = !1
    }
    , [])
      , I = $.useCallback(async ({fromHistory: F=!1}={}) => {
        H.current || (H.current = !0,
        h("game-leave"),
        await Bo({
            direction: "out",
            onPeak: () => {
                x("site"),
                h("site-enter"),
                F || (window.history.state?.bos ? window.history.back() : window.history.replaceState(null, "", "/")),
                requestAnimationFrame( () => window.scrollTo({
                    top: K.current,
                    behavior: "instant"
                }))
            }
        }),
        h(null),
        H.current = !1)
    }
    , []);
    $.useEffect( () => {
        const F = () => {
            ki() && f === "site" ? M({
                push: !1
            }) : !ki() && f === "game" && I({
                fromHistory: !0
            })
        }
        ;
        return window.addEventListener("popstate", F),
        () => window.removeEventListener("popstate", F)
    }
    , [f, M, I]),
    $.useEffect( () => {
        if (f !== "site")
            return;
        const F = yt => {
            if (yt.key !== "`" || yt.ctrlKey || yt.metaKey || yt.altKey || yt.repeat)
                return;
            const Mt = yt.target;
            Mt.closest && Mt.closest("input, textarea, select, [contenteditable]") || (yt.preventDefault(),
            O(fl => !fl))
        }
        ;
        return window.addEventListener("keydown", F),
        () => window.removeEventListener("keydown", F)
    }
    , [f]),
    $.useEffect( () => {
        D && Uv( () => su().catch( () => {}
        ))
    }
    , [D]);
    const Ct = $.useCallback( () => O(!1), [])
      , Nt = $.useMemo( () => ({
        boot: M,
        inFrame: Vi,
        terminalOpen: D,
        toggleTerminal: () => O(F => !F),
        prefetch: () => su().catch( () => {}
        )
    }), [M, D]);
    return o.jsxs(Yo.Provider, {
        value: Nt,
        children: [o.jsx("div", {
            ref: V,
            className: "site-shell" + (N === "site-leave" ? " warp-leave" : "") + (N === "site-enter" ? " warp-enter" : ""),
            hidden: f === "game",
            children: o.jsx(jv, {})
        }), f === "site" && o.jsx(Mv, {
            open: D,
            onClose: Ct
        }), f === "game" && o.jsx($.Suspense, {
            fallback: o.jsx("div", {
                style: {
                    position: "fixed",
                    inset: 0,
                    background: "#020409"
                }
            }),
            children: o.jsx(Rv, {
                onQuit: I,
                onReady: b,
                arriving: N === "arriving",
                leaving: N === "game-leave"
            })
        })]
    })
}
Xm.createRoot(document.getElementById("root")).render(o.jsx($.StrictMode, {
    children: o.jsx(Hv, {})
}));
export {yy as $, Oy as A, dy as B, Ty as C, dv as D, gy as E, Gv as F, C as G, ry as H, ny as I, Xv as J, zy as K, Uh as L, $v as M, by as N, Ry as O, Qv as P, Mh as Q, nv as R, yv as S, Zv as T, oy as U, My as V, Sy as W, Fv as X, Jv as Y, Cy as Z, Ny as _, vy as a, Ay as a0, wv as a1, Bv as a2, Kv as a3, Lv as a4, Yv as a5, Wv as a6, ly as a7, ay as a8, iy as a9, _y as aa, ty as ab, Jm as ac, xy as ad, Pv as ae, qv as af, jy as ag, kv as ah, ey as ai, uy as aj, Iv as b, my as c, Uy as d, Vv as e, ov as f, sy as g, py as h, Rh as i, ev as j, Ey as k, hy as l, o as m, cy as n, rv as o, yl as p, cv as q, $ as r, fy as s, wh as t, gv as u, Bh as v, $e as w, Lh as x, Dy as y, vv as z};
