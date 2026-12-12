(function(){
'use strict';
angular.module('dashboardModule').service('KPICalculationService',[function(){
const self=this;
self.calculateKPIs=function(cardsSummary,transactionData){
const kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date()};
if(cardsSummary&&cardsSummary.length>0){
kpis.totalCreditLimit=cardsSummary.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
kpis.availableCredit=cardsSummary.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
kpis.outstandingAmount=cardsSummary.reduce(function(sum,card){return sum+(card.outstandingBalance||0);},0);
}
if(transactionData&&transactionData.currentMonthSpend!==undefined){
kpis.monthlySpend=transactionData.currentMonthSpend;
}
return kpis;
};
}]);
})();