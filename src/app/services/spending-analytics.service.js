(function(){
'use strict';
angular.module('creditCardApp').service('SpendingAnalyticsService',['TransactionAggregatorFactory','$q','$http','$cacheFactory',function(TransactionAggregatorFactory,$q,$http,$cacheFactory){
var cache=$cacheFactory('analyticsCache');
var CACHE_TTL=300000;
var predefinedCategories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategorySpending=function(category,dateRange){
var cacheKey='cat_'+(category||'all')+'_'+(dateRange?dateRange.start+'_'+dateRange.end:'all');
var cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
return TransactionAggregatorFactory.aggregateByCategory(category,dateRange).then(function(data){
var total=data.reduce(function(sum,item){return sum+item.amount;},0);
data.forEach(function(item){
item.percentage=total>0?(item.amount/total*100):0;
});
cache.put(cacheKey,{data:data,timestamp:Date.now()});
return data;
});
};
this.getMonthlyTrends=function(dateRange){
var cacheKey='monthly_'+(dateRange?dateRange.start+'_'+dateRange.end:'all');
var cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
return TransactionAggregatorFactory.aggregateByMonth(dateRange).then(function(data){
cache.put(cacheKey,{data:data,timestamp:Date.now()});
return data;
});
};
this.getCardWiseSpending=function(dateRange){
var cacheKey='cardwise_'+(dateRange?dateRange.start+'_'+dateRange.end:'all');
var cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
return TransactionAggregatorFactory.aggregateByCard(dateRange).then(function(data){
data.forEach(function(card){
card.categorySpending=Object.keys(card.categorySpending).map(function(cat){
return {category:cat,amount:card.categorySpending[cat]};
});
});
cache.put(cacheKey,{data:data,timestamp:Date.now()});
return data;
});
};
this.getPredefinedCategories=function(){
return predefinedCategories;
};
}]);
})();