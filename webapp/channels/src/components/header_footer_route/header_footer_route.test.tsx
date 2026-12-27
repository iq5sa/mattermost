// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import {renderWithContext, screen} from 'tests/react_testing_utils';

import {HFRoute} from './header_footer_route';

jest.mock('components/announcement_bar', () => () => null);

describe('components/header_footer_route/HFRoute', () => {
    const Page = () => <div>{'page content'}</div>;

    test.each([
        ['ar', 'rtl'],
        ['en', 'ltr'],
    ])('should lay out the page for locale %s as %s', async (locale, dir) => {
        renderWithContext(
            <HFRoute
                path='/'
                component={Page}
            />,
            {entities: {general: {config: {DefaultClientLocale: locale}}}},
        );

        const content = await screen.findByText('page content');
        expect(content.closest('[dir]')).toHaveAttribute('dir', dir);
    });
});
