(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['TransactionDataFactory','CategoryService','$q',function(TransactionDataFactory,CategoryService,$q){
var vm=this;
vm.cachedAnalytics=null;
vm.getSpendingAnalytics=function(userId,months){
var deferred=$q.defer();
if(vm.cachedAnalytics){
deferred.resolve(vm.cachedAnalytics);
return deferred.promise;
}
TransactionDataFactory.fetchTransactions(userId,{months:months||12}).then(function(transactions){
var categorized=CategoryService.categorizeTransactions(transactions);
var analytics=vm.aggregateAnalytics(categorized);
vm.cachedAnalytics=analytics;
deferred.resolve(analytics);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.aggregateAnalytics=function(transactions){
var categorySpending={};
var monthlyTrends={};
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
angular.forEach(categories,function(cat){
categorySpending[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var totalSpend=0;
angular.forEach(transactions,function(txn){
var cat=txn.category||'Miscellaneous';
if(categorySpending[cat]){
categorySpending[cat].totalAmount+=txn.amount||0;
categorySpending[cat].transactionCount++;
}
totalSpend+=txn.amount||0;
var monthKey=txn.transactionDate?new Date(txn.transactionDate).toISOString().substring(0,7):'Unknown';
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyTrends[monthKey].totalSpend+=txn.amount||0;
if(!monthlyTrends[monthKey].categoryBreakdown[cat]){
monthlyTrends[monthKey].categoryBreakdown[cat]=0;
}
monthlyTrends[monthKey].categoryBreakdown[cat]+=txn.amount||0;
});
angular.forEach(categorySpending,function(catData){
if(totalSpend>0){
catData.percentage=(catData.totalAmount/totalSpend)*100;
}
});
var monthlyArray=[];
angular.forEach(monthlyTrends,function(val,key){
monthlyArray.push(val);
});
monthlyArray.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{categorySpending:categorySpending,monthlyTrends:monthlyArray,totalSpend:totalSpend};
};
vm.clearCache=function(){
vm.cachedAnalytics=null;
};
}]);
})();