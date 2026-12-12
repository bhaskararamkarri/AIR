package dev.air.study;

import android.annotation.SuppressLint;
import android.app.Dialog;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.text.TextUtils;
import android.view.*;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.*;
import java.io.File;
import org.json.*;

/**
 * Renders chapter mindmaps identically to Web's MindmapViewer + MermaidCanvas +
 * ReactFlowCanvas + StaticMindmapCanvas using the exact bundled mermaid.min.js
 * engine inside an interactive pan/pinch/zoom viewport with native Fullscreen
 * and zoom controls.
 */
final class MindmapView {
    private MindmapView() {}

    static void render(MainActivity app, LinearLayout parent, JSONArray mindmaps) {
        if (mindmaps == null || mindmaps.length() == 0) {
            LinearLayout empty = app.card(parent, 16, 12);
            empty.setGravity(Gravity.CENTER);
            empty.addView(app.text("No mindmaps published yet", 14, app.INK, true));
            empty.addView(app.text("Add a Mermaid diagram, ReactFlow JSON, or image/PDF from the Admin Dashboard", 12, app.MUTED, false));
            return;
        }

        final int[] selected = {0};
        LinearLayout host = app.column();
        parent.addView(host);

        Runnable[] draw = new Runnable[1];
        draw[0] = () -> {
            host.removeAllViews();
            if (mindmaps.length() > 1) {
                HorizontalScrollView hsv = new HorizontalScrollView(app);
                hsv.setHorizontalScrollBarEnabled(false);
                LinearLayout tabs = app.rowLayout();
                for (int i = 0; i < mindmaps.length(); i++) {
                    final int idx = i;
                    JSONObject item = mindmaps.optJSONObject(i);
                    if (item == null) continue;
                    boolean active = idx == selected[0];
                    TextView pill = app.text(item.optString("title", "Mind map " + (i + 1)), 12, active ? app.BLUE : app.MUTED, true);
                    pill.setSingleLine(true);
                    pill.setMinHeight(app.dp(40));
                    pill.setGravity(Gravity.CENTER_VERTICAL);
                    pill.setPadding(app.dp(12), app.dp(6), app.dp(12), app.dp(6));
                    pill.setBackground(active
                            ? app.strokeBg(app.ACCENT_SOFT, app.BLUE, 8)
                            : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 8, 0.70f, false));
                    LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-2, -2);
                    lp.rightMargin = app.dp(8);
                    app.interactive(pill, () -> { selected[0] = idx; draw[0].run(); });
                    tabs.addView(pill, lp);
                }
                hsv.addView(tabs);
                LinearLayout.LayoutParams hlp = new LinearLayout.LayoutParams(-1, -2);
                hlp.bottomMargin = app.dp(8);
                host.addView(hsv, hlp);
            }

            JSONObject active = mindmaps.optJSONObject(Math.min(selected[0], mindmaps.length() - 1));
            if (active == null) return;
            String title = active.optString("title", "Mind map");
            String type = active.optString("type", "mermaid");
            String code = active.optString("code_or_json", "");
            String url = active.optString("file_url", "");

            LinearLayout card = app.card(host, 12, 12);
            LinearLayout head = app.rowLayout();
            head.setGravity(Gravity.CENTER_VERTICAL);

            LinearLayout meta = app.column();
            TextView titleView = app.text(title, 15, app.INK, true);
            titleView.setMaxLines(1);
            titleView.setEllipsize(TextUtils.TruncateAt.END);
            meta.addView(titleView);
            String typeLabel = "mermaid".equals(type) ? "Mermaid diagram" : type;
            TextView sub = app.text(typeLabel + " · Pinch or use controls to zoom", 12, app.MUTED, false);
            meta.addView(sub);
            head.addView(meta, new LinearLayout.LayoutParams(0, -2, 1));
            app.spaceRow(head, 8);

            LinearLayout fsBtn = app.rowLayout();
            fsBtn.setMinimumHeight(app.dp(40));
            fsBtn.setPadding(app.dp(11), app.dp(6), app.dp(11), app.dp(6));
            fsBtn.setBackground(app.strokeBg(app.elevated, app.LINE, 8));
            fsBtn.addView(app.glyph(R.drawable.ic_maximize, app.MUTED), app.dp(15), app.dp(15));
            app.spaceRow(fsBtn, 6);
            fsBtn.addView(app.text("Fullscreen", 12, app.INK, true));
            app.interactive(fsBtn, () -> openFullscreen(app, title, type, code, url));
            head.addView(fsBtn);
            card.addView(head);
            app.space(card, 10);

            card.addView(buildCanvasBox(app, title, type, code, url), new LinearLayout.LayoutParams(-1, app.dp(380)));
        };
        draw[0].run();
    }

    private static void openFullscreen(MainActivity app, String title, String type, String code, String url) {
        Dialog dlg = new Dialog(app, android.R.style.Theme_Black_NoTitleBar_Fullscreen);
        LinearLayout root = app.column();
        root.setBackgroundColor(app.PAPER);
        root.setPadding(app.dp(14), app.dp(14), app.dp(14), app.dp(14));

        LinearLayout top = app.rowLayout();
        top.setGravity(Gravity.CENTER_VERTICAL);
        TextView t = app.text(title, 15, app.INK, true);
        t.setMaxLines(1);
        t.setEllipsize(TextUtils.TruncateAt.END);
        top.addView(t, new LinearLayout.LayoutParams(0, -2, 1));
        app.spaceRow(top, 8);

        LinearLayout closeBtn = app.rowLayout();
        closeBtn.setMinimumHeight(app.dp(40));
        closeBtn.setPadding(app.dp(12), app.dp(6), app.dp(12), app.dp(6));
        closeBtn.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 8, 0.72f, false));
        closeBtn.addView(app.glyph(R.drawable.ic_minimize, app.MUTED), app.dp(15), app.dp(15));
        app.spaceRow(closeBtn, 6);
        closeBtn.addView(app.text("Close", 12, app.INK, true));
        app.interactive(closeBtn, dlg::dismiss);
        top.addView(closeBtn);

        root.addView(top);
        app.space(root, 10);
        View canvas = buildCanvasBox(app, title, type, code, url);
        root.addView(canvas, new LinearLayout.LayoutParams(-1, 0, 1));
        dlg.setContentView(root);
        dlg.show();
    }

    private static View buildCanvasBox(MainActivity app, String title, String type, String code, String url) {
        if ("pdf".equals(type)) {
            return buildPdfBox(app, url);
        }

        FrameLayout box = new FrameLayout(app);
        box.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.68f, false));
        box.setClipToOutline(true);

        if ("image".equals(type)) {
            if (url == null || url.trim().isEmpty()) {
                return unavailableBanner(app, "Mindmap file unavailable");
            }
            return buildWebStage(app, buildImageHtml(app, url, title), box);
        }

        String html = "reactflow".equals(type)
                ? buildReactFlowHtml(app, code)
                : buildMermaidHtml(app, code);
        return buildWebStage(app, html, box);
    }

    private static View buildPdfBox(MainActivity app, String url) {
        LinearLayout box = app.column();
        box.setGravity(Gravity.CENTER);
        box.setPadding(app.dp(16), app.dp(16), app.dp(16), app.dp(16));
        box.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.68f, false));
        if (url == null || url.trim().isEmpty()) {
            box.addView(app.text("Mindmap file unavailable", 13, app.WARN, false));
            return box;
        }
        String resolved = resolvePublicUrl(url);
        if (resolved != null && resolved.startsWith("https://")) {
            LinearLayout holder = app.column();
            box.addView(holder, new LinearLayout.LayoutParams(-1, -2));
            holder.addView(app.text("Loading PDF mind map…", 13, app.MUTED, false));
            app.runBg(() -> {
                File tmp = new File(app.getCacheDir(), "mindmap_" + Integer.toHexString(resolved.hashCode()) + ".pdf");
                if (!tmp.exists() || tmp.length() == 0) {
                    java.net.URL u = new java.net.URL(resolved);
                    javax.net.ssl.HttpsURLConnection c = (javax.net.ssl.HttpsURLConnection) u.openConnection();
                    c.setConnectTimeout(12000);
                    c.setReadTimeout(20000);
                    try (java.io.InputStream in = c.getInputStream(); java.io.FileOutputStream out = new java.io.FileOutputStream(tmp)) {
                        byte[] buf = new byte[8192];
                        int n;
                        while ((n = in.read(buf)) != -1) out.write(buf, 0, n);
                    } finally { c.disconnect(); }
                }
                return tmp;
            }, file -> {
                holder.removeAllViews();
                try {
                    Slides.show(app, file, "Mind map", 1, true, "mindmap.pdf", null);
                } catch (Exception e) {
                    holder.addView(app.text("Mindmap file unavailable", 13, app.WARN, false));
                }
            }, err -> {
                holder.removeAllViews();
                holder.addView(app.text("Mindmap file unavailable", 13, app.WARN, false));
            });
            app.button(box, "Open or download PDF", false, () -> {
                try { app.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(resolved))); } catch (Exception ignored) {}
            });
        } else {
            box.addView(app.text("Mindmap file unavailable", 13, app.WARN, false));
        }
        return box;
    }

    private static String resolvePublicUrl(String url) {
        if (url == null) return null;
        if (url.startsWith("storage://mindmaps/")) {
            String path = url.substring("storage://mindmaps/".length());
            return BuildConfig.ENDPOINT + "/storage/v1/object/public/mindmaps/" + path;
        }
        return url;
    }

    private static View unavailableBanner(MainActivity app, String msg) {
        LinearLayout box = app.column();
        box.setGravity(Gravity.CENTER);
        box.setPadding(app.dp(16), app.dp(16), app.dp(16), app.dp(16));
        box.setBackground(app.strokeBg(app.NEG_SOFT, app.NEG, 12));
        box.addView(app.text(msg, 13, app.NEG, false));
        return box;
    }

    @SuppressLint({"SetJavaScriptEnabled", "ClickableViewAccessibility"})
    private static View buildWebStage(MainActivity app, String html, FrameLayout box) {
        final WebView wv;
        try {
            wv = new WebView(app);
        } catch (Throwable headlessUnitTest) {
            TextView fallback = app.text("Diagram preview", 13, app.MUTED, false);
            fallback.setGravity(Gravity.CENTER);
            box.addView(fallback, new FrameLayout.LayoutParams(-1, -1));
            return box;
        }
        wv.setBackgroundColor(app.PAPER);
        wv.setVerticalScrollBarEnabled(false);
        wv.setHorizontalScrollBarEnabled(false);
        WebSettings ws = wv.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setDomStorageEnabled(false);
        ws.setBuiltInZoomControls(false);
        ws.setDisplayZoomControls(false);

        // Let multi-directional pan/pinch inside the mindmap claim touches from outer ScrollView
        wv.setOnTouchListener((v, ev) -> {
            if (v.getParent() != null) v.getParent().requestDisallowInterceptTouchEvent(true);
            return false;
        });

        wv.loadDataWithBaseURL("file:///android_asset/", html, "text/html", "UTF-8", null);
        box.addView(wv, new FrameLayout.LayoutParams(-1, -1));

        LinearLayout tools = app.rowLayout();
        tools.setPadding(app.dp(4), app.dp(4), app.dp(4), app.dp(4));
        tools.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 10, 0.78f, false));
        tools.setElevation(app.dp(2));
        addToolIcon(app, tools, R.drawable.ic_zoom_in, "Zoom in diagram", () -> wv.evaluateJavascript("window.zoomBy && window.zoomBy(1.4);", null));
        addToolIcon(app, tools, R.drawable.ic_zoom_out, "Zoom out diagram", () -> wv.evaluateJavascript("window.zoomBy && window.zoomBy(0.72);", null));
        addToolIcon(app, tools, R.drawable.ic_rotate_ccw, "Reset diagram zoom", () -> wv.evaluateJavascript("window.resetView && window.resetView();", null));

        FrameLayout.LayoutParams tlp = new FrameLayout.LayoutParams(-2, -2, Gravity.TOP | Gravity.END);
        tlp.setMargins(0, app.dp(8), app.dp(8), 0);
        box.addView(tools, tlp);
        return box;
    }

    private static void addToolIcon(MainActivity app, LinearLayout parent, int iconRes, String desc, Runnable onClick) {
        ImageView btn = app.glyph(iconRes, app.MUTED);
        btn.setContentDescription(desc);
        btn.setPadding(app.dp(9), app.dp(9), app.dp(9), app.dp(9));
        app.interactive(btn, onClick);
        parent.addView(btn, app.dp(36), app.dp(36));
    }

    private static String hex(int color) {
        return String.format("#%06X", (0xFFFFFF & color));
    }

    static String buildMermaidHtml(MainActivity app, String code) {
        String safeCode = JSONObject.quote(code == null ? "" : code);
        String theme = app.isDark() ? "dark" : "default";
        String bg = hex(app.PAPER);
        String fg = hex(app.INK);
        String errFg = hex(app.NEG);
        String errBg = hex(app.NEG_SOFT);
        return "<!doctype html><html><head><meta charset='utf-8'>"
                + "<meta name='viewport' content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no'>"
                + "<style>"
                + "html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:" + bg + ";color:" + fg + ";font-family:sans-serif;touch-action:none;user-select:none;}"
                + "#stage{position:relative;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;}"
                + "#content{transform-origin:0 0;position:absolute;left:0;top:0;padding:16px;}"
                + "#content svg{display:block;max-width:none !important;height:auto !important;}"
                + ".err{margin:16px;padding:12px;border-radius:10px;background:" + errBg + ";color:" + errFg + ";font-size:12px;line-height:1.45;}"
                + "</style>"
                + "<script src='file:///android_asset/mermaid.min.js'></script>"
                + "</head><body><div id='stage'><div id='content'></div></div><script>"
                + "var code = " + safeCode + ".trim();"
                + "var content = document.getElementById('content');"
                + "var stage = document.getElementById('stage');"
                + "var scale = 1, fitScale = 1, tx = 0, ty = 0, bw = 300, bh = 300, lastSw = 0, lastSh = 0;"
                + "function maxZoom(){ return Math.max(10, 12 * fitScale); }"
                + "function apply(){ content.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')'; }"
                + "window.resetView = function(){"
                + "  var sw = stage.clientWidth || 320, sh = stage.clientHeight || 360;"
                + "  lastSw = sw; lastSh = sh;"
                + "  fitScale = Math.min(1, Math.min((sw - 20) / Math.max(1, bw), (sh - 20) / Math.max(1, bh)));"
                + "  if (!(fitScale > 0)) fitScale = 1;"
                + "  scale = Math.min(1.0, Math.max(fitScale, Math.min(0.88, Math.max(0.68, fitScale * 1.85))));"
                + "  tx = (sw - bw * scale) / 2; ty = (sh - bh * scale) / 2;"
                + "  apply();"
                + "};"
                + "window.zoomBy = function(f){"
                + "  var sw = stage.clientWidth || 320, sh = stage.clientHeight || 360;"
                + "  var cx = sw / 2, cy = sh / 2;"
                + "  var next = Math.max(0.4 * fitScale, Math.min(maxZoom(), scale * f));"
                + "  var r = next / scale; tx = cx - (cx - tx) * r; ty = cy - (cy - ty) * r; scale = next; apply();"
                + "};"
                + "var mode = '', sx = 0, sy = 0, stx = 0, sty = 0, sd = 0, ss = 1, fcx = 0, fcy = 0;"
                + "function dist(a,b){ return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); }"
                + "stage.addEventListener('touchstart', function(e){"
                + "  if(e.touches.length === 1){ mode='pan'; sx=e.touches[0].clientX; sy=e.touches[0].clientY; stx=tx; sty=ty; }"
                + "  else if(e.touches.length === 2){ mode='pinch'; sd=dist(e.touches[0], e.touches[1])||1; ss=scale;"
                + "    var rect=stage.getBoundingClientRect();"
                + "    fcx=((e.touches[0].clientX+e.touches[1].clientX)/2)-rect.left;"
                + "    fcy=((e.touches[0].clientY+e.touches[1].clientY)/2)-rect.top; stx=tx; sty=ty; }"
                + "}, {passive:false});"
                + "stage.addEventListener('touchmove', function(e){"
                + "  e.preventDefault();"
                + "  if(mode==='pan' && e.touches.length===1){ tx=stx+(e.touches[0].clientX-sx); ty=sty+(e.touches[0].clientY-sy); apply(); }"
                + "  else if(mode==='pinch' && e.touches.length===2){"
                + "    var d=dist(e.touches[0], e.touches[1])||1;"
                + "    var next=Math.max(0.4*fitScale, Math.min(maxZoom(), ss*(d/sd)));"
                + "    var r=next/ss; tx=fcx-(fcx-stx)*r; ty=fcy-(fcy-sty)*r; scale=next; apply();"
                + "  }"
                + "}, {passive:false});"
                + "async function boot(){"
                + "  if(!code){ stage.innerHTML=\"<div class='err'><b>Mermaid syntax error</b><br>No Mermaid diagram code provided.</div>\"; return; }"
                + "  try{"
                + "    mermaid.initialize({ startOnLoad:false, theme:" + JSONObject.quote(theme) + ", securityLevel:'strict', flowchart:{ htmlLabels:true, curve:'basis' } });"
                + "    var res = await mermaid.render('air_mermaid_svg', code);"
                + "    content.innerHTML = res.svg;"
                + "    var svg = content.querySelector('svg');"
                + "    if(svg){"
                + "      var vb = svg.viewBox && svg.viewBox.baseVal;"
                + "      var rawW = svg.getAttribute('width') || '';"
                + "      var rawH = svg.getAttribute('height') || '';"
                + "      var bb = null;"
                + "      try { bb = svg.getBBox(); } catch(ignore){}"
                + "      var wAttr = (vb && vb.width > 0) ? vb.width"
                + "        : (rawW && rawW.indexOf('%') < 0 && parseFloat(rawW) > 0) ? parseFloat(rawW)"
                + "        : (bb && bb.width > 0) ? bb.width"
                + "        : svg.getBoundingClientRect().width || 300;"
                + "      var hAttr = (vb && vb.height > 0) ? vb.height"
                + "        : (rawH && rawH.indexOf('%') < 0 && parseFloat(rawH) > 0) ? parseFloat(rawH)"
                + "        : (bb && bb.height > 0) ? bb.height"
                + "        : svg.getBoundingClientRect().height || 300;"
                + "      svg.style.width = wAttr + 'px'; svg.style.height = hAttr + 'px';"
                + "      svg.style.maxWidth = 'none';"
                + "      bw = wAttr + 32; bh = hAttr + 32;"
                + "    }"
                + "    requestAnimationFrame(function(){ window.resetView(); });"
                + "    if(window.ResizeObserver){ new ResizeObserver(function(){ var sw=stage.clientWidth, sh=stage.clientHeight; if(sw>0 && sh>0 && (Math.abs(sw-lastSw)>8 || Math.abs(sh-lastSh)>8)) window.resetView(); }).observe(stage); }"
                + "    window.addEventListener('resize', function(){ window.resetView(); });"
                + "  }catch(err){"
                + "    stage.innerHTML=\"<div class='err'><b>Mermaid syntax error</b><br>\" + String(err && err.message || err) + \"</div>\";"
                + "  }"
                + "}"
                + "boot();"
                + "</script></body></html>";
    }

    private static String buildReactFlowHtml(MainActivity app, String jsonText) {
        String bg = hex(app.PAPER);
        String fg = hex(app.INK);
        String card = hex(app.WHITE);
        String border = hex(app.LINE);
        String errFg = hex(app.NEG);
        String errBg = hex(app.NEG_SOFT);
        return "<!doctype html><html><head><meta charset='utf-8'>"
                + "<meta name='viewport' content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no'>"
                + "<style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:" + bg + ";color:" + fg + ";font-family:sans-serif;touch-action:none;}"
                + "#stage{position:relative;width:100%;height:100%;overflow:hidden;}"
                + "#content{transform-origin:0 0;position:absolute;left:0;top:0;}"
                + ".err{margin:16px;padding:12px;border-radius:10px;background:" + errBg + ";color:" + errFg + ";font-size:12px;}"
                + "</style></head><body><div id='stage'><div id='content'></div></div><script>"
                + "var raw=" + JSONObject.quote(jsonText == null ? "" : jsonText) + ";"
                + "var stage=document.getElementById('stage'), content=document.getElementById('content');"
                + "var scale=1, fitScale=1, tx=0, ty=0, bw=300, bh=300;"
                + "function apply(){ content.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')'; }"
                + "window.resetView=function(){ var sw=stage.clientWidth||320, sh=stage.clientHeight||360; fitScale=Math.min(1,Math.min((sw-20)/bw,(sh-20)/bh)); if(!(fitScale>0)) fitScale=1; scale=Math.min(1.0,Math.max(fitScale,Math.min(0.88,Math.max(0.68,fitScale*1.85)))); tx=(sw-bw*scale)/2; ty=(sh-bh*scale)/2; apply(); };"
                + "window.zoomBy=function(f){ var sw=stage.clientWidth||320, sh=stage.clientHeight||360, next=Math.max(0.4*fitScale,Math.min(Math.max(10,12*fitScale),scale*f)), r=next/scale; tx=sw/2-(sw/2-tx)*r; ty=sh/2-(sh/2-ty)*r; scale=next; apply(); };"
                + "try{"
                + "  var data=JSON.parse(raw);"
                + "  if(!Array.isArray(data.nodes)||!Array.isArray(data.edges)) throw new Error('JSON must include \"nodes\" and \"edges\" arrays.');"
                + "  var minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity,map={};"
                + "  data.nodes.forEach(function(n){ var x=(n.position&&n.position.x)||0, y=(n.position&&n.position.y)||0; map[n.id]={x:x,y:y,label:(n.data&&n.data.label)||n.id}; minX=Math.min(minX,x); minY=Math.min(minY,y); maxX=Math.max(maxX,x+180); maxY=Math.max(maxY,y+60); });"
                + "  if(!isFinite(minX)){minX=0;minY=0;maxX=300;maxY=200;}"
                + "  bw=(maxX-minX)+60; bh=(maxY-minY)+60;"
                + "  var svg='<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"'+bw+'\" height=\"'+bh+'\">';"
                + "  data.edges.forEach(function(e){ var a=map[e.source], b=map[e.target]; if(!a||!b) return; var x1=a.x-minX+90, y1=a.y-minY+40, x2=b.x-minX+90, y2=b.y-minY+10; svg+='<path d=\"M'+x1+','+y1+' C'+x1+','+((y1+y2)/2)+' '+x2+','+((y1+y2)/2)+' '+x2+','+y2+'\" stroke=\"" + border + "\" stroke-width=\"2\" fill=\"none\"/>'; });"
                + "  data.nodes.forEach(function(n){ var m=map[n.id], x=m.x-minX+20, y=m.y-minY+20; svg+='<rect x=\"'+x+'\" y=\"'+y+'\" rx=\"8\" width=\"140\" height=\"42\" fill=\"" + card + "\" stroke=\"" + border + "\"/>';"
                + "    svg+='<text x=\"'+(x+70)+'\" y=\"'+(y+25)+'\" text-anchor=\"middle\" font-size=\"12\" fill=\"" + fg + "\">'+String(m.label).replace(/[<&>]/g,'')+'</text>'; });"
                + "  svg+='</svg>'; content.innerHTML=svg; requestAnimationFrame(window.resetView);"
                + "}catch(err){ stage.innerHTML=\"<div class='err'><b>React Flow JSON error</b><br>\"+String(err.message||err)+\"</div>\"; }"
                + "</script></body></html>";
    }

    private static String buildImageHtml(MainActivity app, String rawUrl, String title) {
        String resolved = resolvePublicUrl(rawUrl);
        String bg = hex(app.PAPER);
        return "<!doctype html><html><head><meta charset='utf-8'>"
                + "<meta name='viewport' content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no'>"
                + "<style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:" + bg + ";touch-action:none;}"
                + "#stage{position:relative;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;}"
                + "#img{max-width:100%;max-height:100%;transform-origin:center center;}</style></head><body><div id='stage'>"
                + "<img id='img' src=" + JSONObject.quote(resolved == null ? "" : resolved) + " alt=" + JSONObject.quote(title == null ? "" : title) + "/>"
                + "</div><script>"
                + "var img=document.getElementById('img'), stage=document.getElementById('stage'), s=1, tx=0, ty=0, m='', sx=0, sy=0, stx=0, sty=0, sd=0, ss=1;"
                + "function dist(a,b){ return Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY); }"
                + "function apply(){img.style.transform='translate('+tx+'px,'+ty+'px) scale('+s+')';}"
                + "window.zoomBy=function(f){s=Math.max(0.5,Math.min(12,s*f));apply();};"
                + "window.resetView=function(){s=1;tx=0;ty=0;apply();};"
                + "stage.addEventListener('touchstart', function(e){"
                + "  if(e.touches.length===1){m='pan';sx=e.touches[0].clientX;sy=e.touches[0].clientY;stx=tx;sty=ty;}"
                + "  else if(e.touches.length===2){m='pinch';sd=dist(e.touches[0],e.touches[1])||1;ss=s;}"
                + "}, {passive:false});"
                + "stage.addEventListener('touchmove', function(e){"
                + "  e.preventDefault();"
                + "  if(m==='pan'&&e.touches.length===1){tx=stx+(e.touches[0].clientX-sx);ty=sty+(e.touches[0].clientY-sy);apply();}"
                + "  else if(m==='pinch'&&e.touches.length===2){s=Math.max(0.5,Math.min(12,ss*((dist(e.touches[0],e.touches[1])||1)/sd)));apply();}"
                + "}, {passive:false});"
                + "</script></body></html>";
    }
}
