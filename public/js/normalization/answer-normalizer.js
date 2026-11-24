export const DEFAULT_OPTIONS = {
    trim: true,
    whitespace: true,
    lineEndings: true,
    quotes: true,
    semicolons: true,
    caseSensitive: true,
};

export const NORMALIZATION_PRESETS = {
    TEXT_ENTRY: {
        trim: true,
        whitespace: true,
        lineEndings: true,
        quotes: true,
        semicolons: true,        
    },
};

export function normalizeAnswer(answer, options = {}) {
    const rules = {
        ...DEFAULT_OPTIONS,
        ...options,
    };

    if (typeof answer !== "string") {
        return "";
    }

    let value = answer;

    // rule processing here
    if (rules.lineEndings) {
        value = value
            .replace(/\r\n/g, "\n")
            .replace(/\r/g, "\n");
    }

    if (rules.quotes) {
        value = value
            .replace(/[‘’]/g, "'")
            .replace(/[“”]/g, '"');
    }

    if (rules.whitespace) {
        value = value.replace(/\s+/g, " ");
    }

    if (rules.trim) {
        value = value.trim();
    }

    if (rules.semicolons) {
        value = value.replace(/;+$/, "");
    }

    return value;
};