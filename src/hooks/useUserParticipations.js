import { useState, useEffect } from "react";
import { apiClient } from "../services/apiClient";

export default function useUserParticipations() {
  const [completed, setCompleted] = useState([]);
  const [pendingValidation, setPendingValidation] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const participations = await apiClient("/participations/me");

        const completedList = participations.filter(
          (p) =>
            p.completionStatus === "COMPLETED" &&
            p.validationStatus === "APPROVED"
        );

        const pendingList = participations.filter(
          (p) =>
            p.completionStatus === "COMPLETED" &&
            p.validationStatus === "PENDING"
        );

        setCompleted(completedList);
        setPendingValidation(pendingList);
      } catch (err) {
        console.error("Error loading participations:", err);
      }
    }

    fetchData();
  }, []);

  return { completed, pendingValidation };
}
