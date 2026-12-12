(function(){
'use strict';
angular.module('creditCardApp').service('TransactionAggregationService',['TransactionAPIService','$q','$cacheFactory',function(TransactionAPIService,$q,$cacheFactory){
const self=this;
const cache=$cacheFactory('transactionAggCache');
self.getAggregatedData=function(){
const cached=cache.get('aggregatedData');
if(cached){return $q.resolve(cached);}
const deferred=$q.defer();
TransactionAPIService.fetchTransactions().then(function(response){
const transactions=response.data;
const monthlyMap={};
const categoryMap={};
transactions.forEach(t=>{
const monthKey=t.date.toISOString().substring(0,7);
if(!monthlyMap[monthKey]){monthlyMap[monthKey]=0;}
monthlyMap[monthKey]+=t.amount;
if(!categoryMap[t.category]){categoryMap[t.category]=0;}
categoryMap[t.category]+=t.amount;
});
const monthlyTrends=Object.keys(monthlyMap).sort().map(m=>({month:m,totalSpend:monthlyMap[m]}));
const totalSpend=Object.values(categoryMap).reduce((sum,v)=>sum+v,0);
const categoryBreakdown=Object.keys(categoryMap).map(cat=>({category:cat,totalSpend:categoryMap[cat],percentage:((categoryMap[cat]/totalSpend)*100).toFixed(2)}));
const aggregated={monthlyTrends:monthlyTrends,categoryBreakdown:categoryBreakdown};
cache.put('aggregatedData',aggregated);
deferred.resolve(aggregated);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();