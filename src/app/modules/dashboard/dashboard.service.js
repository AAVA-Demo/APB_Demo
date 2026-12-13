(function(){
'use strict';
angular.module('creditCardDashboard').service('DashboardService',['CreditCardDataFactory','TransactionFactory','$q',function(CreditCardDataFactory,TransactionFactory,$q){
this.getKPIs=function(){
const promises={
cards:CreditCardDataFactory.getAllCards(),
transactions:TransactionFactory.getMonthlyTransactions()
};
return $q.all(promises).then(function(results){
const cards=results.cards||[];
const transactions=results.transactions||[];
const totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
const totalAvailableCredit=cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
const totalOutstandingAmount=cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
const monthlySpend=transactions.reduce(function(sum,txn){return sum+(txn.amount||0);},0);
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstandingAmount:totalOutstandingAmount,
lastUpdated:new Date()
};
});
};
}]);
})();