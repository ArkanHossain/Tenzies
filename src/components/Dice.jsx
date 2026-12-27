export default function Dice(props) {
  const styles = {
    backgroundColor: props.isHeld ? "#59E391" : "white",
  };

  return (
    <button onClick={() => props.onClick(props.id)} style={styles} className="dice">
      {props.value}
    </button>
  );
}
