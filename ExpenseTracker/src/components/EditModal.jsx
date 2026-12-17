import '../Design/EditModal.css';

export default function EditModal({ expense, onSave, onClose }) {

  return (
    <div className="modal-overlay">
      <section
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-modal-title"
      >
        <p className="modal-title" id="edit-modal-title">
          Edit Expense
        </p>

    
        <form>
          <div className="form-input">
            <label htmlFor="edit-title">Title</label>
    
            <input type="text" id="edit-title" name="title" />
          </div>

          <div className="form-input">
            <label htmlFor="edit-amount">Amount</label>
         
            <input type="number" id="edit-amount" name="amount" />
          </div>

          <div className="form-input">
            <label htmlFor="edit-category">Category</label>
   
            <select id="edit-category" name="category">
              <option value="Food">Food</option>
              <option value="Bill">Bill</option>
              <option value="Transportation">Transportation</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="modal-actions">
      
            <button type="button" className="cancel-button">
              Cancel
            </button>
            <button type="submit" className="form-button">
              Save
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}