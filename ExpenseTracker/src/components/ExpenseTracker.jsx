import { useState } from 'react';
import ExpenseForm from './ExpenseForm.jsx';
import ExpenseSummary from './ExpenseSummary.jsx';
import ExpenseList from './ExpenseList.jsx';
import EditModal from './EditModal.jsx';
import '../Design/ExpenseTracker.css';

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  function handleAddExpense(title, amount, category) {
    const expense = {
      id: crypto.randomUUID(),
      title: title,
      amount: Number(amount),
      category: category,
    };
    setExpenses([...expenses, expense]);
  }

  function handleDeleteExpense(id) {
      setExpenses(expenses.filter((exp) => exp.id !== id));
  }

  function handleEditExpense(id) {
    setSelectedId(id);
  }

  const editingExpense = expenses.find((exp) => exp.id === selectedId);


  return (
    <section className="expense-container">
      <ExpenseForm onAddExpense={handleAddExpense} />
      <div className="container">
        <ExpenseSummary expense={expenses} />
        <ExpenseList expense={expenses} onDeleteExpense={handleDeleteExpense} onEditExpense={handleEditExpense} />
        <EditModal expense={editingExpense}/>
      </div>
    </section>
  );
}
