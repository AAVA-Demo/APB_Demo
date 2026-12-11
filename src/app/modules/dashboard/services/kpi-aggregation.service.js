(function(){
'use strict';
angular.module('dashboardModule').service('KPIAggregationService',['CreditCardDataFactory','CacheService','$q',function(CreditCardDataFactory,CacheService,$q){
var self=this;
this.getKPIs=function(){
var cached=CacheService.checkCache('kpi-data');
if(cached){
return $q.resolve(cached);
}
return CreditCardDataFactory.getCardSummaries().then(function(summaries){
var kpi=self.aggregateKPIs(summaries);
CacheService.storeCache('kpi-data',kpi);
return kpi;
},function(error){
return $q.reject(error);
});
};
this.aggregateKPIs=function(summaries){
var kpi={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date()};
if(summaries&&summaries.length>0){
summaries.forEach(function(card){
kpi.monthlySpend+=card.currentMonthSpend||0;
kpi.totalCreditLimit+=card.creditLimit||0;
kpi.availableCredit+=card.availableCredit||0;
kpi.outstandingAmount+=card.outstandingAmount||0;
});
}
return kpi;
};
}]);
})();