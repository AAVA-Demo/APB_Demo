(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['TransactionService','$q',function(TransactionService,$q){
const service=this;
service.getSpendingAnalytics=function(){
const deferred=$q.defer();
TransactionService.fetchCategorizedTransactions().then(function(transactions){
const categoryMap={};
const monthMap={};
let totalSpend=0;
transactions.forEach(function(txn){
totalSpend+=txn.amount;
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalSpend:0,transactionCount:0};
}
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount+=1;
const month=txn.date.substring(0,7);
if(!monthMap[month]){
monthMap[month]={month:month,totalSpend:0};
}
monthMap[month].totalSpend+=txn.amount;
});
const categorySpends=Object.values(categoryMap);
const monthlyTrends=Object.values(monthMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
let topCategory='';
let maxSpend=0;
categorySpends.forEach(function(cat){
if(cat.totalSpend>maxSpend){
maxSpend=cat.totalSpend;
topCategory=cat.category;
}
});
const analyticsData={
categorySpends:categorySpends,
monthlyTrends:monthlyTrends,
totalSpend:totalSpend,
topCategory:topCategory
};
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();