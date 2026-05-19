import { useGetUsersQuery } from "./features/UsersSlice";

const App = () => {
  const { data, error, isLoading, isError } = useGetUsersQuery();

  if (isLoading) {
    return <h1> Loading... </h1>;
  }

  if (isError) {
    return <h1> Xatolik: {error?.status || "so'rov bajarilmadi"} </h1>;
  }

  return (
    <div>
      <h1> Users </h1>
      <ul>
        {data?.map((user) => (
          <li key={user.id}> {user.name} </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
