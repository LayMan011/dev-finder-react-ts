import { Container } from "components/Container";
import { TheHeader } from './components/TheHeader'
import { Search } from "components/Search";
import {UserCard} from 'components/UserCard'

import {defaulUser} from 'mock'
import { useState } from "react";
import { GithibUser, GithubError, LocalGithubUser } from "types";
import { isGithubUser } from "utils/typeguard";
import { extractLocalUser } from "utils/exctract-local-user";


const BASE_URL = 'https://api.github.com/users/'

function App() {
  const [user, setUser] = useState<LocalGithubUser | null>(defaulUser);

  const fetchUser = async (username: string) => {
    const url = BASE_URL + username;

    const res = await fetch(url);
    const user = await res.json() as GithibUser | GithubError;

    if (isGithubUser(user)) {
      setUser(extractLocalUser(user));
    } else {
      setUser(null);
    }
  }

  return (
    <Container>
      <TheHeader />
      <Search hasError={!user} onSubmit={fetchUser}/>
      {user && (
        <UserCard
          {...user}
        />
      )}
    </Container>
  );
}

export default App;
