const Compo2 = ({count,onClickHandler}) => {

    const handle = () => onClickHandler();
  return (
    <div>
        <p>{count}</p>
        <button onClick={handle}>compo2 incr</button>
    </div>
  )
}

export default Compo2;