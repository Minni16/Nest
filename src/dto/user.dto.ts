import { IsArray, IsBoolean, IsEmail, IsNotEmpty, IsString, MinLength, ArrayNotEmpty } from 'class-validator';

export class UserDto {
  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters' })
  name: string;

  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;

  @IsString()
  @IsNotEmpty({ message: 'Gender is required' })
  gender: string;

  @IsArray()
  @ArrayNotEmpty({ message: 'Select at least one hobby' })
  @IsString({ each: true })
  hobbies: string[];

  @IsBoolean({ message: 'You must accept terms' })
  termsAccepted: boolean;
}


