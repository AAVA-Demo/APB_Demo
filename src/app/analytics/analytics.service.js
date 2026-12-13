(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['CategorizationFactory','$q',function(CategorizationFactory,$q){
var vm=this;
var cache={};
vm.getSpendingAnalytics=function(cardId,dateRange){
var deferred=$q.defer();
var cacheKey=cardId+'_'+dateRange.startDate+'_'+dateRange.endDate;
if(cache[cacheKey]){
deferred.resolve(cache[cacheKey]);
return deferred.promise;
}
var params={};
if(cardId)params.cardId=cardId;
if(dateRange.startDate)params.startDate=dateRange.startDate;
if(dateRange.endDate)params.endDate=dateRange.endDate;
CategorizationFactory.fetchCategorizedTransactions(params).then(function(data){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryTotals={};
categories.forEach(function(cat){categoryTotals[cat]=0;});
var totalSpend=0;
if(data.transactions){
data.transactions.forEach(function(txn){
if(categoryTotals.hasOwnProperty(txn.category)){
categoryTotals[txn.category]+=txn.amount;
}
totalSpend+=txn.amount;
});
}
var currentMonthCategories=categories.map(function(cat){
return{
category:cat,
amount:categoryTotals[cat],
transactionCount:0,
percentage:totalSpend>0?(categoryTotals[cat]/totalSpend*100):0
};
});
var topCategory=currentMonthCategories.reduce(function(max,cat){
return cat.amount>max.amount?cat:max;
},{category:'',amount:0});
var analyticsData={
currentMonthCategories:currentMonthCategories,
monthlyTrends:data.monthlyTrends||[],
topCategory:topCategory.category,
totalSpend:totalSpend
};
cache[cacheKey]=analyticsData;
deferred.resolve(analyticsData);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();