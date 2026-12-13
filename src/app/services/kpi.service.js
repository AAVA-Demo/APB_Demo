(function(){
'use strict';
angular.module('creditCardApp').service('KPIService',KPIService);
KPIService.$inject=['CardDataService','TransactionService','$q','$cacheFactory'];
function KPIService(CardDataService,TransactionService,$q,$cacheFactory){
var cache=$cacheFactory('kpiCache');
var cacheTTL=300000;
this.getKPISummary=function(){
var cacheKey='kpiSummary';
var cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp)<cacheTTL){
return $q.resolve(cached.data);
}
return $q.all({balances:CardDataService.getAllCardBalances(),spend:TransactionService.getCurrentMonthSpend()}).then(function(results){
var balances=results.balances;
var spend=results.spend;
var totalCreditLimit=balances.reduce(function(sum,card){return sum+card.creditLimit;},0);
var availableCredit=balances.reduce(function(sum,card){return sum+card.availableCredit;},0);
var outstandingAmount=balances.reduce(function(sum,card){return sum+card.currentBalance;},0);
var kpiSummary={monthlySpend:spend.currentMonthSpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date(),cardCount:balances.length};
cache.put(cacheKey,{data:kpiSummary,timestamp:Date.now()});
return kpiSummary;
});
};
this.refreshKPIs=function(){
cache.remove('kpiSummary');
return this.getKPISummary();
};
}
})();