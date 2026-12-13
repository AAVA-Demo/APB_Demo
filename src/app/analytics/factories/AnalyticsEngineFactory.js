(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsEngineFactory',['TransactionService','$q','$filter',function(TransactionService,$q,$filter){
return{
getAnalyticsData:function(){
var deferred=$q.defer();
$q.all({
category:TransactionService.getCategorySpending(),
monthly:TransactionService.getMonthlyTrends()
}).then(function(results){
var categoryData=results.category.map(function(item){
return{
category:item.category,
totalAmount:parseFloat(item.totalAmount.toFixed(2)),
percentage:parseFloat(item.percentage.toFixed(2)),
transactionCount:item.transactionCount
};
});
var monthlyData=results.monthly.map(function(item){
return{
month:item.month,
totalAmount:parseFloat(item.totalAmount.toFixed(2)),
categoryBreakdown:item.categoryBreakdown||[]
};
});
deferred.resolve({categoryData:categoryData,monthlyData:monthlyData});
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCategoryDetails:function(category){
return TransactionService.getTransactionsByCategory(category).then(function(transactions){
var total=transactions.reduce(function(sum,t){return sum+t.amount;},0);
return{
category:category,
transactions:transactions,
total:parseFloat(total.toFixed(2))
};
});
}
};
}]);
})();