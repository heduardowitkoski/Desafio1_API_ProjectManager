import { HydratedDocument } from 'mongoose';
export type UserDocument = HydratedDocument<User>;
export declare class SocialLinks {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
}
export declare class CommunicationPreferences {
    newTasks?: boolean;
    newTeamMembers?: boolean;
    weeklyReports?: boolean;
}
export declare class User {
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    avatar?: string;
    title?: string;
    social?: SocialLinks;
    communication?: CommunicationPreferences;
}
export declare const UserSchema: import("mongoose").Schema<User, import("mongoose").Model<User, any, any, any, import("mongoose").Document<unknown, any, User, any, {}> & User & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, User, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<User>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<User> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
