(function(){
'use strict';
angular.module('creditCardApp').service('kpiAggregationService',['creditCardDataFactory','transactionDataFactory','$q',function(creditCardDataFactory,transactionDataFactory,$q){
var self=this;
self.aggregateKPIs=function(){
var promises={
cards:creditCardDataFactory.getCardSummaries(),
spend:transactionDataFactory.getMonthlySpend()
};
return $q.all(promises).then(function(results){
var cards=results.cards;
var spend=results.spend;
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var availableCredit=cards.reduce(function(sum,c){return sum+c.availableBalance;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.currentBalance;},0);
return{
monthlySpend:spend.totalSpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
});
};
}]);
})();