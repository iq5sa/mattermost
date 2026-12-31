// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React, {useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import {GeneralTypes} from 'mattermost-redux/action_types';
import {getDefaultTheme, getTheme} from 'mattermost-redux/selectors/entities/preferences';

import {applyTheme} from 'utils/utils';

import type {GlobalState} from 'types/store';

import {ThemeContext} from './theme_context';

const DARK_COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)';

export default function ThemeProvider({children}: {children: React.ReactNode}) {
    const dispatch = useDispatch();

    // Keep track of the OS color scheme so that the System Default theme can follow it. This is a layout effect so that
    // the correct colors are already in place for the first paint.
    useLayoutEffect(() => {
        const mediaQuery = window.matchMedia?.(DARK_COLOR_SCHEME_QUERY);

        const updateColorScheme = () => {
            dispatch({
                type: GeneralTypes.SYSTEM_COLOR_SCHEME_CHANGED,
                data: mediaQuery?.matches ? 'dark' : 'light',
            });
        };

        updateColorScheme();

        mediaQuery?.addEventListener?.('change', updateColorScheme);

        return () => {
            mediaQuery?.removeEventListener?.('change', updateColorScheme);
        };
    }, [dispatch]);

    // This keeps track of if we're in a themed part of the app. Realistically, it should only ever be 0 (unthemed) or
    // 1 (themed), but using a counter lets us handle cases where the start/stop functions are called multiple times or
    // in the wrong order.
    const [usingUserTheme, setUsingUserTheme] = useState(0);

    const theme = useSelector((state: GlobalState) => {
        if (usingUserTheme > 0) {
            return getTheme(state);
        }

        return getDefaultTheme(state);
    });

    useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    const context = useMemo(() => ({
        startUsingUserTheme: () => setUsingUserTheme((count) => count + 1),
        stopUsingUserTheme: () => setUsingUserTheme((count) => count - 1),
    }), []);

    return (
        <ThemeContext.Provider value={context}>
            {children}
        </ThemeContext.Provider>
    );
}
