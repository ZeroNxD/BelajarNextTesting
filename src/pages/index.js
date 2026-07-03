import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Home({users}) {
  const router = useRouter();
  const viewDetail = (userId) => {
    router.push(`/user/${userId}`)
  }

  // Cara 1 kita ngeFetch Data (pakai state dan useEffect)

  // const [user, setUser] = useState([]);

  // useEffect(() => {
  //   const fetchUsers = async () => {
  //     const response = await fetch("https://fakestoreapi.com/users");
  //     const data = await response.json();
  //     setUser(data);
  //   };

  //   fetchUsers();
  // }, [])

  return (
    <>
      <Link href={"/"}>Home</Link>
      <Link href={"/login"}>Login</Link>
      <Link href={"/test"}>Test</Link>

      {/* Ada 2 Cara */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                  <button onClick={() => viewDetail(user.id)}>View Detail</button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

// Cara kedua
export async function getStaticProps(){
  const response = await fetch("https://fakestoreapi.com/users");
  const users = await response.json();

  return {
    props : {
      users,
    }
  }
}
