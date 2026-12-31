// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {setThemeDefaults} from 'mattermost-redux/utils/theme_utils';

import {alkafeelDark, alkafeelLight, getThemeExtras} from './alkafeel_themes';
import Preferences from './preferences';

function luminance(hex: string) {
    const [red, green, blue] = [1, 3, 5].map((i) => {
        const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
        return channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
    });
    return (0.2126 * red) + (0.7152 * green) + (0.0722 * blue);
}

function contrast(a: string, b: string) {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
}

describe('Alkafeel themes', () => {
    const themes = [['light', alkafeelLight], ['dark', alkafeelDark]] as const;

    test.each(themes)('%s theme only uses properties from the Mattermost theme schema', (name, theme) => {
        expect(Object.keys(theme).sort()).toEqual(Object.keys(Preferences.THEMES.denim).sort());

        for (const [key, value] of Object.entries(theme)) {
            if (key !== 'type' && key !== 'codeTheme') {
                expect(value).toMatch(/^#[0-9A-F]{6}$/i);
            }
        }
    });

    test.each(themes)('%s theme has readable text', (name, theme) => {
        const extras = getThemeExtras(theme)!;

        expect(contrast(theme.centerChannelColor, theme.centerChannelBg)).toBeGreaterThan(7);
        expect(contrast(theme.centerChannelColor, extras.surface)).toBeGreaterThan(7);
        expect(contrast(theme.linkColor, theme.centerChannelBg)).toBeGreaterThan(4.5);
        expect(contrast(theme.buttonColor, theme.buttonBg)).toBeGreaterThan(4.5);
        expect(contrast(theme.sidebarText, theme.sidebarBg)).toBeGreaterThan(7);
        expect(contrast(theme.mentionColor, theme.mentionBg)).toBeGreaterThan(4.5);
        expect(contrast(theme.mentionHighlightLink, theme.mentionHighlightBg)).toBeGreaterThan(4.5);

        for (const semantic of [extras.success, extras.warning, extras.danger, extras.info]) {
            expect(contrast(extras.onSemantic, semantic)).toBeGreaterThan(4.5);
        }
    });

    test('System Default follows the system color scheme', () => {
        const light = setThemeDefaults(Preferences.THEMES.system, 'light');
        const dark = setThemeDefaults(Preferences.THEMES.system, 'dark');

        expect(light).toEqual({...alkafeelLight, type: 'System Default'});
        expect(dark).toEqual({...alkafeelDark, type: 'System Default'});
        expect(getThemeExtras(light)?.colorScheme).toBe('light');
        expect(getThemeExtras(dark)?.colorScheme).toBe('dark');
    });

    test('other themes have no extra tokens', () => {
        expect(getThemeExtras(Preferences.THEMES.denim)).toBeUndefined();
        expect(getThemeExtras({...alkafeelLight, type: 'custom'})).toBeUndefined();
    });
});
