// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import {FormattedMessage, defineMessages, useIntl} from 'react-intl';
import {useSelector} from 'react-redux';

import {getConfig} from 'mattermost-redux/selectors/entities/general';

import {getSocketStatus} from 'selectors/views/websocket';

import BrandLogo from 'components/common/svg_images_components/logo_dark_blue_svg';
import CopyButton from 'components/copy_button';
import ExternalLink from 'components/external_link';
import AdminHeader from 'components/widgets/admin_console/admin_header';

import type {GlobalState} from 'types/store';

import './about_alkafeel.scss';

const messages = defineMessages({
    title: {id: 'admin.about_alkafeel.title', defaultMessage: 'About Alkafeel-Whatsapp'},
    systemInfo: {id: 'admin.about_alkafeel.system_info', defaultMessage: 'System information'},
    links: {id: 'admin.about_alkafeel.links', defaultMessage: 'Help and policies'},
    openSource: {id: 'admin.about_alkafeel.open_source', defaultMessage: 'Open source notices'},
    version: {id: 'about.version', defaultMessage: 'Alkafeel-Whatsapp Version:'},
    buildNumber: {id: 'about.buildnumber', defaultMessage: 'Build Number:'},
    buildHash: {id: 'about.hash', defaultMessage: 'Build Hash:'},
    database: {id: 'about.database', defaultMessage: 'Database:'},
    schemaVersion: {id: 'about.dbversion', defaultMessage: 'Database Schema Version:'},
    hostname: {id: 'about.serverHostname', defaultMessage: 'Hostname:'},
    hostnameUnknown: {id: 'about.serverUnknown', defaultMessage: 'server did not provide hostname'},
    disconnected: {id: 'about.serverDisconnected', defaultMessage: 'disconnected'},
});

export const searchableStrings = [
    messages.title,
    messages.systemInfo,
    messages.links,
    messages.openSource,
    messages.version,
    messages.buildNumber,
    messages.database,
];

const AboutAlkafeel = () => {
    const {formatMessage} = useIntl();
    const config = useSelector(getConfig);
    const socketStatus = useSelector((state: GlobalState) => getSocketStatus(state));

    let hostname = formatMessage(messages.disconnected);
    if (socketStatus.connected) {
        hostname = socketStatus.serverHostname || formatMessage(messages.hostnameUnknown);
    }

    const details = [
        {label: formatMessage(messages.version), value: config.Version},
        {label: formatMessage(messages.buildNumber), value: config.BuildNumber},
        {label: formatMessage(messages.buildHash), value: config.BuildHash},
        {label: formatMessage(messages.database), value: config.SQLDriverName},
        {label: formatMessage(messages.schemaVersion), value: config.SchemaVersion},
        {label: formatMessage(messages.hostname), value: hostname},
    ].filter(({value}) => Boolean(value));

    const links = [
        {
            href: config.HelpLink,
            label: (
                <FormattedMessage
                    id='admin.about_alkafeel.help'
                    defaultMessage='Help'
                />
            ),
        },
        {
            href: config.TermsOfServiceLink,
            label: (
                <FormattedMessage
                    id='about.tos'
                    defaultMessage='Terms of Use'
                />
            ),
        },
        {
            href: config.PrivacyPolicyLink,
            label: (
                <FormattedMessage
                    id='about.privacy'
                    defaultMessage='Privacy Policy'
                />
            ),
        },
    ].filter(({href}) => Boolean(href));

    return (
        <div className='wrapper--fixed AboutAlkafeel'>
            <AdminHeader>
                <FormattedMessage {...messages.title}/>
            </AdminHeader>
            <div className='admin-console__wrapper'>
                <div className='admin-console__content'>
                    <div className='AboutAlkafeel__layout'>
                        <section className='AboutAlkafeel__intro'>
                            <BrandLogo
                                className='AboutAlkafeel__logo'
                                width={300}
                                height={100}
                            />
                            <p className='AboutAlkafeel__description'>
                                <FormattedMessage
                                    id='about.teamEditionSt'
                                    defaultMessage='All your team communication in one place, instantly searchable and accessible anywhere.'
                                />
                            </p>
                        </section>

                        <section
                            className='AboutAlkafeel__section'
                            aria-labelledby='aboutAlkafeelSystemInfo'
                        >
                            <div className='AboutAlkafeel__sectionHeader'>
                                <h2
                                    id='aboutAlkafeelSystemInfo'
                                    className='AboutAlkafeel__sectionTitle'
                                >
                                    <FormattedMessage {...messages.systemInfo}/>
                                </h2>
                                <CopyButton
                                    className='AboutAlkafeel__copy'
                                    isForText={true}
                                    content={details.map(({label, value}) => `${label} ${value}`).join('\n')}
                                />
                            </div>
                            <dl className='AboutAlkafeel__details'>
                                {details.map(({label, value}) => (
                                    <div
                                        key={label}
                                        className='AboutAlkafeel__detail'
                                    >
                                        <dt>{label}</dt>
                                        <dd><bdi>{value}</bdi></dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        {links.length > 0 && (
                            <section
                                className='AboutAlkafeel__section'
                                aria-labelledby='aboutAlkafeelLinks'
                            >
                                <h2
                                    id='aboutAlkafeelLinks'
                                    className='AboutAlkafeel__sectionTitle'
                                >
                                    <FormattedMessage {...messages.links}/>
                                </h2>
                                <ul className='AboutAlkafeel__links'>
                                    {links.map(({href, label}) => (
                                        <li key={href}>
                                            <ExternalLink
                                                href={href!}
                                                location='about_alkafeel'
                                            >
                                                {label}
                                            </ExternalLink>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* The software license requires this attribution to stay visible. */}
                        <section
                            className='AboutAlkafeel__notices'
                            aria-labelledby='aboutAlkafeelNotices'
                        >
                            <h2
                                id='aboutAlkafeelNotices'
                                className='AboutAlkafeel__sectionTitle'
                            >
                                <FormattedMessage {...messages.openSource}/>
                            </h2>
                            <p>
                                <FormattedMessage
                                    id='admin.about_alkafeel.based_on'
                                    defaultMessage='Alkafeel-Whatsapp is built on Mattermost open source software. Copyright 2015 - {currentYear} Mattermost, Inc. See <link>NOTICE.txt</link> for the open source software used in the system.'
                                    values={{
                                        currentYear: String(new Date().getFullYear()),
                                        link: (msg: React.ReactNode) => (
                                            <ExternalLink
                                                href='https://github.com/mattermost/mattermost/blob/master/NOTICE.txt'
                                                location='about_alkafeel'
                                            >
                                                {msg}
                                            </ExternalLink>
                                        ),
                                    }}
                                />
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutAlkafeel;
