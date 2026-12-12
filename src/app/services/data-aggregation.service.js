(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',['$cacheFactory',function($cacheFactory){
var self=this;
var cache=$cacheFactory('aggregationCache');
self.aggregateByCategory=function(transactions){
var cacheKey='cat_'+JSON.stringify(transactions.map(function(t){return t.id}));
var cached=cache.get(cacheKey);
if(cached){return cached}
var categoryMap={};
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){categoryMap[cat]={category:cat,amount:0,transactionCount:0}}
categoryMap[cat].amount+=txn.amount;
categoryMap[cat].transactionCount++;
});
var total=Object.values(categoryMap).reduce(function(sum,c){return sum+c.amount},0);
var result=Object.values(categoryMap).map(function(c){
c.percentage=total>0?(c.amount/total*100):0;
return c;
});
cache.put(cacheKey,result);
return result;
};
self.aggregateByMonth=function(transactions){
var cacheKey='mon_'+JSON.stringify(transactions.map(function(t){return t.id}));
var cached=cache.get(cacheKey);
if(cached){return cached}
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1<10?'0':'')+(date.getMonth()+1);
if(!monthMap[monthKey]){monthMap[monthKey]={month:monthKey,totalAmount:0,categoryBreakdown:{}}}
monthMap[monthKey].totalAmount+=txn.amount;
var cat=txn.category||'Miscellaneous';
if(!monthMap[monthKey].categoryBreakdown[cat]){monthMap[monthKey].categoryBreakdown[cat]={category:cat,amount:0,transactionCount:0}}
monthMap[monthKey].categoryBreakdown[cat].amount+=txn.amount;
monthMap[monthKey].categoryBreakdown[cat].transactionCount++;
});
var result=Object.keys(monthMap).sort().map(function(key){
var m=monthMap[key];
m.categoryBreakdown=Object.values(m.categoryBreakdown);
return m;
});
cache.put(cacheKey,result);
return result;
};
}]);
})();