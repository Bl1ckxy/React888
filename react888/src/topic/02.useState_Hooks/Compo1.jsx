const Compo1 = ({count,onClickHandler}) => {
    const handle = () => onClickHandler();
  return (
    <div>
        <p>{count}</p>
        <button onClick={handle}>compo 1incr</button>
    </div>
  )
}

export default Compo1;