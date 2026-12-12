(function(){
'use strict';
angular.module('creditCardDashboard').factory('DataAggregatorFactory',[function(){
return{computeKPIs:function(cards){
if(!cards||!cards.length){return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0};}
const kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0};
cards.forEach(function(card){
kpis.totalMonthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
});
return kpis;
}};
}]);
})();