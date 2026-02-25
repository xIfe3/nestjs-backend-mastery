import { BaseEntity } from 'src/common/entities/base.entities';
import { Entity, Column, Index, OneToMany } from 'typeorm';
import { Role } from 'src/common/enum/roles.enum';
import { Post } from 'src/modules/post/entities/post.entity';

@Entity('users')
@Index(['email'], { unique: true })
export class User extends BaseEntity {
    @Column({ type: 'varchar', length: 255 })
    firstName: string;

    @Column({ type: 'varchar', length: 255 })
    lastName: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    email: string;

    @Column({ type: 'enum', enum: Role, default: Role.USER })
    role: Role;

    @Column({ select: false })
    password: string;

    @Column({ default: true })
    isActive: boolean;

    @OneToMany(() => Post, (post) => post.user)
    post: Post[];
}
