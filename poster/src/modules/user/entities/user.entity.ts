import { BaseEntity } from 'src/common/entities/base.entities';
import { Entity, Column, Index } from 'typeorm';
import { Roles } from 'src/common/enum/roles.enum';

@Entity('users')
@Index(['email'], { unique: true })
export class User extends BaseEntity {
  @Column({ type: 'varchar', length: 255 })
  firstName: string;

  @Column({ type: 'varchar', length: 255 })
  lastName: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'enum', enum: Roles, default: Roles.USER })
  roles: Roles;

  @Column({ select: false })
  password: string;

  @Column({ default: true })
  isActive: boolean;
}
