(function(){
'use strict';
angular.module('dashboardModule').factory('kpiFactory',[function(){
return{computeKPIs:function(cardSummaries){
const kpi={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date().toISOString()};
kpi.monthlySpend=cardSummaries.reduce((sum,c)=>sum+(c.currentMonthSpend||0),0);
kpi.totalCreditLimit=cardSummaries.reduce((sum,c)=>sum+(c.creditLimit||0),0);
kpi.availableCredit=cardSummaries.reduce((sum,c)=>sum+(c.availableCredit||0),0);
kpi.outstandingAmount=cardSummaries.reduce((sum,c)=>sum+(c.outstandingAmount||0),0);
return kpi;
}};
}]);
})();