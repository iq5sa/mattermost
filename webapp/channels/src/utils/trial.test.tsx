// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import ShowStartTrialModal from 'components/announcement_bar/show_start_trial_modal/show_start_trial_modal';
import useOpenStartTrialFormModal from 'components/common/hooks/useOpenStartTrialFormModal';
import StartTrialBtn from 'components/learn_more_trial_modal/start_trial_btn';
import {useTasksList} from 'components/onboarding_tasks/onboarding_tasks_manager';

import {renderHookWithContext, renderWithContext, screen} from 'tests/react_testing_utils';

import {isTrialOfferEnabled} from './trial';

const mockOpenModal = jest.fn();
jest.mock('actions/views/modals', () => ({
    ...jest.requireActual('actions/views/modals'),
    openModal: (...args: unknown[]) => {
        mockOpenModal(...args);
        return {type: 'MOCK_OPEN_MODAL'};
    },
}));

jest.mock('components/common/hooks/useGetTotalUsersNoBots', () => ({
    __esModule: true,
    default: () => 100,
}));

// An unlicensed server that never had a trial, viewed by a system admin: the case where trials used to be offered.
const state = {
    entities: {
        admin: {prevTrialLicense: {IsLicensed: 'false'}},
        general: {config: {InstallationDate: '1'}, license: {IsLicensed: 'false'}},
        users: {
            currentUserId: 'admin',
            profiles: {admin: {id: 'admin', roles: 'system_admin'}},
        },
    },
};

describe('utils/trial', () => {
    beforeEach(() => mockOpenModal.mockClear());

    test('trials are not offered', () => {
        expect(isTrialOfferEnabled()).toBe(false);
    });

    test('the start trial button is not rendered', () => {
        renderWithContext(<StartTrialBtn renderAsButton={true}/>, state);

        expect(screen.queryByText('Start trial')).not.toBeInTheDocument();
    });

    test('the trial form does not open, by itself or on request', () => {
        renderWithContext(<ShowStartTrialModal/>, state);
        const {result} = renderHookWithContext(() => useOpenStartTrialFormModal(), state);
        result.current();

        expect(mockOpenModal).not.toHaveBeenCalled();
    });

    test('the onboarding list has no trial task', () => {
        const {result} = renderHookWithContext(() => useTasksList(), state);

        expect(result.current).toContain('visit_system_console');
        expect(result.current).not.toContain('start_trial');
    });
});
