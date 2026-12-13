import { useState } from 'react';
import ExpenseForm from './ExpenseForm.jsx';

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);

  function handleAddExpense(title, amount, category) {
    const expense = {
      id: crypto.randomUUID(),
      title: title,
      amount: amount,
      category: category,
    };
    setExpenses([...expenses, expense]);
    
  }

    console.log(expenses);
  return (
    <>
           
      <ExpenseForm onAddExpense={handleAddExpense} />
    </>
  );
}
