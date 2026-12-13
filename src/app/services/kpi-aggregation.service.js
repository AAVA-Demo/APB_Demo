(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',['CreditCardDataFactory','TransactionService','$q',function(CreditCardDataFactory,TransactionService,$q){
this.getKpis=function(){
var deferred=$q.defer();
$q.all({cards:CreditCardDataFactory.fetchAllCards(),transactions:TransactionService.getMonthlySpend()}).then(function(results){
var cards=results.cards;
var monthlySpend=results.transactions.monthlySpend;
var totalCreditLimit=cards.reduce(function(sum,card){return sum+card.cardLimit;},0);
var outstandingAmount=cards.reduce(function(sum,card){return sum+card.currentBalance;},0);
var availableCredit=totalCreditLimit-outstandingAmount;
var kpiData={monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};
deferred.resolve(kpiData);},function(error){
deferred.reject(error);});
return deferred.promise;};
}]);
})();