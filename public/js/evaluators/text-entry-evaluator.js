/*
 Evaluates text-entry questions using the application's
 exact-match normalization rules and returns a standardized
 evaluation result ({ correct, score, feedback })
 */

import {
    normalizeAnswer
} from "../normalization/answer-normalizer.js";

export const textEntryEvaluator = {
    evaluate({ question, answer }) {
        const submitted = normalizeAnswer(answer);
        
        const expected = normalizeAnswer(
            question.answer
        );
        
        const correct = submitted === expected;
        
        return {
            correct,
            score: correct ? 1 : 0,
            feedback: null,
        };
    },
};