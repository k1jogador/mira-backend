import {
  IsNotEmpty,
  IsStrongPassword,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @MinLength(2)
  username: string;

  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(12)
  @IsStrongPassword({ minNumbers: 2, minSymbols: 1, minUppercase: 1 })
  password: string;
}
