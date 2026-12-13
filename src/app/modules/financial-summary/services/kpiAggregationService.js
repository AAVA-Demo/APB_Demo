(function(){
'use strict';
angular.module('financialSummaryModule').service('kpiAggregationService',['creditCardDataFactory','transactionDataFactory','$q',function(creditCardDataFactory,transactionDataFactory,$q){
var self=this;
self.aggregateKPIs=function(){
var promises={cardSummaries:creditCardDataFactory.getCardSummaries(),monthlySpend:transactionDataFactory.getMonthlySummary()};
return $q.all(promises).then(function(results){
var cardSummaries=results.cardSummaries||[];
var monthlySpendData=results.monthlySpend||{};
var totalCreditLimit=cardSummaries.reduce(function(sum,card){
return sum+(card.creditLimit||0);},0);
var availableCredit=cardSummaries.reduce(function(sum,card){
return sum+(card.availableBalance||0);},0);
var outstandingAmount=cardSummaries.reduce(function(sum,card){
return sum+(card.currentBalance||0);},0);
var monthlySpend=monthlySpendData.totalSpend||0;
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};}).catch(function(error){
return $q.reject(error);});};
}]);
})();