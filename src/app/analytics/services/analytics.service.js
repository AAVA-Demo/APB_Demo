(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsService',['TransactionService','CategorizationService','$q',function(TransactionService,CategorizationService,$q){
return{
getSpendingAnalytics:function(dateRange){
var deferred=$q.defer();
TransactionService.getTransactions(dateRange).then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var categoryMap={};
var monthlyMap={};
var totalSpend=0;
categorized.forEach(function(txn){
totalSpend+=txn.amount;
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount+=1;
var monthKey=txn.transactionDate.getFullYear()+'-'+(txn.transactionDate.getMonth()+1);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyMap[monthKey].totalSpend+=txn.amount;
if(!monthlyMap[monthKey].categoryBreakdown[txn.category]){
monthlyMap[monthKey].categoryBreakdown[txn.category]=0;
}
monthlyMap[monthKey].categoryBreakdown[txn.category]+=txn.amount;
});
var categorySpending=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=totalSpend>0?(cat.totalAmount/totalSpend*100).toFixed(2):0;
return cat;
});
var monthlyTrends=Object.keys(monthlyMap).map(function(key){
var month=monthlyMap[key];
month.categoryBreakdown=Object.keys(month.categoryBreakdown).map(function(catKey){
return{category:catKey,totalAmount:month.categoryBreakdown[catKey]};
});
return month;
}).sort(function(a,b){return a.month.localeCompare(b.month);});
var analyticsData={categorySpending:categorySpending,monthlyTrends:monthlyTrends,totalSpend:totalSpend,dateRange:dateRange||{startDate:null,endDate:null}};
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();