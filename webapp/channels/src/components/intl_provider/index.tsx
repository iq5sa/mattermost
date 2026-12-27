// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {ReactNode} from 'react';
import {connect} from 'react-redux';
import {withRouter} from 'react-router-dom';
import type {RouteComponentProps} from 'react-router-dom';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import {loadTranslations} from 'actions/views/root';
import {getCurrentLocale, getTranslations} from 'selectors/i18n';

import type {GlobalState} from 'types/store';

import IntlProvider from './intl_provider';

type OwnProps = RouteComponentProps & {
    children: ReactNode;
};

// The current locale depends on the URL as well as the store, so ownProps is declared here to make connect
// recalculate the locale when the location provided by withRouter changes.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function mapStateToProps(state: GlobalState, ownProps: OwnProps) {
    const locale = getCurrentLocale(state);

    return {
        locale,
        translations: getTranslations(state, locale),
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            loadTranslations,
        }, dispatch),
    };
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(IntlProvider));
