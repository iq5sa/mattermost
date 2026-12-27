// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import {General} from 'mattermost-redux/constants';

import {getCurrentLocale, getTranslations} from 'selectors/i18n';

describe('selectors/i18n', () => {
    describe('getCurrentLocale', () => {
        test('not logged in', () => {
            const state = {
                entities: {
                    general: {
                        config: {
                            DefaultClientLocale: 'fr',
                        },
                    },
                    users: {
                        currentUserId: '',
                        profiles: {},
                    },
                },
            };

            expect(getCurrentLocale(state)).toEqual('fr');
        });

        describe('login, signup, and password reset pages', () => {
            const makeState = (config, users = {currentUserId: '', profiles: {}}) => ({
                entities: {
                    general: {config},
                    users,
                },
            });

            afterEach(() => {
                window.basename = '';
                window.history.replaceState({}, '', 'http://localhost:8065/');
            });

            test.each([
                '/login',
                '/login/desktop',
                '/signup_user_complete',
                '/signup_user_complete/',
                '/reset_password',
                '/reset_password_complete',
            ])('defaults to Arabic on %s regardless of DefaultClientLocale', (path) => {
                window.history.replaceState({}, '', path);

                expect(getCurrentLocale(makeState({DefaultClientLocale: 'en'}))).toEqual('ar');
            });

            test('defaults to Arabic when the server is hosted on a subpath', () => {
                window.basename = '/subpath';
                window.history.replaceState({}, '', '/subpath/login');

                expect(getCurrentLocale(makeState({DefaultClientLocale: 'en'}))).toEqual('ar');
            });

            test('does not affect other pages', () => {
                window.history.replaceState({}, '', '/login_other');

                expect(getCurrentLocale(makeState({DefaultClientLocale: 'en'}))).toEqual('en');
            });

            test('prefers the locale from the query parameter', () => {
                window.history.replaceState({}, '', '/login?locale=ko');

                expect(getCurrentLocale(makeState({DefaultClientLocale: 'en'}))).toEqual('ko');
            });

            test('prefers the locale of a logged in user', () => {
                window.history.replaceState({}, '', '/login');

                const users = {currentUserId: 'abcd', profiles: {abcd: {locale: 'de'}}};
                expect(getCurrentLocale(makeState({DefaultClientLocale: 'en'}, users))).toEqual('de');
            });

            test('uses DefaultClientLocale when Arabic is not an available locale', () => {
                window.history.replaceState({}, '', '/login');

                expect(getCurrentLocale(makeState({DefaultClientLocale: 'en', AvailableLocales: 'en,fr'}))).toEqual('en');
            });
        });

        test('logged in', () => {
            const state = {
                entities: {
                    general: {
                        config: {
                            DefaultClientLocale: 'fr',
                        },
                    },
                    users: {
                        currentUserId: 'abcd',
                        profiles: {
                            abcd: {
                                locale: 'de',
                            },
                        },
                    },
                },
            };

            expect(getCurrentLocale(state)).toEqual('de');
        });

        test('returns default locale when invalid user locale specified', () => {
            const state = {
                entities: {
                    general: {
                        config: {
                            DefaultClientLocale: 'en',
                        },
                    },
                    users: {
                        currentUserId: 'abcd',
                        profiles: {
                            abcd: {
                                locale: 'not_valid',
                            },
                        },
                    },
                },
            };

            expect(getCurrentLocale(state)).toEqual(General.DEFAULT_LOCALE);
        });

        describe('locale from query parameter', () => {
            const setWindowLocaleQueryParameter = (locale) => {
                const url = new URL(window.location.href);
                url.searchParams.set('locale', locale);
                window.history.replaceState({}, '', url.toString());
            };

            afterEach(() => {
                // Reset the URL
                window.history.replaceState({}, '', 'http://localhost:8065/');
            });

            test('returns locale from query parameter if provided and not logged in', () => {
                const state = {
                    entities: {
                        general: {
                            config: {
                                DefaultClientLocale: 'fr',
                            },
                        },
                        users: {
                            currentUserId: '',
                            profiles: {},
                        },
                    },
                };

                setWindowLocaleQueryParameter('ko');

                expect(getCurrentLocale(state)).toEqual('ko');
            });

            test('returns DefaultClientLocale if locale from query parameter is not valid', () => {
                const state = {
                    entities: {
                        general: {
                            config: {
                                DefaultClientLocale: 'fr',
                            },
                        },
                        users: {
                            currentUserId: '',
                            profiles: {},
                        },
                    },
                };

                setWindowLocaleQueryParameter('invalid_locale');

                expect(getCurrentLocale(state)).toEqual('fr');
            });

            test('returns user locale when logged in and locale is provided in query parameter', () => {
                const state = {
                    entities: {
                        general: {
                            config: {
                                DefaultClientLocale: 'fr',
                            },
                        },
                        users: {
                            currentUserId: 'abcd',
                            profiles: {
                                abcd: {
                                    locale: 'de',
                                },
                            },
                        },
                    },
                };

                setWindowLocaleQueryParameter('ko');

                expect(getCurrentLocale(state)).toEqual('de');
            });
        });
    });

    describe('getTranslations', () => {
        const state = {
            views: {
                i18n: {
                    translations: {
                        en: {
                            'test.hello_world': 'Hello, World!',
                        },
                    },
                },
            },
        };

        test('returns loaded translations', () => {
            expect(getTranslations(state, 'en')).toBe(state.views.i18n.translations.en);
        });

        test('returns null for unloaded translations', () => {
            expect(getTranslations(state, 'fr')).toEqual(undefined);
        });

        test('returns English translations for unsupported locale', () => {
            // This test will have to be changed if we add support for Gaelic
            expect(getTranslations(state, 'gd')).toBe(state.views.i18n.translations.en);
        });
    });
});
