(function(){
'use strict';
angular.module('dashboardModule').service('KpiCalculationService',[function(){
const self=this;
self.calculateKPIs=function(cards){
let totalMonthlySpend=0,totalCreditLimit=0,totalAvailableCredit=0,totalOutstanding=0;
cards.forEach(function(card){
totalMonthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.totalLimit||0;
totalOutstanding+=card.outstandingAmount||0;
totalAvailableCredit+=card.availableCredit||0;
});
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding,cardCount:cards.length};
};
}]);
})();