// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {Theme} from 'mattermost-redux/selectors/entities/preferences';

import colors from './alkafeel_colors.json';

// alkafeel_colors.json is the single source of truth for the Alkafeel-Whatsapp palette. This file only decides which
// Mattermost theme property each of those tokens feeds, so no hex values should be added here.
const {brand, themes: {light, dark}} = colors;

/**
 * Tokens that have no equivalent property in Mattermost's theme schema. They're kept out of the theme object, since that
 * object is what gets saved to the server and shared with plugins, and are only published as CSS variables by applyTheme.
 */
export type ThemeExtras = {
    colorScheme: 'light' | 'dark';
    surface: string;
    surfaceElevated: string;
    border: string;

    // Readable accent for text, focus rings, and markers in the center channel. The gold sidebarTextActiveBorder is
    // decorative and doesn't have enough contrast on light backgrounds.
    centerChannelAccent: string;

    success: string;
    warning: string;
    danger: string;
    info: string;

    // Color of text and icons placed on top of a solid semantic color
    onSemantic: string;
};

export const alkafeelLight: Theme = {
    type: light.name as Theme['type'],
    sidebarBg: light.sidebar,
    sidebarText: light.background,
    sidebarUnreadText: light.surface,
    sidebarTextHoverBg: light.text,
    sidebarTextActiveBorder: light.accent,
    sidebarTextActiveColor: light.surface,
    sidebarHeaderBg: light.sidebar,
    sidebarHeaderTextColor: light.surface,
    sidebarTeamBarBg: light.sidebar,
    onlineIndicator: light.semantic.success,
    awayIndicator: light.semantic.warning,
    dndIndicator: light.semantic.danger,
    mentionBg: light.accent,
    mentionBj: light.accent,
    mentionColor: light.secondary,
    centerChannelBg: light.background,
    centerChannelColor: light.text,
    newMessageSeparator: brand.accentTextLight,
    linkColor: light.primary,
    buttonBg: light.primary,
    buttonColor: light.surface,
    errorTextColor: light.semantic.danger,
    mentionHighlightBg: light.primaryLight,
    mentionHighlightLink: light.primaryDark,
    codeTheme: 'github',
};

export const alkafeelDark: Theme = {
    type: dark.name as Theme['type'],
    sidebarBg: dark.sidebar,
    sidebarText: dark.text,
    sidebarUnreadText: light.surface,
    sidebarTextHoverBg: dark.surfaceElevated,
    sidebarTextActiveBorder: dark.accent,
    sidebarTextActiveColor: light.surface,
    sidebarHeaderBg: dark.sidebar,
    sidebarHeaderTextColor: dark.text,
    sidebarTeamBarBg: dark.sidebar,
    onlineIndicator: dark.semantic.success,
    awayIndicator: dark.semantic.warning,
    dndIndicator: dark.semantic.danger,
    mentionBg: dark.accent,
    mentionBj: dark.accent,
    mentionColor: brand.dark,
    centerChannelBg: dark.background,
    centerChannelColor: dark.text,
    newMessageSeparator: dark.accent,
    linkColor: dark.primary,
    buttonBg: dark.primary,

    // White on the dark theme's primary only has a contrast ratio of 2.5:1
    buttonColor: brand.dark,
    errorTextColor: dark.semantic.danger,
    mentionHighlightBg: dark.primaryLight,
    mentionHighlightLink: brand.light,
    codeTheme: 'monokai',
};

const lightExtras: ThemeExtras = {
    colorScheme: 'light',
    surface: light.surface,
    surfaceElevated: light.surfaceElevated,
    border: light.border,
    centerChannelAccent: light.primary,
    ...light.semantic,
    onSemantic: light.surface,
};

const darkExtras: ThemeExtras = {
    colorScheme: 'dark',
    surface: dark.surface,
    surfaceElevated: dark.surfaceElevated,
    border: dark.border,
    centerChannelAccent: dark.primary,
    ...dark.semantic,
    onSemantic: brand.dark,
};

/**
 * getThemeExtras returns the additional tokens for the Alkafeel-Whatsapp themes, or undefined for any other theme.
 */
export function getThemeExtras(theme: Theme): ThemeExtras | undefined {
    switch (theme.type) {
    case alkafeelLight.type:
        return lightExtras;
    case alkafeelDark.type:
        return darkExtras;
    case 'System Default':
        return theme.centerChannelBg === alkafeelDark.centerChannelBg ? darkExtras : lightExtras;
    default:
        return undefined;
    }
}
