import { useMutation, useQuery } from '@tanstack/react-query';
import { signInRequest, type SignInRequest } from '6-shared/api';
import { getUserInfo } from '6-shared/api/auth/queries';
import type { AuthInfo } from '6-shared/model/auth';

export const useSignInApi = () => {
    const { mutateAsync, isPending } = useMutation({
        mutationFn: (params: SignInRequest) => signInRequest(params),
    });

    return { mutateAsync, isPending };
};

export const useGetUserInfo = (accessToken: AuthInfo['accessToken']) => {
    return useQuery({
        queryKey: ['user/me'],
        queryFn: () => getUserInfo({ authorization: accessToken }),

    });
};