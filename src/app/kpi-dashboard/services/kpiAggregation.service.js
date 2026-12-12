(function(){
'use strict';
angular.module('kpiDashboard').service('KPIAggregationService',['$q','$cacheFactory','CardDataSourceService','TransactionDataService',function($q,$cacheFactory,CardDataSourceService,TransactionDataService){
var cache=$cacheFactory('kpiCache');
this.getAggregatedKPIs=function(){
var cached=cache.get('aggregatedKPIs');
if(cached){
return $q.resolve(cached);
}
return $q.all({
cardData:CardDataSourceService.getCardData(),
monthlySpend:TransactionDataService.getMonthlySpend()
}).then(function(results){
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
results.cardData.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingAmount||0;
});
var kpis={
monthlySpend:results.monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
utilizationPercentage:(outstandingAmount/totalCreditLimit)*100
};
cache.put('aggregatedKPIs',kpis);
setTimeout(function(){cache.remove('aggregatedKPIs');},30000);
return kpis;
});
};
}]);
})();