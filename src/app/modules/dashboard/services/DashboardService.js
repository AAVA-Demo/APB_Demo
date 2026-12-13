(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['DashboardApiFactory','$q','$cacheFactory',function(DashboardApiFactory,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('dashboardCache');
var CACHE_KEY='kpiData';
var CACHE_TTL=300000;
self.getKPIs=function(){
var cached=cache.get(CACHE_KEY);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
return $q.all({
cards:DashboardApiFactory.getCardSummary(),
transactions:DashboardApiFactory.getTransactionSummary()
}).then(function(results){
var cardData=results.cards;
var transactionData=results.transactions;
var totalCreditLimit=cardData.reduce(function(sum,card){return sum+card.creditLimit;},0);
var outstandingAmount=cardData.reduce(function(sum,card){return sum+card.outstandingAmount;},0);
var availableCredit=totalCreditLimit-outstandingAmount;
var kpi={
monthlySpend:transactionData.monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
cardCount:cardData.length,
lastUpdated:new Date()
};
cache.put(CACHE_KEY,{data:kpi,timestamp:Date.now()});
return kpi;
});
};
}]);
})();