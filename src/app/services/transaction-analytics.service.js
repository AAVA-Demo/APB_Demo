(function(){
'use strict';
angular.module('creditCardApp').service('TransactionAnalyticsService',['$q','APIFactory',function($q,APIFactory){
const self=this;
self.getTransactionAnalytics=function(dateRange){
const params={start:dateRange.start,end:dateRange.end};
return APIFactory.get('/transactions/analytics',params).then(function(response){
const monthlyTrends=response.monthlyTrends||[];
const categoryBreakdown=response.categoryBreakdown||[];
const transactions=response.transactions||[];
const totalSpend=categoryBreakdown.reduce(function(sum,cat){return sum+cat.amount;},0);
const avgTransaction=transactions.length>0?totalSpend/transactions.length:0;
return{
monthlyTrends:monthlyTrends,
categoryBreakdown:categoryBreakdown,
transactions:transactions,
dateRange:dateRange,
totalSpend:totalSpend.toFixed(2),
averageTransaction:avgTransaction.toFixed(2)
};
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();