export function Modal({ onFetchData }: { onFetchData:(value:string)=>void, }) {
  return (
    <div>
      <input type="text" onChange={(e)=>onFetchData(e.target.value)} />
    </div>
  );
}
