(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['$q','$cacheFactory','APIFactory',function($q,$cacheFactory,APIFactory){
const self=this;
const cache=$cacheFactory('kpiCache');
const CACHE_KEY='dashboardKPIs';
const CACHE_TTL=300000;
self.getKPIs=function(){
const cached=cache.get(CACHE_KEY);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
const cardPromise=APIFactory.get('/cards/summary');
const txPromise=APIFactory.get('/transactions/monthly');
return $q.all([cardPromise,txPromise]).then(function(results){
const cardData=results[0];
const txData=results[1];
const kpiData={
monthlySpend:txData.monthlySpend||0,
totalCreditLimit:cardData.totalCreditLimit||0,
availableCredit:cardData.availableCredit||0,
outstandingAmount:cardData.outstandingAmount||0,
cardCount:cardData.cardCount||0,
lastUpdated:new Date()
};
cache.put(CACHE_KEY,{data:kpiData,timestamp:Date.now()});
return kpiData;
}).catch(function(error){
const fallback=cache.get(CACHE_KEY);
if(fallback){
return fallback.data;
}
return $q.reject(error);
});
};
self.refreshKPIs=function(){
cache.remove(CACHE_KEY);
return self.getKPIs();
};
}]);
})();