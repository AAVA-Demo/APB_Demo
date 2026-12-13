(function(){
'use strict';
angular.module('creditCardApp').service('KpiService',['$q','CardDataService','TransactionSummaryService',function($q,CardDataService,TransactionSummaryService){
var cache=null,cacheTime=null,cacheTTL=30000;
this.getKpiData=function(){
if(cache&&cacheTime&&(Date.now()-cacheTime<cacheTTL))return $q.resolve(cache);
return $q.all({cards:CardDataService.getAllCards(),summary:TransactionSummaryService.getMonthlySummary()}).then(function(res){
var cards=res.cards,summary=res.summary;
var totalLimit=0,availCredit=0,outstanding=0;
angular.forEach(cards,function(c){
totalLimit+=c.creditLimit||0;
availCredit+=c.availableCredit||0;
outstanding+=c.outstandingBalance||0;
});
var utilization=totalLimit>0?((outstanding/totalLimit)*100).toFixed(2):0;
cache={
monthlySpend:summary.currentMonthSpend||0,
totalCreditLimit:totalLimit,
availableCredit:availCredit,
outstandingAmount:outstanding,
utilizationPercentage:parseFloat(utilization),
lastUpdated:new Date().toISOString()
};
cacheTime=Date.now();
return cache;
});
};
}]);
})();