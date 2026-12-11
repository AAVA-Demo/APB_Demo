(function(){
'use strict';
angular.module('creditCardApp').service('SpendingAnalyticsService',['$http','$q','TransactionService',function($http,$q,TransactionService){
this.getCategorySpending=function(dateRange){
return TransactionService.getTransactions(dateRange).then(function(transactions){
var categoryMap={};
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,amount:0,transactionCount:0};
}
categoryMap[cat].amount+=txn.amount;
categoryMap[cat].transactionCount++;
});
var total=Object.values(categoryMap).reduce(function(sum,cat){return sum+cat.amount;},0);
var result=Object.values(categoryMap).map(function(cat){
return{
category:cat.category,
amount:cat.amount,
percentage:total>0?(cat.amount/total*100).toFixed(2):0,
transactionCount:cat.transactionCount
};
});
return result;
},function(error){
return $q.reject(error);
});
};
this.getMonthlyTrends=function(months){
var promises=months.map(function(month){
var dateRange={from:month.start,to:month.end};
return TransactionService.getTransactions(dateRange).then(function(transactions){
var totalSpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
return{
month:month.label,
year:month.year,
totalSpend:totalSpend
};
});
});
return $q.all(promises);
};
}]);
})();