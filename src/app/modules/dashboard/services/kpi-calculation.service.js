(function(){
'use strict';
angular.module('creditCardDashboard').service('KpiCalculationService',KpiCalculationService);
KpiCalculationService.$inject=[];
function KpiCalculationService(){
this.calculateKpis=function(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0};
}
var totalMonthlySpend=cards.reduce(function(sum,card){return sum+(card.monthlySpend||0);},0);
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.totalLimit||0);},0);
var totalAvailableCredit=cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
var totalOutstanding=cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding};
};
}
})();