import { useState } from 'react';
import ExpenseForm from './ExpenseForm.jsx';
import ExpenseSummary from './ExpenseSummary.jsx';
import ExpenseList from './ExpenseList.jsx';
import EditModal from './EditModal.jsx';
import '../Design/ExpenseTracker.css';

export default function ExpenseTracker() {
 
  const [expenses, setExpenses] = useState([]);

  const [selectedId, setSelectedId] = useState(null);

  const editingExpense = expenses.find((exp) => exp.id === selectedId);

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


  function handleSaveExpense(id, title, amount, category) {
    setExpenses(
      expenses.map((exp) =>
        exp.id === id
          ? { ...exp, title: title, amount: Number(amount), category: category }
          : exp
      )
    );
    setSelectedId(null);
  }


  function handleCloseEdit() {
    setSelectedId(null);
  }

  return (
    <section className="expense-container">
      <ExpenseForm onAddExpense={handleAddExpense} />
      <div className="container">
        <ExpenseSummary expense={expenses} />
        <ExpenseList
          expense={expenses}
          onDeleteExpense={handleDeleteExpense}
          onEditExpense={handleEditExpense}
        />
        {editingExpense && (
          <EditModal
     
            key={selectedId}
            expense={editingExpense}
            onSave={handleSaveExpense}
            onClose={handleCloseEdit}
          />
        )}
      </div>
    </section>
  );
}