(function(){
'use strict';
angular.module('dashboardModule').service('KpiCalculationService',[function(){
this.calculateAggregatedKPIs=function(cards){
let totalMonthlySpend=0,totalCreditLimit=0,totalOutstanding=0,totalAvailableCredit=0;
cards.forEach(function(card){
totalMonthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.totalLimit||0;
totalOutstanding+=card.outstandingAmount||0;
totalAvailableCredit+=(card.totalLimit||0)-(card.outstandingAmount||0);
});
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding,cardCount:cards.length};
};
}]);
})();