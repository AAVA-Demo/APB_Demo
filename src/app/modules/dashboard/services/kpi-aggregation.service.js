(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('KPIAggregationService',KPIAggregationService);
KPIAggregationService.$inject=['$q','CreditCardDataService','TransactionProcessingService'];
function KPIAggregationService($q,CreditCardDataService,TransactionProcessingService){
var service={getKPIs:getKPIs};
return service;
function getKPIs(){
var promises={
cards:CreditCardDataService.fetchAllCards(),
transactions:TransactionProcessingService.getCurrentMonthSummary()
};
return $q.all(promises).then(function(results){
var cards=results.cards;
var transactions=results.transactions;
var totalCreditLimit=cards.reduce(function(sum,card){return sum+card.creditLimit;},0);
var availableCredit=cards.reduce(function(sum,card){return sum+card.availableCredit;},0);
var outstandingAmount=cards.reduce(function(sum,card){return sum+card.currentBalance;},0);
var monthlySpend=transactions.currentMonthSpend;
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date(),
trendIndicators:{
monthlySpendTrend:calculateTrend(monthlySpend,transactions.previousMonthSpend),
availableCreditTrend:calculateTrend(availableCredit,transactions.previousAvailableCredit)
}
};
});
}
function calculateTrend(current,previous){
if(!previous||previous===0)return 'stable';
var change=((current-previous)/previous)*100;
if(change>5)return 'up';
if(change<-5)return 'down';
return 'stable';
}
}
})();