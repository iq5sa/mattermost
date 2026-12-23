// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';

import {renderWithContext, screen} from 'tests/react_testing_utils';
import {TestHelper} from 'utils/test_helper';

import ProductBrandingFreeEdition from './product_branding_free_edition';

describe('ProductBrandingFreeEdition', () => {
    const baseProps = {};

    test('should not show an edition badge for Entry license', () => {
        const state = {
            entities: {
                general: {
                    license: TestHelper.getLicenseMock({
                        IsLicensed: 'true',
                        SkuShortName: 'entry',
                    }),
                },
            },
        };

        renderWithContext(
            <ProductBrandingFreeEdition {...baseProps}/>,
            state,
        );

        expect(screen.queryByText('ENTRY EDITION')).not.toBeInTheDocument();
        expect(screen.getByRole('img', {name: 'Alkafeel-Whatsapp'})).toBeInTheDocument();
    });

    test('should not show an edition badge for unlicensed', () => {
        const state = {
            entities: {
                general: {
                    license: TestHelper.getLicenseMock({
                        IsLicensed: 'false',
                        SkuShortName: '',
                    }),
                },
            },
        };

        renderWithContext(
            <ProductBrandingFreeEdition {...baseProps}/>,
            state,
        );

        expect(screen.queryByText('TEAM EDITION')).not.toBeInTheDocument();
        expect(screen.getByRole('img', {name: 'Alkafeel-Whatsapp'})).toBeInTheDocument();
    });

    test('should not show an edition badge for Professional license', () => {
        const state = {
            entities: {
                general: {
                    license: TestHelper.getLicenseMock({
                        IsLicensed: 'true',
                        SkuShortName: 'professional',
                    }),
                },
            },
        };

        renderWithContext(
            <ProductBrandingFreeEdition {...baseProps}/>,
            state,
        );

        expect(screen.queryByText('ENTRY EDITION')).not.toBeInTheDocument();
        expect(screen.queryByText('TEAM EDITION')).not.toBeInTheDocument();
        expect(screen.queryByText('PROFESSIONAL EDITION')).not.toBeInTheDocument();
    });

    test('should not show an edition badge for Enterprise license', () => {
        const state = {
            entities: {
                general: {
                    license: TestHelper.getLicenseMock({
                        IsLicensed: 'true',
                        SkuShortName: 'enterprise',
                    }),
                },
            },
        };

        renderWithContext(
            <ProductBrandingFreeEdition {...baseProps}/>,
            state,
        );

        expect(screen.queryByText('ENTRY EDITION')).not.toBeInTheDocument();
        expect(screen.queryByText('TEAM EDITION')).not.toBeInTheDocument();
        expect(screen.queryByText('ENTERPRISE EDITION')).not.toBeInTheDocument();
    });

    test('should not show an edition badge when no license object', () => {
        const state = {
            entities: {
                general: {
                    license: {},
                },
            },
        };

        renderWithContext(
            <ProductBrandingFreeEdition {...baseProps}/>,
            state,
        );

        expect(screen.queryByText('ENTRY EDITION')).not.toBeInTheDocument();
        expect(screen.queryByText('TEAM EDITION')).not.toBeInTheDocument();
    });
});
