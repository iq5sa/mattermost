// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import PostPriorityPicker from 'components/post_priority/post_priority_picker';

import {renderWithContext, screen, userEvent} from 'tests/react_testing_utils';

describe('PostPriorityPicker', () => {
    test('shows only secure and insecure sending choices', async () => {
        const state = {
            entities: {
                general: {
                    config: {
                        PostPriority: 'true',
                    },
                },
                preferences: {
                    myPreferences: {},
                },
                teams: {
                    currentTeamId: '',
                },
                users: {
                    currentUserId: 'user-id',
                    profiles: {
                        'user-id': {id: 'user-id', username: 'test-user', roles: 'system_user'},
                    },
                },
            },
        };

        renderWithContext(
            <PostPriorityPicker
                onApply={jest.fn()}
                onClose={jest.fn()}
                disabled={false}
            />,
            state,
        );

        await userEvent.click(screen.getByRole('button', {name: 'Message security'}));

        expect(screen.getByRole('menu', {name: 'Message security'})).toBeInTheDocument();
        expect(screen.getByRole('menuitemradio', {name: 'Secure send'})).toBeInTheDocument();
        expect(screen.getByRole('menuitemradio', {name: 'Insecure send'})).toBeInTheDocument();
        expect(screen.queryByRole('menuitemradio', {name: 'Standard'})).not.toBeInTheDocument();
    });
});
