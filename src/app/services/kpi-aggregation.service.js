(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',[function(){
this.aggregateKpis=function(cards){
var kpis={totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,totalMonthlySpend:0,cardCount:cards.length,lastRefreshed:new Date()};
cards.forEach(function(card){
kpis.totalCreditLimit+=card.creditLimit;
kpis.totalAvailableCredit+=card.availableCredit;
kpis.totalOutstandingAmount+=card.outstandingAmount;
kpis.totalMonthlySpend+=card.monthlySpend;
});
return kpis;
};
}]);
})();