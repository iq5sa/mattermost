// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

// eslint-disable-next-line @typescript-eslint/no-require-imports
const postcss = require('postcss');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const rtlcss = require('rtlcss');

function splitSelectors(selectorList) {
    const selectors = [];
    let selector = '';
    let bracketDepth = 0;
    let parenthesisDepth = 0;
    let quote;
    let escaped = false;

    for (const character of selectorList) {
        if (escaped) {
            selector += character;
            escaped = false;
            continue;
        }

        if (character === '\\') {
            selector += character;
            escaped = true;
            continue;
        }

        if (quote) {
            selector += character;
            if (character === quote) {
                quote = undefined;
            }
            continue;
        }

        if ((character === '"' || character === '\'')) {
            quote = character;
        } else if (character === '[') {
            bracketDepth++;
        } else if (character === ']') {
            bracketDepth--;
        } else if (character === '(') {
            parenthesisDepth++;
        } else if (character === ')') {
            parenthesisDepth--;
        } else if (character === ',' && bracketDepth === 0 && parenthesisDepth === 0) {
            selectors.push(selector.trim());
            selector = '';
            continue;
        }

        selector += character;
    }

    if (selector.trim()) {
        selectors.push(selector.trim());
    }

    return selectors;
}

function scopeRTLSelector(selector) {
    if ((/^:root(?:$|[\s.#:[>+~])/).test(selector)) {
        return selector.replace(/^:root/, ':root[dir="rtl"]');
    }

    if ((/^html(?:$|[\s.#:[>+~])/).test(selector)) {
        if ((/^html\[dir=["']rtl["']\]/).test(selector)) {
            return selector;
        }
        return selector.replace(/^html/, 'html[dir="rtl"]');
    }

    return `html[dir="rtl"] ${selector}`;
}

function transformRTL(css) {
    const transformedCSS = rtlcss.process(css);
    if (transformedCSS === css) {
        return css;
    }

    const rtlRoot = postcss.parse(transformedCSS);

    rtlRoot.walkRules((rule) => {
        let parent = rule.parent;
        while (parent && parent.type !== 'root') {
            if (parent.type === 'atrule' && (/keyframes$/i).test(parent.name)) {
                return;
            }
            parent = parent.parent;
        }

        rule.selector = splitSelectors(rule.selector).map(scopeRTLSelector).join(', ');
    });

    return rtlRoot.toString();
}

module.exports = function rtlcssLoader(source, inputSourceMap) {
    this.cacheable?.();

    const scopedRTL = transformRTL(source);
    if (scopedRTL === source) {
        this.callback(null, source, inputSourceMap);
        return;
    }

    this.callback(null, `${source}\n${scopedRTL}`, inputSourceMap);
};

module.exports.transformRTL = transformRTL;
