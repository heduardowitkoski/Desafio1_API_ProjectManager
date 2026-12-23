import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  ValidateNested,
} from 'class-validator';

export class SocialLinksDto {
  @IsOptional()
  @IsString()
  twitter?: string;

  @IsOptional()
  @IsString()
  instagram?: string;

  @IsOptional()
  @IsString()
  linkedin?: string;
}

export class CommunicationPreferencesDto {
  @IsOptional()
  @IsBoolean()
  newTasks?: boolean;

  @IsOptional()
  @IsBoolean()
  newTeamMembers?: boolean;

  @IsOptional()
  @IsBoolean()
  weeklyReports?: boolean;
}

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsOptional()
  @IsUrl()
  avatar?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => SocialLinksDto)
  social?: SocialLinksDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => CommunicationPreferencesDto)
  communication?: CommunicationPreferencesDto;
}

