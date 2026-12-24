export default function MarkedToggleBtn({ isMarked, onClick }: { isMarked: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}>
        {isMarked ? (<span>★</span>) : (<span>☆</span>)}
    </button>
  )
}