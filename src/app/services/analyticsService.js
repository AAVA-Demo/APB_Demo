(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsService',['TransactionService','$q',function(TransactionService,$q){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const service={
getCategorySpending:function(dateRange){
const deferred=$q.defer();
TransactionService.getTransactions(dateRange).then(function(transactions){
const categoryMap={};
let totalSpend=0;
CATEGORIES.forEach(function(cat){categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};});
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
totalSpend+=txn.amount;
}
});
const categoryData=CATEGORIES.map(function(cat){
const item=categoryMap[cat];
item.percentage=totalSpend>0?(item.totalAmount/totalSpend*100):0;
return item;
});
deferred.resolve({categoryData:categoryData,totalSpend:totalSpend});
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getMonthlyTrends:function(dateRange){
const deferred=$q.defer();
TransactionService.getTransactions(dateRange).then(function(transactions){
const monthMap={};
transactions.forEach(function(txn){
const month=txn.transactionDate.substring(0,7);
if(!monthMap[month]){
monthMap[month]={month:month,totalSpend:0,categoryBreakdown:{}};
}
monthMap[month].totalSpend+=txn.amount;
if(!monthMap[month].categoryBreakdown[txn.category]){
monthMap[month].categoryBreakdown[txn.category]=0;
}
monthMap[month].categoryBreakdown[txn.category]+=txn.amount;
});
const trendData=Object.keys(monthMap).sort().map(function(key){
const item=monthMap[key];
item.categoryBreakdown=Object.keys(item.categoryBreakdown).map(function(cat){
return{category:cat,amount:item.categoryBreakdown[cat]};
});
return item;
});
deferred.resolve(trendData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getTransactionsByCategory:function(category,dateRange){
return TransactionService.getTransactionsByCategory(category,dateRange);
}
};
return service;
}]);
})();