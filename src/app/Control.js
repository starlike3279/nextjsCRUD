'use client'
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

export function Control(){
  const params = useParams();
  const router = useRouter();
  const id = params.id;
  console.log(" ~file: Control.js:7 ~ Control ~ params:", params);
  
  return (
    <ul>
      <li><Link href="/create">Create</Link></li>
      {/* <li><Link href="/update/1">Update</Link></li>
      <li><input type="button" value="delete"></input></li>         */}
      {id ? 
      <>
        <li><Link href={"/update/" + id}>Update</Link></li>
        <li><input type="button" value="delete" onClick={()=>{
          const options = {method:'DELETE'}
          fetch(process.env.NEXT_PUBLIC_API_URL + 'topics/' + id, options)
          .then(resp=>resp.json())
          .then(result=>{
            console.log("result", result);
            router.push('/');
            router.refresh();
          })
        }}></input></li>        
      </> 
      : null}
    </ul>
  )
}