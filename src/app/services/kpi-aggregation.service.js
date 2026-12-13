(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataService','TransactionService','$q',function(CreditCardDataService,TransactionService,$q){
var self=this;
self.aggregateKPIs=function(){
var deferred=$q.defer();
$q.all([
CreditCardDataService.getAllCards(),
TransactionService.getMonthlyTransactions()
]).then(function(results){
var cards=results[0];
var transactions=results[1];
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var totalOutstanding=cards.reduce(function(sum,c){return sum+c.currentBalance;},0);
var availableCredit=totalCreditLimit-totalOutstanding;
var monthlySpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var kpis={
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:totalOutstanding,
lastRefreshed:new Date()
};
deferred.resolve(kpis);
});
return deferred.promise;
};
}]);
})();