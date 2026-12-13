(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',[function(){
this.aggregateKPIs=function(cards,transactions){
var totalCreditLimit=0,availableCredit=0,outstandingAmount=0,monthlySpend=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit;
availableCredit+=card.availableCredit;
outstandingAmount+=card.outstandingAmount;
});
transactions.forEach(function(txn){
monthlySpend+=txn.amount;
});
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount};
};
this.calculateKPIs=function(cards,transactions){
return this.aggregateKPIs(cards,transactions);
};
}]);
})();