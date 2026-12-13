(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',['CreditCardDataFactory','TransactionService','$q',function(CreditCardDataFactory,TransactionService,$q){
this.getKpiData=function(){
var deferred=$q.defer();
$q.all({cards:CreditCardDataFactory.getAllCards(),transactions:TransactionService.getMonthlyTransactions()})
.then(function(results){
var cards=results.cards;
var transactions=results.transactions;
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit;
availableCredit+=card.availableCredit;
outstandingAmount+=card.outstandingBalance;
});
var monthlySpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var kpiData={monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();