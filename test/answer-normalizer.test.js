import test from "node:test";
import assert from "node:assert/strict";

import { 
    normalizeAnswer,
    DEFAULT_OPTIONS,
    NORMALIZATION_PRESETS,
 } from "../public/js/normalization/answer-normalizer.js";

test("exports expected default options", () => {
    assert.deepEqual(DEFAULT_OPTIONS, {
    trim: true,
    whitespace: true,
    lineEndings: true,
    quotes: true,
    semicolons: true,
    caseSensitive: true,
    });
});

test("exports text-entry normalization preset", () => {
  assert.deepEqual(NORMALIZATION_PRESETS.TEXT_ENTRY, {
    trim: true,
    whitespace: true,
    lineEndings: true,
    quotes: true,
    semicolons: true,
  });
});

test("trims leading whitespace", () => {
  assert.equal(
    normalizeAnswer("   answer"),
    "answer",
  );
});

test("trims trailing whitespace", () => {
    assert.equal(
        normalizeAnswer("answer    "),
        "answer",
    );
});

test("trims leading and trailing whitespace", () => {
    assert.equal(
        normalizeAnswer("   answer    "),
        "answer",
    );
});

test("collapse multiple spaces", () => {
    assert.equal(
        normalizeAnswer("hello    world"),
        "hello world",
    );
});

test("collapse whitespace around line breaks", () => {
    assert.equal(
        normalizeAnswer("hello \n\n\n world"),
        "hello world",
    );
});

test("preserves case", () => {
    assert.equal(
        normalizeAnswer("Answer"),
        "Answer",
    );
});

test("leaves unrelated punctuation unchanged", () => {
    assert.equal(
        normalizeAnswer("hello, world!"),
        "hello, world!",
    );
});

test("handles empty string safely", () => {
    assert.equal(
        normalizeAnswer(""),
        "",
    );
});

test("normalizes CRLF to LF", () => {
    assert.equal(
        normalizeAnswer("a\r\nb", {
            whitespace: false,
        }),
        "a\nb",
    );
});

test("normalizes CR to LF", () => {
    assert.equal(
        normalizeAnswer("a\rb", {
            whitespace: false,
        }),
        "a\nb",
    );
});

test("treats CRLF, CR, and LF as equivalent", () => {
    const lf = normalizeAnswer("a\nb", {
        whitespace: false,
    });

    const crlf = normalizeAnswer("a\r\nb", {
        whitespace: false,
    });

    const cr = normalizeAnswer("a\rb", {
        whitespace: false,
    });
    
    assert.equal(crlf, lf);
    assert.equal(cr, lf);
});

test("converts smart single quotes", () => {
    assert.equal(
        normalizeAnswer("‘hello’"),
        "'hello'",
    );
});

test("converts smart single quotes", () => {
    assert.equal(
        normalizeAnswer("“hello”"),
        "\"hello\"",
    );
});

test("preserves straight quotes", () => {
    assert.equal(
        normalizeAnswer("'hello'"),
        "'hello'",
    );

    assert.equal(
        normalizeAnswer("\"hello\""),
        "\"hello\"",
    );
});

test("removes a single trailing semicolon", () => {
    assert.equal(
        normalizeAnswer("answer;"),
        "answer",
    );
});

test("removes multiple trailing semicolons", () => {
    assert.equal(
        normalizeAnswer("answer;;"),
        "answer",
    );

    assert.equal(
        normalizeAnswer("answer;;;"),
        "answer",
    );
});

test("removes semicolons after trimming whitespace", () => {
    assert.equal(
        normalizeAnswer("answer;;   "),
        "answer",
    );
});

test("preserves semicolons that are not at the end", () => {
    assert.equal(
        normalizeAnswer("const x = 1; return x"),
        "const x = 1; return x",
    );
});

test("disabling whitespace normalization preserves internal whitespace", () => {
    assert.equal(
        normalizeAnswer("hello     world", {
            whitespace: false,
        }),
        "hello     world",
    );
});

test("disabling line-ending normalization preserves line endings", () => {
    assert.equal(
        normalizeAnswer("a\r\nb", {
            lineEndings: false,
            whitespace: false,
        }),
        "a\r\nb",
    );
});

test("disabling quote normalization preserves smart quotes", () => {
    assert.equal(
        normalizeAnswer("“hello”", {
            quotes: false,
        }),
        "“hello”",
    );
});

test("disabling semicolon normalization preserves trailing semicolons", () => {
    assert.equal(
        normalizeAnswer("answer;;", {
            semicolons: false,
        }),
        "answer;;"
    );
});

test("default and preset behavior are deterministic", () => {
    const input = "  “answer”;;  ";

    const defaultResult = normalizeAnswer(input);

    const presetResult = normalizeAnswer(
        input,
        NORMALIZATION_PRESETS.TEXT_ENTRY,   
    );

    assert.equal(defaultResult, presetResult);
});

test("does not lowercase values", () => {
    assert.notEqual(
        normalizeAnswer("Answer"),
        "answer",
    );
});

test("does not change different punctuation", () => {
    assert.notDeepEqual(
        normalizeAnswer("answer!"),
        normalizeAnswer("answer?"),
    );
});

test("does not remove internal semicolons", () => {
    assert.equal(
        normalizeAnswer("a;b;c"),
        "a;b;c",
    );
});

// **DEFENSIVE TESTS**
test("returns empty string for undefined", () => {
    assert.equal(
        normalizeAnswer(undefined),
        "",
    );
});

test("returns empty string for null", () => {
    assert.equal(
        normalizeAnswer(null),
        "",
    );
});

test("returns empty string for numbers", () => {
    assert.equal(
        normalizeAnswer(123),
        "",
    );
});

test("returns empty string for objects", () => {
    assert.equal(
        normalizeAnswer({ answer: "test" }),
        "",
    );
});