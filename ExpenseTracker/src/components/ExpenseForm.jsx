import { useState } from 'react';
import '../Design/ExpenseForm.css';

export default function ExpenseForm({ onAddExpense }) {
  const [input, setInput] = useState({ title: '', amount: '', category: 'Food' });

  return (
    <section className="expenseform-container">
      <p className="expenseform-title">Add Expense</p>
      <form>
        <div className="form-input">
          <label htmlFor="title">Title</label>
          <input type="text" placeholder="e.g. Food" value={input.title} id="title" name="title" onChange={(e) => setInput({ ...input, title: e.target.value })} />
        </div>
        <div className="form-input">
          <label htmlFor="amount">Amount</label>
          <input type="number" placeholder="₱0.00" value={input.amount} id="amount" name="amount" onChange={(e) => setInput({ ...input, amount: e.target.value })} />
        </div>
        <div className="form-input">
          <label htmlFor="category">Category</label>
          <select name="category" id="category" value={input.category} onChange={(e) => setInput({ ...input, category: e.target.value })}>
            <option value="Food">Food</option>
            <option value="Bill">Bill</option>
            <option value="Transportation">Transportation</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button
        className="form-button"
          onClick={(e) => {
            e.preventDefault();
            onAddExpense(input.title, input.amount, input.category);
            setInput({ title: '', amount: '', category: 'Food' });
          }}>
          Add Expense
        </button>
      </form>
    </section>
  );
}
