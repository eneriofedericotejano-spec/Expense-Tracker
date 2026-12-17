import '../Design/ExpenseSummary.css';

export default function ExpenseSummary({ expense }) {

    const total = expense.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section className="expensesummary-container">
      <p className="expensesummary-title">Total</p>
      {expense.length === 0 ? <p className="expense-total">No items!</p> : <p className="expense-total">₱{total.toFixed(2)}</p>}
      <ul>
        {expense.map((item) => (
          <li key={item.id}>
           <span className='item-title'>{item.title.charAt(0).toUpperCase() + item.title.slice(1)}</span>
           <span>₱{Number(item.amount).toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
