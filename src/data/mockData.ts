import type { User, Community, CommunityMember } from '../types';

export const mockUsers: User[] = [
    {
        id: "user_1",
        name: "Ali",
        email: "ali@gmail.com"
    },
    {
        id: "user_2",
        name: "Ahmed",
        email: "ahmed@gmail.com"
    },
    {
        id: "user_3",
        name: "Asad",
        email: "asad@gmail.com"
    }
];

export const mockCommunity: Community[] = [
    {
        id: "community_1",
        name: "Faizabad Welfare Community",
        description: "A community for people of Faizabad",
        creatorID: "user_1",
        createdAt: "2026-08-16"
    },
    {
        id: "community_2",
        name: "Battdarian Welfare Community",
        description: "A community for people of Battdarian",
        creatorID: "user_2",
        createdAt: "2026-08-15"
    },
    {
        id: "community_3",
        name: "Jandarbanda Welfare Community",
        description: "A community for people of Jandarbanda",
        creatorID: "user_3",
        createdAt: "2026-08-14"
    }
];

export const mockCommunityMembers: CommunityMember[] = [
    {
        userId: "user_1",
        communityId: "community_1",
        role: "community_admin"
    },
    {
        userId: "user_3",
        communityId: "community_1",
        role: "treasurer"
    },
    {
        userId: "user_2",
        communityId: "community_2",
        role: "community_admin"
    },
    {
        userId: "user_1",
        communityId: "community_3",
        role: "member"
    },

];