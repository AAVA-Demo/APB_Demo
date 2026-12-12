(function(){
'use strict';
angular.module('spendingAnalyticsModule').factory('AggregationFactory',['$cacheFactory','CategoryService',function($cacheFactory,CategoryService){
var cache=$cacheFactory('aggregationCache');
return{
aggregateData:function(transactions){
var cacheKey='aggregated_'+transactions.length;
var cached=cache.get(cacheKey);
if(cached){
return Promise.resolve(cached);
}
var categoryMap={};
var monthMap={};
transactions.forEach(function(txn){
var category=CategoryService.categorize(txn);
if(!categoryMap[category]){
categoryMap[category]={category:category,totalAmount:0,transactionCount:0,color:'#'+Math.floor(Math.random()*16777215).toString(16)};
}
categoryMap[category].totalAmount+=txn.amount;
categoryMap[category].transactionCount++;
var date=new Date(txn.transactionDate);
var year=date.getFullYear();
var month=date.getMonth()+1;
var monthKey=year+'-'+month;
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,year:year,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var categorySpending=Object.values(categoryMap);
var total=categorySpending.reduce(function(sum,c){return sum+c.totalAmount;},0);
categorySpending.forEach(function(c){
c.percentage=(c.totalAmount/total)*100;
});
var monthlyTrends=Object.values(monthMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
var result={categorySpending:categorySpending,monthlyTrends:monthlyTrends};
cache.put(cacheKey,result);
return Promise.resolve(result);
}
};
}]);
})();