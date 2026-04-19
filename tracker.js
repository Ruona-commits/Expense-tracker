 let total =0;

 let expenses =[];

 function addExpense(){
  let desc=  document.getElementById("desc").value;
  let amount =  document.getElementById("amount").value
  let category =  document.getElementById("category").value
if (!desc || !amount) return;

expenses.push({
    desc:desc,
    amount:amount,
    category:category,
})
total=total+Number(amount);

document.getElementById("balance").textContent = "₦" + total.toLocaleString()

renderExpense()
 }

 function renderExpense(){

    const listCard = document.getElementById("expense-list")
    listCard.innerHTML ="";
    expenses.forEach(function(expense){
   listCard.innerHTML += "<div class='expense-item'><span>" + expense.desc + "</span><span>" + expense.category + "</span><span>₦" + Number(expense.amount).toLocaleString() + "</span></div>" })
 }