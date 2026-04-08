import { api } from '../base';
import type { SignInRequest, SignUpRequest, SignResponse } from './types';
import type { TUser } from '6-shared/config/types';
// @ts-ignore
import type { KyHeadersInit } from 'ky/distribution/types/options';

const authApi = api.extend((options) => ({ prefixUrl: `${options.prefixUrl}` }));

export const signUp = (params: SignUpRequest) =>
    authApi
        .post<SignResponse>('auth/register', {
            json: params,
        })
        .json();

export const signIn = (params: SignInRequest) =>
    authApi
        .post<SignResponse>('auth/login', {
            json: params,
        })
        .json();

export const getUserInfo = (headers: KyHeadersInit) =>
    authApi
        .get<TUser>('users/me', {headers})
        .json();
