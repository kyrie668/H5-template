import { get, post, put } from '@/api/request';
import { ApiResponse } from '..';
import { AxiosResponse } from 'axios';

export interface CreatorDetailResponse {
  avatar: string;
  name: string;
  instagram_auth: boolean;
  gmail_auth: boolean;
  ins_username: string;
  stage:
    | ''
    | 'logged'
    | 'profile_modified'
    | 'ins_authed'
    | 'active_started'
    | 'active_successed'
    | 'active_failed'
    | 'active_finished'
    | 'preference_setuped'
    | 'auto_pitch_started';
}


const authApi = {
  getCreatorDetail(): Promise<AxiosResponse<ApiResponse<CreatorDetailResponse>>> {
    return get<CreatorDetailResponse>('/v1/creator/details');
  },
};

export default authApi;
