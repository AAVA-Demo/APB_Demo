(function(){
'use strict';
angular.module('creditCardDashboard').service('AggregationService',[function(){
var vm=this;
vm.aggregateKPIs=function(cards){
var kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,cardCount:cards.length,lastUpdated:new Date()};
cards.forEach(function(card){
kpis.totalMonthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstandingAmount+=card.outstandingAmount||0;
});
return kpis;
};
}]);
})();