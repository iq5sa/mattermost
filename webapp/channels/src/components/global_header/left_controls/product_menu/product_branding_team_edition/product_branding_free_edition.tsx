// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React from 'react';
import styled from 'styled-components';

import Logo from 'components/common/svg_images_components/logo_dark_blue_svg';

const ProductBrandingContainer = styled.span`
    display: flex;
    align-items: center;
`;

const StyledLogo = styled(Logo)`
    path {
        fill: rgba(var(--sidebar-text-rgb), 0.75);
    }
`;

const ProductBrandingFreeEdition = (): JSX.Element => {
    return (
        <ProductBrandingContainer tabIndex={-1}>
            <StyledLogo
                width={300}
                height={50}
            />
        </ProductBrandingContainer>
    );
};

export default ProductBrandingFreeEdition;
