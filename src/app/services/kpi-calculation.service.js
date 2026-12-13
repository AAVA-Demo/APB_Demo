(function(){
'use strict';
angular.module('creditCardApp').service('KPICalculationService',[function(){
var service=this;
service.calculateKPIs=function(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,cards:[]};
}
var kpis={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstandingAmount:0,
cards:cards
};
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