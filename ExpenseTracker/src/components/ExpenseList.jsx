import '../Design/ExpenseList.css';

export default function ExpenseList({ expense, onDeleteExpense, onEditExpense }) {
  return (
    <section className="expenselist-container">
      <ul className="expense-list">
        {expense.map((exp) => (
          <li key={exp.id} className="expense-item">
            <div className="expense-wrapper">
              <div className="expense-left-texts">
                <span className="expense-title">{exp.title}</span>
                <span className="expense-category">{exp.category}</span>
              </div>

              <div className="expense-right-texts">
                <span className="expense-amount">₱{exp.amount.toFixed(2)}</span>
                <button onClick={() => onEditExpense(exp.id)}>Edit</button>
                <button onClick={() => onDeleteExpense(exp.id)}>Delete</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
