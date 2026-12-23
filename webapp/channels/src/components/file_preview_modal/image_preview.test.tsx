// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {fireEvent} from '@testing-library/react';
import React from 'react';

import ImagePreview from 'components/file_preview_modal/image_preview';

import {renderWithContext, screen} from 'tests/react_testing_utils';
import {TestHelper} from 'utils/test_helper';

describe('components/view_image/ImagePreview', () => {
    const fileInfo1 = TestHelper.getFileInfoMock({id: 'file_id', extension: 'm4a', has_preview_image: false});
    const baseProps = {
        canDownloadFiles: true,
        fileInfo: fileInfo1,
    };

    test('should match snapshot, without preview', () => {
        const {container} = renderWithContext(
            <ImagePreview {...baseProps}/>,
        );

        expect(container).toMatchSnapshot();
    });

    test('should match snapshot, with preview', () => {
        const props = {
            ...baseProps,
            fileInfo: {
                ...fileInfo1,
                id: 'file_id_1',
                has_preview_image: true,
            },
        };

        const {container} = renderWithContext(
            <ImagePreview {...props}/>,
        );

        expect(container).toMatchSnapshot();
    });

    test('should match snapshot, without preview, cannot download', () => {
        const props = {
            ...baseProps,
            canDownloadFiles: false,
        };

        const {container} = renderWithContext(
            <ImagePreview {...props}/>,
        );

        expect(container).toMatchSnapshot();
    });

    test('should match snapshot, with preview, cannot download', () => {
        const props = {
            ...baseProps,
            canDownloadFiles: false,
            fileInfo: {
                ...fileInfo1,
                id: 'file_id_1',
                has_preview_image: true,
            },
        };

        const {container} = renderWithContext(
            <ImagePreview {...props}/>,
        );

        expect(container).toMatchSnapshot();
    });

    test('should apply transform when scale is provided and not 1', () => {
        const props = {
            ...baseProps,
            scale: 2,
        };

        renderWithContext(<ImagePreview {...props}/>);

        expect(screen.getByTestId('imagePreview')).toHaveStyle('transform: scale(2)');
    });

    test('should not apply transform when scale is 1', () => {
        const props = {
            ...baseProps,
            scale: 1,
        };

        renderWithContext(<ImagePreview {...props}/>);

        expect(screen.getByTestId('imagePreview').getAttribute('style') || '').not.toContain('transform');
    });

    test('should watermark the expanded image with the current username', () => {
        const state = {
            entities: {
                general: {
                    config: {},
                },
                users: {
                    currentUserId: 'viewer-id',
                    profiles: {
                        'viewer-id': {id: 'viewer-id', username: 'viewer_name'},
                    },
                },
            },
        };

        const {container} = renderWithContext(<ImagePreview {...baseProps}/>, state);

        expect(container.querySelector('[data-testid="imageWatermark"]')).toHaveTextContent('viewer_name');
    });

    test('should call onWheel handler when wheel event fires on image', () => {
        const onWheel = jest.fn();
        const props = {
            ...baseProps,
            onWheel,
        };

        renderWithContext(<ImagePreview {...props}/>);

        fireEvent.wheel(screen.getByRole('link'), {deltaY: -100});
        expect(onWheel).toHaveBeenCalledTimes(1);
    });

    test('should not download link for external file', () => {
        fileInfo1.link = 'https://example.com/image.png';
        const props = {
            ...baseProps,
            fileInfo: {
                ...fileInfo1,
                link: 'https://example.com/image.png',
                id: '',
            },
        };

        renderWithContext(
            <ImagePreview {...props}/>,
        );

        expect(screen.getByRole('link')).toHaveAttribute('href', '#');
        expect(screen.getByTestId('imagePreview')).toHaveAttribute('src', props.fileInfo.link);
    });
});
