export function AlertRow({ alert, marquerTraiter }) {
  const traiteStyle = alert.status === "traitée" ? "table-primary" : "";
  return (
    <tr className={traiteStyle}>
      <td>{alert.id}</td>
      <td>{alert.title}</td>
      <td>{alert.type}</td>
      <td>{alert.date}</td>
      <td>{alert.dangerLevel}</td>
      <td>{alert.status}</td>
      <td>
        {alert.status === "active" ? (
          <button
            className="btn btn-primary"
            onClick={() => marquerTraiter(alert.id)}
          >
            {" "}
            Marquer traitée
          </button>
        ) : (
          ""
        )}
      </td>
    </tr>
  );
}
