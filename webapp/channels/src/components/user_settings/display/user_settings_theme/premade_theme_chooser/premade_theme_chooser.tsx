// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import {defineMessages, useIntl} from 'react-intl';

import {Preferences} from 'mattermost-redux/constants';
import type {Theme, ThemeKey} from 'mattermost-redux/selectors/entities/preferences';
import {changeOpacity, setThemeDefaults} from 'mattermost-redux/utils/theme_utils';

import ThemeThumbnail from '../theme_thumbnail';

type Props = {
    theme: Theme;
    updateTheme: (theme: Theme) => void;
    allowedThemes: string[];
    systemColorScheme?: 'light' | 'dark';
};

// Mattermost's own theme names are product names that aren't translated
const themeNames = defineMessages({
    system: {
        id: 'user.settings.display.theme.systemDefault',
        defaultMessage: 'System Default',
    },
    alkafeel: {
        id: 'user.settings.display.theme.alkafeelLight',
        defaultMessage: 'Al-Kafeel Emerald',
    },
    'alkafeel-dark': {
        id: 'user.settings.display.theme.alkafeelDark',
        defaultMessage: 'Dark Emerald',
    },
});

const PremadeThemeChooser = ({theme, updateTheme, allowedThemes = [], systemColorScheme}: Props) => {
    const {formatMessage} = useIntl();
    const premadeThemes = [];
    const hasAllowedThemes = allowedThemes.length > 0;

    for (const k in Preferences.THEMES) {
        if (Object.hasOwn(Preferences.THEMES, k)) {
            if (hasAllowedThemes && !allowedThemes.includes(k)) {
                continue;
            }

            const premadeTheme: Theme = {...setThemeDefaults(Preferences.THEMES[k as ThemeKey], systemColorScheme)};
            const themeName = k in themeNames ? formatMessage(themeNames[k as keyof typeof themeNames]) : premadeTheme.type;

            let activeClass = '';
            if (premadeTheme.type === theme.type) {
                activeClass = 'active';
            }

            premadeThemes.push(
                <div
                    className='col-xs-6 col-sm-3 premade-themes'
                    key={'premade-theme-key' + k}
                >
                    <button
                        id={`premadeTheme${premadeTheme.type?.replace(' ', '')}`}
                        className={`premadeThemeButton ${activeClass}`}
                        onClick={() => updateTheme(premadeTheme)}
                    >
                        <label>
                            <ThemeThumbnail
                                themeKey={k}
                                themeName={themeName}
                                sidebarBg={premadeTheme.sidebarBg}
                                sidebarText={changeOpacity(premadeTheme.sidebarText, 0.48)}
                                sidebarUnreadText={premadeTheme.sidebarUnreadText}
                                onlineIndicator={premadeTheme.onlineIndicator}
                                awayIndicator={premadeTheme.awayIndicator}
                                dndIndicator={premadeTheme.dndIndicator}
                                centerChannelColor={changeOpacity(premadeTheme.centerChannelColor, 0.16)}
                                centerChannelBg={premadeTheme.centerChannelBg}
                                newMessageSeparator={premadeTheme.newMessageSeparator}
                                buttonBg={premadeTheme.buttonBg}
                            />
                            <div className='theme-label'>{themeName}</div>
                        </label>
                    </button>
                </div>,
            );
        }
    }

    return (
        <div
            id='premadeThemesSection'
            className='row appearance-section'
            aria-labelledby='standardThemes'
        >
            <div className='clearfix'>
                {premadeThemes}
            </div>
        </div>
    );
};

export default PremadeThemeChooser;
