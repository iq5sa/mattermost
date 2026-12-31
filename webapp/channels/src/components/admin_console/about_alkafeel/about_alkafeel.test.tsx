// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import {renderWithContext, screen} from 'tests/react_testing_utils';

import AboutAlkafeel from './about_alkafeel';

describe('components/admin_console/about_alkafeel', () => {
    const getState = (config: Record<string, string>) => ({
        entities: {general: {config}},
    });

    test('shows who runs the platform and what it is for', () => {
        renderWithContext(<AboutAlkafeel/>, getState({}));

        expect(screen.getByText('About Alkafeel-Whatsapp')).toBeVisible();
        expect(screen.getByRole('heading', {name: 'Alkafeel Global Network'})).toBeVisible();
        expect(screen.getByText('Communications Department')).toBeVisible();
        expect(screen.getByText('Cybersecurity Unit')).toBeVisible();
        expect(screen.getByText(/A secure digital communications platform/)).toBeVisible();
        expect(screen.getByText(/We protect data/)).toBeVisible();
        expect(screen.getByText('All rights reserved to Alkafeel Global Network')).toBeVisible();
    });

    test('only shows links that are configured', () => {
        renderWithContext(<AboutAlkafeel/>, getState({TermsOfServiceLink: 'https://example.com/terms', PrivacyPolicyLink: ''}));

        expect(screen.getByRole('link', {name: 'Terms of Use'})).toHaveAttribute('href', expect.stringContaining('https://example.com/terms'));
        expect(screen.queryByRole('link', {name: 'Privacy Policy'})).not.toBeInTheDocument();
    });

    test('has no license or upgrade offers', () => {
        renderWithContext(<AboutAlkafeel/>, getState({}));

        expect(screen.queryByText(/upgrade|enterprise|trial/i)).not.toBeInTheDocument();
    });
});
