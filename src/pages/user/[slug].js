import { useRouter } from "next/router"
import { useEffect, useState } from "react";

export default function UserDetailPage({user}){
    // Ada 2 cara buat dapatin codenya / dynamic urlnya
    // Cara 1 -> Ambil slugnya lalu pakai useEffect Biasa
    // const router = useRouter();
    // const {slug} = router.query;
    
    // const [user , setUser] = useState(null);

    // useEffect(() => {
    //     const fetchUser = async () => {
    //         const response = await fetch(`https://fakestoreapi.com/users/${slug}`);
    //         const data = await response.json();
    //         console.log(data);
    //         setUser(data);
    //     }

    //     fetchUser();
    // }, [slug])
    
    return (
        <>
            <h1>User Detail Page for id</h1>
            {user ? (
                <>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                    <p>Fistname: {user.name.firstname}</p>
                    <p>Lastname: {user.name.lastname}</p>
                </>
            ) : (
                <>
                    <h1>Loading...</h1>
                </>
            )}
        </>
    )
}

// Cara dua pakai geStaticPaths dan getStaticProps

export async function getStaticPaths(){
    const response = await fetch("https://fakestoreapi.com/users");
    const users = await response.json();
    const paths = users.map((user) => ({
        params: { slug: user.id.toString() },
    }))

    return { paths, fallback: false};
};

export async function getStaticProps({ params }) {
  const response = await fetch(
    `https://fakestoreapi.com/users/${params.slug}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch user ${params.slug}: ${response.status}`);
  }

  const user = await response.json();

  return {
    props: {
      user,
    },
  };
}