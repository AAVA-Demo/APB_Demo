(function(){
'use strict';
angular.module('creditCard.dashboard').factory('KPIAggregatorFactory',KPIAggregatorFactory);
function KPIAggregatorFactory(){
return{
calculateKPIs:function(cards,transactions){
const totalCreditLimit=cards.reduce((sum,card)=>sum+card.creditLimit,0);
const totalOutstandingAmount=cards.reduce((sum,card)=>sum+card.outstandingAmount,0);
const totalAvailableCredit=cards.reduce((sum,card)=>sum+card.availableCredit,0);
const currentMonth=new Date().getMonth();
const currentYear=new Date().getFullYear();
const monthlySpend=transactions.filter(txn=>{
const txnDate=new Date(txn.date);
return txnDate.getMonth()===currentMonth&&txnDate.getFullYear()===currentYear;
}).reduce((sum,txn)=>sum+txn.amount,0);
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstandingAmount:totalOutstandingAmount,
lastUpdated:new Date()
};
}
};
}
})();