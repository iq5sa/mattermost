// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import {Preferences} from 'mattermost-redux/constants';
import type {Theme} from 'mattermost-redux/selectors/entities/preferences';

import {act, renderWithContext} from 'tests/react_testing_utils';
import {applyTheme} from 'utils/utils';

import ThemeProvider, {WithUserTheme} from './index';

jest.mock('utils/utils', () => ({
    ...jest.requireActual('utils/utils'),
    applyTheme: jest.fn(),
}));

describe('ThemeProvider', () => {
    const originalMatchMedia = window.matchMedia;
    let prefersDark: boolean;
    let listeners: Set<() => void>;

    beforeEach(() => {
        prefersDark = false;
        listeners = new Set();
        jest.mocked(applyTheme).mockClear();

        window.matchMedia = jest.fn(() => ({
            get matches() {
                return prefersDark;
            },
            addEventListener: (type: string, listener: () => void) => listeners.add(listener),
            removeEventListener: (type: string, listener: () => void) => listeners.delete(listener),
        })) as unknown as typeof window.matchMedia;
    });

    afterEach(() => {
        window.matchMedia = originalMatchMedia;
    });

    function renderThemeProvider(savedTheme?: Theme) {
        const myPreferences = savedTheme ? {
            'theme--': {user_id: 'user', category: 'theme', name: '', value: JSON.stringify(savedTheme)},
        } : {};

        return renderWithContext(
            <ThemeProvider>
                <WithUserTheme>{null}</WithUserTheme>
            </ThemeProvider>,
            {entities: {preferences: {myPreferences}}},
        );
    }

    function setPrefersDark(value: boolean) {
        act(() => {
            prefersDark = value;
            listeners.forEach((listener) => listener());
        });
    }

    const lastTheme = () => jest.mocked(applyTheme).mock.lastCall![0];

    test('follows the system color scheme by default without needing a refresh', () => {
        const {unmount} = renderThemeProvider();
        expect(lastTheme().centerChannelBg).toBe(Preferences.THEMES.alkafeel.centerChannelBg);

        setPrefersDark(true);
        expect(lastTheme().centerChannelBg).toBe(Preferences.THEMES['alkafeel-dark'].centerChannelBg);

        setPrefersDark(false);
        expect(lastTheme().centerChannelBg).toBe(Preferences.THEMES.alkafeel.centerChannelBg);

        unmount();
        expect(listeners.size).toBe(0);
    });

    test('ignores the system color scheme when the user chose a specific theme', () => {
        renderThemeProvider(Preferences.THEMES.alkafeel);

        setPrefersDark(true);
        expect(lastTheme()).toEqual(Preferences.THEMES.alkafeel);
    });
});
