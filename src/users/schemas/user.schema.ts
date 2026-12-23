import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ _id: false })
export class SocialLinks {
  @Prop()
  twitter?: string;

  @Prop()
  instagram?: string;

  @Prop()
  linkedin?: string;
}

@Schema({ _id: false })
export class CommunicationPreferences {
  @Prop({ default: true })
  newTasks?: boolean;

  @Prop({ default: false })
  newTeamMembers?: boolean;

  @Prop({ default: false })
  weeklyReports?: boolean;
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  firstName: string;

  @Prop({ required: true, trim: true })
  lastName: string;

  @Prop({ required: true, unique: true, trim: true })
  username: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop()
  avatar?: string;

  @Prop({ trim: true })
  title?: string;

  @Prop({ type: SocialLinks })
  social?: SocialLinks;

  @Prop({ type: CommunicationPreferences })
  communication?: CommunicationPreferences;
}

export const UserSchema = SchemaFactory.createForClass(User);

