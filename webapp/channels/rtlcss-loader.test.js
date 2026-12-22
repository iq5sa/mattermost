// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

const {transformRTL} = require('./rtlcss-loader');

describe('RTL CSS loader', () => {
    test('scopes mirrored styles to RTL and leaves keyframe selectors unscoped', () => {
        const css = [
            '.item, .item:is(.first, .second) { margin-left: 8px; text-align: left; }',
            ':root { --page-width: 100%; }',
            '@keyframes slide { from { left: 0; } to { left: 100%; } }',
        ].join('\n');

        const rtlCSS = transformRTL(css);

        expect(rtlCSS).toContain('html[dir="rtl"] .item, html[dir="rtl"] .item:is(.first, .second)');
        expect(rtlCSS).toContain('margin-right: 8px');
        expect(rtlCSS).toContain('text-align: right');
        expect(rtlCSS).toContain(':root[dir="rtl"]');
        expect(rtlCSS).toContain('@keyframes slide { from { right: 0; } to { right: 100%; } }');
        expect(rtlCSS).not.toContain('html[dir="rtl"] from');
    });
});
