(function(){
'use strict';
angular.module('creditCardApp').service('kpiCalculatorService',['creditCardDataFactory','transactionDataFactory','$q',function(creditCardDataFactory,transactionDataFactory,$q){
var self=this;
self.calculateKPIs=function(){
var promises={
cards:creditCardDataFactory.getAllCards(),
transactions:transactionDataFactory.getMonthlyTransactions()
};
return $q.all(promises).then(function(results){
var cards=results.cards;
var transactions=results.transactions;
var monthlySpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var availableCredit=cards.reduce(function(sum,c){return sum+c.availableBalance;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.currentBalance;},0);
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
});
};
}]);
})();