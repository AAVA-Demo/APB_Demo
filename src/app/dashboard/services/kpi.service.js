(function(){
'use strict';
angular.module('dashboard').service('KPIService',['CreditCardDataFactory','$cacheFactory','$q',function(CreditCardDataFactory,$cacheFactory,$q){
const cache=$cacheFactory('kpiCache');
const CACHE_KEY='kpis';
const CACHE_TTL=30000;
this.getKPIs=function(){
const cached=cache.get(CACHE_KEY);
const now=Date.now();
if(cached&&(now-cached.timestamp)<CACHE_TTL){
return $q.resolve(cached.data);
}
return $q.all([CreditCardDataFactory.fetchAllCards(),CreditCardDataFactory.fetchMonthlySpend()]).then(results=>{
const cards=results[0];
const monthlySpend=results[1];
const totalCreditLimit=cards.reduce((sum,card)=>sum+(card.creditLimit||0),0);
const totalAvailableCredit=cards.reduce((sum,card)=>sum+(card.availableCredit||0),0);
const totalOutstanding=cards.reduce((sum,card)=>sum+(card.outstandingAmount||0),0);
const kpis={monthlySpend:monthlySpend.amount||0,totalCreditLimit,totalAvailableCredit,totalOutstanding,lastUpdated:new Date()};
cache.put(CACHE_KEY,{data:kpis,timestamp:now});
return kpis;
}).catch(err=>{
if(cached){
return cached.data;
}
return $q.reject(err);
});
};
}]);
})();