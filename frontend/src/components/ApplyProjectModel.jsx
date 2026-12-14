import styles from "./ApplyProjectModel.module.css";
import { X } from "lucide-react";
function ApplyProjectModel({ setIsModelOpen }) {
  function handleModelClose() {
    setIsModelOpen(false);
  }

  return (
    <div className={styles.overlay}>
      <form action="">
        <div className={styles.formHeader}>
          <h1>Apply For Project</h1>
          <X onClick={handleModelClose} className={styles.crossButton} />
        </div>
        <div className={styles.modelBody}>
          <div className={styles.modelRow}>
            <label htmlFor="bidAmount">Bid Amount</label>
            <input
              type="number"
              name="bidAmount"
              id="bidAmount"
              placeholder="E.g. 50000"
            />
          </div>
          <div className={styles.modelRow}>
            <label htmlFor="completeDays">Complete Days</label>
            <input
              type="number"
              name="completeDays"
              id="completeDays"
              placeholder="E.g. 5"
            />
          </div>
          <div className={styles.modelRow}>
            <label htmlFor="proposalText">Proposal Text</label>
            <textarea
              type="text"
              name="proposalText"
              id="proposalText"
              placeholder="Enter why you are most suitable for this project..."
            ></textarea>
          </div>
        </div>
        <button className={styles.saveProject} type="submit">
          Apply
        </button>
      </form>
    </div>
  );
}

export default ApplyProjectModel;
