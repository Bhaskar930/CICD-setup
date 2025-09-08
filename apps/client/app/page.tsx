import Image from "next/image";

import { client } from "@repo/db/client"
export default async function Home() {
  const user=await client.user.findFirst();

  return (
    <div>
        This is users email:{user?.email},
        <br />
        This is users Id: {user?.password}
    </div>
  );
}
