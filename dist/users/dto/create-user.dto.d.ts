export declare class SocialLinksDto {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
}
export declare class CommunicationPreferencesDto {
    newTasks?: boolean;
    newTeamMembers?: boolean;
    weeklyReports?: boolean;
}
export declare class CreateUserDto {
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    avatar?: string;
    title?: string;
    social?: SocialLinksDto;
    communication?: CommunicationPreferencesDto;
}
