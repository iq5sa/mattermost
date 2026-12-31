// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import {FormattedMessage, defineMessages} from 'react-intl';
import {useSelector} from 'react-redux';

import {getConfig} from 'mattermost-redux/selectors/entities/general';

import ExternalLink from 'components/external_link';
import AdminHeader from 'components/widgets/admin_console/admin_header';

import emblem from 'images/alkafeel-emblem.png';

import './about_alkafeel.scss';

const messages = defineMessages({
    title: {id: 'admin.about_alkafeel.title', defaultMessage: 'About Alkafeel-Whatsapp'},
    organization: {id: 'admin.about_alkafeel.organization', defaultMessage: 'Alkafeel Global Network'},
    department: {id: 'admin.about_alkafeel.department', defaultMessage: 'Communications Department'},
    unit: {id: 'admin.about_alkafeel.unit', defaultMessage: 'Cybersecurity Unit'},
    description: {id: 'admin.about_alkafeel.description', defaultMessage: 'A secure digital communications platform that supports institutional work and information sharing between the teams of Alkafeel Global Network.'},
    motto: {id: 'admin.about_alkafeel.motto', defaultMessage: 'We protect data, raise awareness, and build a trusted digital environment.'},
    rights: {id: 'admin.about_alkafeel.rights', defaultMessage: 'All rights reserved to Alkafeel Global Network'},
    terms: {id: 'about.tos', defaultMessage: 'Terms of Use'},
    privacy: {id: 'about.privacy', defaultMessage: 'Privacy Policy'},
});

export const searchableStrings = [
    messages.title,
    messages.organization,
    messages.department,
    messages.unit,
    messages.terms,
    messages.privacy,
];

const AboutAlkafeel = () => {
    const config = useSelector(getConfig);

    const links = [
        {href: config.TermsOfServiceLink, message: messages.terms},
        {href: config.PrivacyPolicyLink, message: messages.privacy},
    ].filter(({href}) => Boolean(href));

    return (
        <div className='wrapper--fixed AboutAlkafeel'>
            <AdminHeader>
                <FormattedMessage {...messages.title}/>
            </AdminHeader>
            <div className='admin-console__wrapper'>
                <div className='admin-console__content'>
                    <div className='AboutAlkafeel__panel'>
                        <img
                            className='AboutAlkafeel__emblem'
                            src={emblem}
                            alt=''
                            width={176}
                            height={176}
                        />
                        <h2 className='AboutAlkafeel__organization'>
                            <FormattedMessage {...messages.organization}/>
                        </h2>
                        <p className='AboutAlkafeel__department'>
                            <FormattedMessage {...messages.department}/>
                        </p>
                        <p className='AboutAlkafeel__unit'>
                            <FormattedMessage {...messages.unit}/>
                        </p>
                        <p className='AboutAlkafeel__description'>
                            <FormattedMessage {...messages.description}/>
                        </p>
                        <hr className='AboutAlkafeel__divider'/>
                        <p className='AboutAlkafeel__motto'>
                            <FormattedMessage {...messages.motto}/>
                        </p>
                        <p className='AboutAlkafeel__rights'>
                            <FormattedMessage {...messages.rights}/>
                        </p>
                        {links.length > 0 && (
                            <ul className='AboutAlkafeel__links'>
                                {links.map(({href, message}) => (
                                    <li key={message.id}>
                                        <ExternalLink
                                            href={href!}
                                            location='about_alkafeel'
                                        >
                                            <FormattedMessage {...message}/>
                                        </ExternalLink>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutAlkafeel;
