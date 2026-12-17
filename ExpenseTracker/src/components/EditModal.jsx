import { useState } from 'react';
import '../Design/EditModal.css';


export default function EditModal({ expense, onSave, onClose }) {

  const [input, setInput] = useState({
    title: expense.title,
    amount: expense.amount,
    category: expense.category,
  });


  function handleSubmit(e) {
    e.preventDefault();
    onSave(expense.id, input.title, input.amount, input.category);
  }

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

        <form onSubmit={handleSubmit}>
          <div className="form-input">
            <label htmlFor="edit-title">Title</label>
            <input
              type="text"
              id="edit-title"
              name="title"
              value={input.title}
              onChange={(e) => setInput({ ...input, title: e.target.value })}
            />
          </div>

          <div className="form-input">
            <label htmlFor="edit-amount">Amount</label>
            <input
              type="number"
              id="edit-amount"
              name="amount"
              value={input.amount}
              onChange={(e) => setInput({ ...input, amount: e.target.value })}
            />
          </div>

          <div className="form-input">
            <label htmlFor="edit-category">Category</label>
            <select
              id="edit-category"
              name="category"
              value={input.category}
              onChange={(e) => setInput({ ...input, category: e.target.value })}
            >
              <option value="Food">Food</option>
              <option value="Bill">Bill</option>
              <option value="Transportation">Transportation</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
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