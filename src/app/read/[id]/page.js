export default async function Read(props) {
    const params = await props.params;
    const id = params.id;
    const resp = await fetch(process.env.NEXT_PUBLIC_API_URL + `topics/${id}`, {cache:'no-store'});
    // const resp = await fetch(`http://localhost:9999/topics/${id}`);
    
    // 응답 상태 확인
    if (!resp.ok) {
        if (resp.status === 404) {
            return (
                <>
                    <h2>페이지를 찾을 수 없습니다</h2>
                    <p>요청하신 topic(ID: {props.params.id})이 존재하지 않습니다.</p>
                </>
            );
        }
        throw new Error(`HTTP error! status: ${resp.status}`);
    }
    
    const topic = await resp.json();
    
    return (
        <>
            <h2>{topic.title}</h2>
            <p>{topic.body}</p>
        </>
    );
}
