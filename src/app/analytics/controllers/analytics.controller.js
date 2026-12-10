(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','$filter','AnalyticsService',function($scope,$filter,AnalyticsService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-1)),endDate:new Date()};
function init(){
vm.loading=true;
var categoryPromise=AnalyticsService.getCategorySpending($filter('date')(vm.dateRange.startDate,'yyyy-MM-dd'),$filter('date')(vm.dateRange.endDate,'yyyy-MM-dd'));
var trendPromise=AnalyticsService.getMonthlyTrends(12);
$q.all([categoryPromise,trendPromise]).then(function(responses){
var categoryResponse=responses[0];
var trendResponse=responses[1];
var totalSpend=categoryResponse.reduce(function(sum,cat){return sum+cat.totalAmount;},0);
vm.categoryData=categoryResponse.map(function(cat){
return{categoryName:cat.categoryName,totalAmount:cat.totalAmount,transactionCount:cat.transactionCount,percentage:totalSpend>0?((cat.totalAmount/totalSpend)*100).toFixed(2):0};
});
vm.trendData=trendResponse;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics data.';
vm.loading=false;
});
}
init();
vm.refreshData=function(){
init();
};
}]);
})();