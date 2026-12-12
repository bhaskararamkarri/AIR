package dev.air.study;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Converts inline ($...$) and display ($$...$$) LaTeX notation used across
 * AIR synopses, revision cards, and questions into clean Unicode typography
 * for native Android TextViews and Markwon.
 */
final class MathFormat {
    private static final Pattern HTML_COMMENT = Pattern.compile("(?s)<!--.*?-->");
    private static final Pattern MATH_SPAN = Pattern.compile("\\$\\$([\\s\\S]+?)\\$\\$|(?<!\\\\)\\$([^\\$\\n]+?)(?<!\\\\)\\$");
    private static final Pattern FRAC = Pattern.compile("\\\\d?frac\\{([^{}]+)\\}\\{([^{}]+)\\}");
    private static final Pattern SQRT_OPT = Pattern.compile("\\\\sqrt\\[([^\\]]+)\\]\\{([^{}]+)\\}");
    private static final Pattern SQRT = Pattern.compile("\\\\sqrt\\{([^{}]+)\\}");
    private static final Pattern XARROW = Pattern.compile("\\\\xrightarrow\\{([^{}]+)\\}");
    private static final Pattern TEXT_WRAP = Pattern.compile("\\\\(?:text|mathcal|mathrm|mathbf|ce|vec|hat|widehat|bar|overline|underline)\\{([^{}]+)\\}");
    private static final Pattern CMD = Pattern.compile("\\\\([A-Za-z]+)");
    private static final Pattern SUP_BRACED = Pattern.compile("\\^\\{([^{}]+)\\}");
    private static final Pattern SUB_BRACED = Pattern.compile("_\\{([^{}]+)\\}");
    private static final Pattern SUP_SINGLE = Pattern.compile("\\^([0-9a-zA-Z+\\-])");
    private static final Pattern SUB_SINGLE = Pattern.compile("_([0-9aehijklmnoprstuvx+\\-])");

    private static final Map<String, String> SYMBOLS = new HashMap<>();
    private static final Map<Character, Character> SUP = new HashMap<>();
    private static final Map<Character, Character> SUB = new HashMap<>();

    static {
        SYMBOLS.put("alpha", "α"); SYMBOLS.put("beta", "β"); SYMBOLS.put("gamma", "γ");
        SYMBOLS.put("delta", "δ"); SYMBOLS.put("Delta", "Δ"); SYMBOLS.put("epsilon", "ε");
        SYMBOLS.put("varepsilon", "ε"); SYMBOLS.put("eta", "η"); SYMBOLS.put("theta", "θ");
        SYMBOLS.put("kappa", "κ"); SYMBOLS.put("lambda", "λ"); SYMBOLS.put("Lambda", "Λ");
        SYMBOLS.put("mu", "μ"); SYMBOLS.put("nu", "ν"); SYMBOLS.put("pi", "π");
        SYMBOLS.put("Pi", "Π"); SYMBOLS.put("rho", "ρ"); SYMBOLS.put("sigma", "σ");
        SYMBOLS.put("tau", "τ"); SYMBOLS.put("phi", "φ"); SYMBOLS.put("Phi", "Φ");
        SYMBOLS.put("chi", "χ"); SYMBOLS.put("omega", "ω"); SYMBOLS.put("Omega", "Ω");
        SYMBOLS.put("AA", "Å"); SYMBOLS.put("to", "→"); SYMBOLS.put("rightarrow", "→");
        SYMBOLS.put("Rightarrow", "⇒"); SYMBOLS.put("implies", "⇒"); SYMBOLS.put("leftarrow", "←");
        SYMBOLS.put("leftrightarrow", "↔"); SYMBOLS.put("Leftrightarrow", "⇔");
        SYMBOLS.put("rightleftharpoons", "⇌"); SYMBOLS.put("uparrow", "↑");
        SYMBOLS.put("downarrow", "↓"); SYMBOLS.put("times", "×"); SYMBOLS.put("cdot", "·");
        SYMBOLS.put("pm", "±"); SYMBOLS.put("mp", "∓"); SYMBOLS.put("approx", "≈");
        SYMBOLS.put("equiv", "≡"); SYMBOLS.put("sim", "∼"); SYMBOLS.put("propto", "∝");
        SYMBOLS.put("le", "≤"); SYMBOLS.put("ge", "≥"); SYMBOLS.put("ne", "≠");
        SYMBOLS.put("ll", "≪"); SYMBOLS.put("gg", "≫"); SYMBOLS.put("circ", "°");
        SYMBOLS.put("angle", "∠"); SYMBOLS.put("perp", "⊥"); SYMBOLS.put("infty", "∞");
        SYMBOLS.put("partial", "∂"); SYMBOLS.put("nabla", "∇"); SYMBOLS.put("int", "∫");
        SYMBOLS.put("oint", "∮"); SYMBOLS.put("sum", "∑"); SYMBOLS.put("oplus", "⊕");
        SYMBOLS.put("dots", "…"); SYMBOLS.put("langle", "⟨"); SYMBOLS.put("rangle", "⟩");
        SYMBOLS.put("qquad", "  "); SYMBOLS.put("quad", " "); SYMBOLS.put("left", "");
        SYMBOLS.put("right", ""); SYMBOLS.put("sqrt", "√");

        String supKeys = "0123456789+-=()nin";
        String supVals = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱⁿ";
        for (int i = 0; i < supKeys.length(); i++) SUP.put(supKeys.charAt(i), supVals.charAt(i));
        String[] extraSup = {"aᵃ", "bᵇ", "cᶜ", "dᵈ", "eᵉ", "fᶠ", "gᵍ", "hʰ", "jʲ", "kᵏ", "lˡ", "mᵐ", "oᵒ", "pᵖ", "rʳ", "sˢ", "tᵗ", "uᵘ", "vᵛ", "wʷ", "xˣ", "yʸ", "zᶻ"};
        for (String p : extraSup) SUP.put(p.charAt(0), p.charAt(1));

        String subKeys = "0123456789+-=()aehijklmnoprstuvx";
        String subVals = "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ";
        for (int i = 0; i < subKeys.length(); i++) SUB.put(subKeys.charAt(i), subVals.charAt(i));
    }

    private MathFormat() {}

    static String formatMarkdown(String raw) {
        if (raw == null || raw.isEmpty()) return "";
        String clean = HTML_COMMENT.matcher(raw).replaceAll("");
        if (!clean.contains("$")) return clean.replace("\\$", "$");
        Matcher m = MATH_SPAN.matcher(clean);
        StringBuffer out = new StringBuffer();
        while (m.find()) {
            boolean display = m.group(1) != null;
            String expr = renderMath(display ? m.group(1) : m.group(2));
            String rep = display ? "\n\n**" + expr.trim() + "**\n\n" : expr;
            m.appendReplacement(out, Matcher.quoteReplacement(rep));
        }
        m.appendTail(out);
        return out.toString().replace("\\$", "$");
    }

    static String formatPlain(String raw) {
        if (raw == null || raw.isEmpty()) return "";
        String clean = HTML_COMMENT.matcher(raw).replaceAll("");
        if (!clean.contains("$") && !clean.contains("\\")) return clean;
        Matcher m = MATH_SPAN.matcher(clean);
        StringBuffer out = new StringBuffer();
        while (m.find()) {
            boolean display = m.group(1) != null;
            String expr = renderMath(display ? m.group(1) : m.group(2));
            m.appendReplacement(out, Matcher.quoteReplacement(expr));
        }
        m.appendTail(out);
        return out.toString().replace("\\$", "$");
    }

    private static String renderMath(String s) {
        String r = s.trim();
        for (int pass = 0; pass < 3; pass++) {
            r = FRAC.matcher(r).replaceAll("($1)/($2)");
            r = SQRT_OPT.matcher(r).replaceAll("$1√($2)");
            r = SQRT.matcher(r).replaceAll("√($1)");
            r = XARROW.matcher(r).replaceAll("—$1→");
            r = TEXT_WRAP.matcher(r).replaceAll("$1");
        }
        Matcher cmd = CMD.matcher(r);
        StringBuffer sb = new StringBuffer();
        while (cmd.find()) {
            String key = cmd.group(1);
            String val = SYMBOLS.get(key);
            cmd.appendReplacement(sb, Matcher.quoteReplacement(val != null ? val : key));
        }
        cmd.appendTail(sb);
        r = sb.toString();

        r = replaceScript(r, SUP_BRACED, SUP, "^");
        r = replaceScript(r, SUB_BRACED, SUB, "_");
        r = replaceScript(r, SUP_SINGLE, SUP, "^");
        r = replaceScript(r, SUB_SINGLE, SUB, "_");
        return r.replace("{", "").replace("}", "").replaceAll("\\s+", " ").trim();
    }

    private static String replaceScript(String input, Pattern pat, Map<Character, Character> map, String prefix) {
        Matcher m = pat.matcher(input);
        StringBuffer sb = new StringBuffer();
        while (m.find()) {
            String body = m.group(1);
            StringBuilder mapped = new StringBuilder();
            boolean allOk = !body.isEmpty();
            for (int i = 0; i < body.length(); i++) {
                char c = body.charAt(i);
                if (c == ' ') continue;
                Character u = map.get(c);
                if (u == null) { allOk = false; break; }
                mapped.append(u);
            }
            String rep = allOk ? mapped.toString() : prefix + body;
            m.appendReplacement(sb, Matcher.quoteReplacement(rep));
        }
        m.appendTail(sb);
        return sb.toString();
    }
}
