// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import React, {useId} from 'react';
import {useSelector} from 'react-redux';

import {getCurrentUser} from 'mattermost-redux/selectors/entities/users';

import type {GlobalState} from 'types/store';

import './image_watermark.scss';

type Props = {
    style?: React.CSSProperties;
};

export default function ImageWatermark({style}: Props) {
    const username = useSelector((state: GlobalState) => getCurrentUser(state)?.username);
    const patternId = `image-watermark-${useId().replace(/:/g, '')}`;
    if (!username) {
        return null;
    }

    const width = Math.max(180, (username.length * 10) + 24);

    return (
        <svg
            aria-hidden='true'
            className='image-watermark__overlay'
            data-testid='imageWatermark'
            style={style}
        >
            <defs>
                <pattern
                    id={patternId}
                    width={width}
                    height='90'
                    patternUnits='userSpaceOnUse'
                    patternTransform='rotate(-28)'
                >
                    <text
                        x='8'
                        y='52'
                        fontFamily='Arial, sans-serif'
                        fontSize='16'
                        fontWeight='600'
                        fill='#ffffff'
                        fillOpacity='0.48'
                        stroke='#000000'
                        strokeOpacity='0.48'
                        strokeWidth='1'
                        paintOrder='stroke'
                    >
                        {username}
                    </text>
                </pattern>
            </defs>
            <rect
                width='100%'
                height='100%'
                fill={`url(#${patternId})`}
            />
        </svg>
    );
}
