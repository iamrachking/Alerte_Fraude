import { useState } from "react";
import { AlertRow } from "./AlertRow.jsx";
import { ALERTS } from "./Alerts.jsx";
import { Button } from "./filters/Button.jsx";

export function AlertTable() {
  const [filter, setFilters] = useState("tous");
  const [alerts, setAlerts] = useState(ALERTS);

  const visibleAlerts = alerts.filter((alert) => {
    if (filter === "tous") return true;
    return alert.status === filter;
  });
  const handleMarkdone = (id) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "traitée" } : a)),
    );
  };
  const activeAlert = alerts.filter((a) => a.status === "active").length;

  return (
    <>
      <div className="d-flex justify-content-center">
        <h2>{activeAlert} alerte(s) active(s)</h2>
      </div>
      <div className="d-flex justify-content-between">
        <h5>Filtre</h5>
        <div>
          <Button
            styleClass={"btn btn-success m-2"}
            label={"Tous"}
            onFilterChange={() => setFilters("tous")}
          />
          <Button
            styleClass={"btn btn-secondary m-2"}
            label={"Traitée"}
            onFilterChange={() => setFilters("traitée")}
          />
          <Button
            styleClass={"btn btn-danger m-2"}
            label={"Active"}
            onFilterChange={() => setFilters("active")}
          />
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Titre</th>
            <th>Type</th>
            <th>Date</th>
            <th>Niveau de Danger</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {visibleAlerts.length > 0 ? (
            visibleAlerts.map((alert) => (
              <AlertRow
                key={alert.id}
                alert={alert}
                marquerTraiter={handleMarkdone}
              />
            ))
          ) : (
            <tr>
              <td className="text-center" colSpan="7">Aucune alerte disponible</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
