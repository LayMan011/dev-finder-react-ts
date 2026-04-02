import { UserStat } from 'components/UserStat';
import styles from './UserCard.module.scss';
import { LocalGithubUser } from 'types';
import { UserTitle } from 'components/UserTitle';
import { UserInfo } from 'components/UserInfo';

interface UserCardProps extends LocalGithubUser { }

export const UserCard = (props: UserCardProps) => (
  <div className={styles.userCard}>
    <img 
      src={props.avatar}
      alt={props.login}
      className={styles.avatar}
    />
    <UserTitle
      name={props.name}
      login={props.login}
      created={props.created}
    />
    <p className={`${styles.bio}${!props.bio ? '' : ` ${styles.empry}`}`}>
      {props.bio || 'This profile has no bio'}
    </p>
    <UserStat
      repos={props.repos}
      followers={props.followers}
      following={props.following}
    />
    <UserInfo
      blog={props.blog}
      company={props.company}
      location={props.company}
      twitter={props.twitter}
    />
  </div>
);
