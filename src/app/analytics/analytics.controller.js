(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
var vm=this;
vm.trendData=[];
vm.categoryData=[];
vm.isLoading=true;
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()};
AnalyticsService.getAnalytics().then(function(data){
vm.trendData=data.trendData;
vm.categoryData=data.categoryData;
vm.isLoading=false;
});
vm.filterByDateRange=function(){
vm.isLoading=true;
AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(data){
vm.trendData=data.monthlyTrends.map(function(t){return{month:t.month,totalAmount:t.totalAmount,transactionCount:0};});
vm.categoryData=data.categoryBreakdown.map(function(c){return{categoryName:c.categoryName,totalAmount:c.totalAmount,transactionCount:0,percentage:c.percentage};});
vm.isLoading=false;
});
};
}]);
})();