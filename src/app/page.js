import Image from "next/image";

export default function Home() {
  return (
    <>
      <h2>Welcom</h2>
      Hello, WEB!
      <br></br><Image src="title.svg" alt="제목 이미지" width={90} height={10}></Image>
    </>
  );
}
