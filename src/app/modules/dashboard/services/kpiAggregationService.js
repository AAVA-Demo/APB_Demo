(function(){
'use strict';
angular.module('dashboardModule').service('KPIAggregationService',['CreditCardDataService','TransactionProcessingService','$q',function(CreditCardDataService,TransactionProcessingService,$q){
const svc=this;
let cachedData=null;
let cacheTime=null;
const CACHE_DURATION=30000;
svc.getKPIs=function(){
const now=Date.now();
if(cachedData&&cacheTime&&(now-cacheTime)<CACHE_DURATION){
return $q.resolve(cachedData);
}
return $q.all({
balances:CreditCardDataService.getBalances(),
monthlySpend:TransactionProcessingService.getMonthlySpend()
}).then(function(results){
const balances=results.balances;
const monthlySpend=results.monthlySpend;
let totalCreditLimit=0;
let availableCredit=0;
let outstandingAmount=0;
balances.forEach(function(card){
totalCreditLimit+=card.creditLimit;
availableCredit+=card.availableCredit;
outstandingAmount+=card.outstandingAmount;
});
const kpiData={
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
cachedData=kpiData;
cacheTime=now;
return kpiData;
});
};
}]);
})();