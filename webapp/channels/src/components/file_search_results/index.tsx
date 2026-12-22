// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {connect} from 'react-redux';
import type {ConnectedProps} from 'react-redux';
import {bindActionCreators} from 'redux';
import type {Dispatch} from 'redux';

import type {FileInfo} from '@mattermost/types/files';
import {PostPriority} from '@mattermost/types/posts';

import {getChannel} from 'mattermost-redux/selectors/entities/channels';
import {getPost} from 'mattermost-redux/selectors/entities/posts';

import {openModal} from 'actions/views/modals';

import {FileTypes} from 'utils/constants';
import {getFileType} from 'utils/utils';

import type {GlobalState} from 'types/store';
import type {FilesDropdownAction} from 'types/store/plugins';

import FileSearchResultItem from './file_search_result_item';

export type OwnProps = {
    channelId: string;
    fileInfo: FileInfo;
    teamName: string;
    pluginMenuItems?: FilesDropdownAction[];
};

function mapStateToProps(state: GlobalState, ownProps: OwnProps) {
    const channel = getChannel(state, ownProps.channelId);
    const post = ownProps.fileInfo.post_id ? getPost(state, ownProps.fileInfo.post_id) : undefined;

    return {
        channelDisplayName: '',
        channelType: channel?.type,
        isSecureFile: post?.metadata?.priority?.priority === PostPriority.IMPORTANT &&
            (getFileType(ownProps.fileInfo.extension) === FileTypes.IMAGE || ownProps.fileInfo.extension === FileTypes.SVG),
    };
}

function mapDispatchToProps(dispatch: Dispatch) {
    return {
        actions: bindActionCreators({
            openModal,
        }, dispatch),
    };
}

const connector = connect(mapStateToProps, mapDispatchToProps);

export type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(FileSearchResultItem);
