(function(){
'use strict';
angular.module('ccDashboardModule').service('DashboardGatewayService',['$q','CreditCardDataService','TransactionProcessingService','DataCacheFactory',function($q,CreditCardDataService,TransactionProcessingService,DataCacheFactory){
var self=this;
self.fetchKPIs=function(){
var cacheKey='dashboardKPIs';
var cached=DataCacheFactory.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $q.all({
creditData:CreditCardDataService.getCreditSummary(),
transactionData:TransactionProcessingService.getMonthlyData()
}).then(function(results){
var kpiData={
monthlySpend:results.transactionData.monthlySpend||0,
totalCreditLimit:results.creditData.totalLimit||0,
availableCredit:results.creditData.availableCredit||0,
outstandingAmount:results.transactionData.outstanding||0,
timestamp:new Date()
};
DataCacheFactory.put(cacheKey,kpiData,60);
return kpiData;
});
};
}]);
})();