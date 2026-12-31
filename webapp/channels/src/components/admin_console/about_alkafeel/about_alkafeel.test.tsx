// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import {renderWithContext, screen} from 'tests/react_testing_utils';

import AboutAlkafeel from './about_alkafeel';

describe('components/admin_console/about_alkafeel', () => {
    const state = {
        entities: {
            general: {
                config: {
                    Version: '11.11.0',
                    BuildNumber: '42',
                    BuildHash: 'abc123',
                    SQLDriverName: 'postgres',
                    SchemaVersion: '150',
                    HelpLink: 'https://example.com/help',
                    TermsOfServiceLink: 'https://example.com/terms',
                    PrivacyPolicyLink: '',
                },
            },
        },
        websocket: {connected: true, serverHostname: 'chat-1'},
    };

    test('shows the brand and system information', () => {
        renderWithContext(<AboutAlkafeel/>, state);

        expect(screen.getByText('About Alkafeel-Whatsapp')).toBeVisible();
        expect(screen.getByRole('img', {name: 'Alkafeel-Whatsapp'})).toBeVisible();
        for (const value of ['11.11.0', '42', 'abc123', 'postgres', '150', 'chat-1']) {
            expect(screen.getByText(value)).toBeVisible();
        }
    });

    test('only shows links that are configured', () => {
        renderWithContext(<AboutAlkafeel/>, state);

        expect(screen.getByRole('link', {name: 'Help'})).toHaveAttribute('href', expect.stringContaining('https://example.com/help'));
        expect(screen.getByRole('link', {name: 'Terms of Use'})).toBeVisible();
        expect(screen.queryByRole('link', {name: 'Privacy Policy'})).not.toBeInTheDocument();
    });

    test('keeps the open source attribution and has no license or upgrade offers', () => {
        renderWithContext(<AboutAlkafeel/>, state);

        expect(screen.getByText(/built on Mattermost open source software/)).toBeVisible();
        expect(screen.getByRole('link', {name: 'NOTICE.txt'})).toBeVisible();
        expect(screen.queryByText(/upgrade|enterprise|trial/i)).not.toBeInTheDocument();
    });

    test('says when the server is disconnected', () => {
        renderWithContext(<AboutAlkafeel/>, {...state, websocket: {connected: false}});

        expect(screen.getByText('disconnected')).toBeVisible();
    });
});
