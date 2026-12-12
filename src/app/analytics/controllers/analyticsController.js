(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','$filter','AnalyticsService','TrendAnalysisService','AuthService',function($scope,$filter,AnalyticsService,TrendAnalysisService,AuthService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.userId=AuthService.getUserId();
vm.dateRange={from:new Date(new Date().setMonth(new Date().getMonth()-12)),to:new Date()};
vm.chartLabels=[];
vm.chartData=[];
vm.trendLabels=[];
vm.trendChartData=[];
function loadAnalytics(){
vm.loading=true;
AnalyticsService.getCategorySpending(vm.userId,vm.dateRange).then(function(categoryData){
vm.categoryData=categoryData;
vm.chartLabels=categoryData.map(function(c){return c.category;});
vm.chartData=[categoryData.map(function(c){return c.totalAmount;})];
return AnalyticsService.getTransactions(vm.userId,vm.dateRange);
}).then(function(transactions){
vm.trendData=TrendAnalysisService.calculateMonthlyTrends(transactions);
vm.trendLabels=vm.trendData.map(function(t){return t.month;});
vm.trendChartData=[vm.trendData.map(function(t){return t.totalSpend;})];
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
AuthService.validateSession().then(function(){
loadAnalytics();
});
vm.refreshData=function(){
loadAnalytics();
};
}]);
})();