(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('SpendingAnalyticsService',['CategorizationFactory','$q',function(CategorizationFactory,$q){
var vm=this;
var cache={};
vm.getSpendingAnalytics=function(cardId,period){
var deferred=$q.defer();
var cacheKey=cardId+'_'+period;
if(cache[cacheKey]){
deferred.resolve(cache[cacheKey]);
return deferred.promise;
}
var params={};
if(cardId)params.cardId=cardId;
if(period)params.period=period;
CategorizationFactory.fetchAnalytics(params).then(function(data){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryBreakdown=categories.map(function(cat){
var catData=data.categoryBreakdown?data.categoryBreakdown.find(function(c){return c.category===cat;}):null;
return{
category:cat,
amount:catData?catData.amount:0,
transactionCount:catData?catData.transactionCount:0,
percentageOfTotal:catData?catData.percentageOfTotal:0
};
});
var topCategory=categoryBreakdown.reduce(function(max,cat){
return cat.amount>max.amount?cat:max;
},{category:'',amount:0});
var spendingAnalytics={
currentPeriod:{
totalSpend:data.totalSpend||0,
categoryBreakdown:categoryBreakdown
},
trends:data.trends||[],
topCategory:topCategory.category
};
cache[cacheKey]=spendingAnalytics;
deferred.resolve(spendingAnalytics);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();