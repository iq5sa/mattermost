// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React, {useState, useCallback} from 'react';
import {useSelector} from 'react-redux';
import {Route} from 'react-router-dom';

import {getCurrentLocale} from 'selectors/i18n';

import AnnouncementBar from 'components/announcement_bar';

import {isRTLLocale} from 'i18n/i18n';

import type {HeaderProps} from './header';

import './header_footer_route.scss';
import './auth_theme.scss';

const Header = React.lazy(() => import('./header'));
const Footer = React.lazy(() => import('./footer'));

export type CustomizeHeaderType = (props: HeaderProps) => void;

export type HFRouteProps = {
    path: string;
    component: React.ComponentType;
};

export const HFRoute = ({path, component}: HFRouteProps) => {
    const locale = useSelector(getCurrentLocale);
    const [headerProps, setHeaderProps] = useState<HeaderProps>({});

    const customizeHeader: CustomizeHeaderType = useCallback((props) => {
        setHeaderProps(props);
    }, []);

    const Component = component as React.ComponentType<{onCustomizeHeader?: CustomizeHeaderType}>;

    return (
        <Route
            path={path}
            render={() => (
                <>
                    <React.Suspense fallback={null}>
                        <AnnouncementBar/>
                    </React.Suspense>
                    <div
                        className='header-footer-route'
                        dir={isRTLLocale(locale) ? 'rtl' : 'ltr'}
                    >
                        <div className='header-footer-route-container'>
                            <React.Suspense fallback={null}>
                                <Header {...headerProps}/>
                            </React.Suspense>
                            <React.Suspense fallback={null}>
                                <Component onCustomizeHeader={customizeHeader}/>
                            </React.Suspense>
                            <React.Suspense fallback={null}>
                                <Footer/>
                            </React.Suspense>
                        </div>
                    </div>
                </>
            )}
        />
    );
};
