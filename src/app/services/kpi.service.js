(function(){
'use strict';
angular.module('creditCardApp').factory('KPIService',['CreditCardDataService','TransactionService','$q',function(CreditCardDataService,TransactionService,$q){
return{
getAggregatedKPIs:function(){
return $q.all({
cards:CreditCardDataService.getAllCards(),
transactions:TransactionService.getMonthlyTransactions()
}).then(results=>{
const cards=results.cards||[];
const transactions=results.transactions||{};
const totalCreditLimit=cards.reduce((sum,card)=>sum+(card.totalLimit||0),0);
const availableCredit=cards.reduce((sum,card)=>sum+(card.availableCredit||0),0);
const outstandingAmount=cards.reduce((sum,card)=>sum+(card.outstandingAmount||0),0);
const monthlySpend=transactions.totalSpend||0;
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
}).catch(error=>{
console.error('Error aggregating KPIs:',error);
return $q.reject(error);});
}
};
}]);
})();