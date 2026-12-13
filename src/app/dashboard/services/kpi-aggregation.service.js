(function(){
'use strict';
angular.module('creditCardDashboard').service('KPIAggregationService',['$q','CreditCardDataFactory','TransactionDataFactory',function($q,CreditCardDataFactory,TransactionDataFactory){
this.getAggregatedKPIs=function(){
var deferred=$q.defer();
$q.all({cards:CreditCardDataFactory.getAllCards(),transactions:TransactionDataFactory.getMonthlyTransactions()}).then(function(results){
var cards=results.cards;
var transactions=results.transactions;
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
var monthlySpend=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit;
totalAvailableCredit+=card.availableCredit;
totalOutstanding+=card.outstandingAmount;
});
transactions.forEach(function(txn){
monthlySpend+=txn.amount;
});
var kpiData={monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();