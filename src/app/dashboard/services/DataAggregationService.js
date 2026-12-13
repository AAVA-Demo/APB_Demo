(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('DataAggregationService',DataAggregationService);
DataAggregationService.$inject=[];
function DataAggregationService(){
var vm=this;
vm.aggregateKPIs=aggregateKPIs;
function aggregateKPIs(cards){
var totalMonthlySpend=0;
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
cards.forEach(function(card){
totalMonthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
});
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding,cards:cards};
}
}
})();