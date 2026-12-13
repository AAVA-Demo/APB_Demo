(function(){
'use strict';
angular.module('dashboardModule').factory('KpiService',['ApiGatewayService','CardDataService','TransactionProcessingService','DashboardSummary','$q',function(ApiGatewayService,CardDataService,TransactionProcessingService,DashboardSummary,$q){
var service={};
service.getKpiData=function(){
return $q.all({
cards:CardDataService.getAllCards(),
spend:TransactionProcessingService.getMonthlySpend()
}).then(function(results){
var cards=results.cards||[];
var spendData=results.spend||{};
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.totalCreditLimit||0);},0);
var availableCredit=cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
var outstandingAmount=cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
var monthlySpend=spendData.totalSpend||0;
var creditUtilization=totalCreditLimit>0?((totalCreditLimit-availableCredit)/totalCreditLimit*100):0;
var summaryData={
userId:'current-user',
totalCards:cards.length,
kpis:{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
},
creditUtilizationPercentage:creditUtilization
};
return new DashboardSummary(summaryData);
}).catch(function(error){
console.error('KPI aggregation error:',error);
return $q.reject(error);
});
};
return service;
}]);
})();