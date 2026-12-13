(function(){
'use strict';
angular.module('dashboardModule').service('kpiAggregationService',['calculationService',function(calculationService){
this.aggregateKPIs=function(creditCards){
const totalMonthlySpend=calculationService.calculateTotalMonthlySpend(creditCards);
const totalCreditLimit=calculationService.calculateTotalCreditLimit(creditCards);
const totalAvailableCredit=calculationService.calculateTotalAvailableCredit(creditCards);
const totalOutstanding=calculationService.calculateTotalOutstanding(creditCards);
const creditUtilizationPercentage=calculationService.calculateUtilization(totalOutstanding,totalCreditLimit);
return{
totalMonthlySpend:totalMonthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding,
creditUtilizationPercentage:creditUtilizationPercentage,
cardCount:creditCards.length
};
};
}]);
})();