(function(){
'use strict';
angular.module('creditCard.overview').service('KPIAggregationService',KPIAggregationService);
KPIAggregationService.$inject=['CreditCardDataFactory','$q','$cacheFactory'];
function KPIAggregationService(CreditCardDataFactory,$q,$cacheFactory){
const vm=this;
const cache=$cacheFactory('kpiCache');
const CACHE_TTL=300000;
vm.getConsolidatedKPIs=getConsolidatedKPIs;
vm.refreshKPIs=refreshKPIs;
function getConsolidatedKPIs(userId){
const cacheKey=`kpi_${userId}`;
const cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp)<CACHE_TTL){return $q.resolve(cached.data);}
return CreditCardDataFactory.fetchAllUserCards(userId).then(cards=>{
const totalCreditLimit=cards.reduce((sum,c)=>sum+c.creditLimit,0);
const availableCredit=cards.reduce((sum,c)=>sum+c.availableCredit,0);
const outstandingAmount=cards.reduce((sum,c)=>sum+c.outstandingBalance,0);
const monthlySpend=cards.reduce((sum,c)=>sum+(c.creditLimit-c.availableCredit-c.outstandingBalance),0);
const kpiData={monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,cardCount:cards.length,lastRefreshed:new Date()};
cache.put(cacheKey,{data:kpiData,timestamp:Date.now()});
return kpiData;
});
}
function refreshKPIs(userId){
const cacheKey=`kpi_${userId}`;
cache.remove(cacheKey);
return getConsolidatedKPIs(userId);
}
}
})();