import { Entity, Column, Index, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/common/entities/base.entities';
import { User } from 'src/modules/user/entities/user.entity';

@Entity('posts')
@Index(['title'])
export class Post extends BaseEntity {
  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  @ManyToOne(() => User, (user) => user.post, { onDelete: 'CASCADE' })
  user: User;
}
