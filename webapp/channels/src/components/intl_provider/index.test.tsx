// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {act, render, screen} from '@testing-library/react';
import {createBrowserHistory} from 'history';
import React from 'react';
import {FormattedMessage} from 'react-intl';
import {Provider} from 'react-redux';
import {Router} from 'react-router-dom';

import mockStore from 'tests/test_store';

import IntlProvider from './index';

describe('components/IntlProvider locale', () => {
    afterEach(() => {
        window.history.replaceState({}, '', '/');
    });

    test('should update when navigating to and from the login page without a store change', () => {
        const history = createBrowserHistory();
        const store = mockStore({
            entities: {
                general: {config: {DefaultClientLocale: 'en'}},
                users: {currentUserId: '', profiles: {}},
            },
            views: {i18n: {translations: {en: {'test.hello': 'Hello'}, ar: {'test.hello': 'مرحبا'}}}},
        });

        render(
            <Provider store={store}>
                <Router history={history}>
                    <IntlProvider>
                        <FormattedMessage
                            id='test.hello'
                            defaultMessage='Hello'
                        />
                    </IntlProvider>
                </Router>
            </Provider>,
        );
        expect(screen.getByText('Hello')).toBeInTheDocument();

        act(() => history.push('/login'));
        expect(screen.getByText('مرحبا')).toBeInTheDocument();

        act(() => history.push('/help'));
        expect(screen.getByText('Hello')).toBeInTheDocument();
    });
});
