(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['AnalyticsApiFactory','$q',function(AnalyticsApiFactory,$q){
var self=this;
self.loadAnalyticsData=function(userId,dateRange){
var categoryPromise=AnalyticsApiFactory.fetchCategorySpending(userId);
var trendsPromise=AnalyticsApiFactory.fetchMonthlyTrends(userId,12);
return $q.all([categoryPromise,trendsPromise]).then(function(results){
var categoryData=results[0];
var trendsData=results[1];
var totalSpend=categoryData.reduce(function(sum,cat){return sum+cat.totalAmount;},0);
categoryData.forEach(function(cat){
cat.percentage=(cat.totalAmount/totalSpend*100).toFixed(1);
});
return{currentMonthSpend:totalSpend,categorySpending:categoryData,monthlyTrends:trendsData,topMerchants:[]};
});
};
self.fetchCategoryTransactions=function(userId,category){
return AnalyticsApiFactory.fetchTransactionsByCategory(userId,category);
};
}]);
})();