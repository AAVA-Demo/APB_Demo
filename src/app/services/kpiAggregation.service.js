(function(){
'use strict';
angular.module('creditCardApp').service('kpiAggregationService',['kpiCalculationService','$http','$q',function(kpiCalculationService,$http,$q){
const self=this;
self.aggregateKPIs=function(cards){
if(!cards||cards.length===0){
return{monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:0,lastRefreshed:new Date()};
}
const monthlySpend=kpiCalculationService.calculateMonthlySpend(cards);
const totalCreditLimit=kpiCalculationService.calculateTotalCreditLimit(cards);
const totalAvailableCredit=kpiCalculationService.calculateTotalAvailableCredit(cards);
const totalOutstanding=kpiCalculationService.calculateTotalOutstanding(cards);
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding,cardCount:cards.length,lastRefreshed:new Date()};
};
}]);
})();