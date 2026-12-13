(function(){
'use strict';
angular.module('creditCardApp').controller('analyticsController',['analyticsService','transactionService','$scope','$filter',function(analyticsService,transactionService,$scope,$filter){
const vm=this;
vm.analyticsData={};
vm.loading=true;
vm.error=null;
vm.selectedDateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()};
vm.chartLabels=[];
vm.chartData=[];
vm.chartOptions={responsive:true,maintainAspectRatio:false};
vm.categoryChartLabels=[];
vm.categoryChartData=[];
function loadAnalytics(){
vm.loading=true;
transactionService.getTransactions(vm.selectedDateRange).then(function(transactions){
vm.analyticsData.categoryBreakdown=analyticsService.aggregateByCategory(transactions);
vm.analyticsData.monthlyTrends=analyticsService.calculateMonthlyTrends(transactions);
vm.chartLabels=vm.analyticsData.monthlyTrends.map(function(t){return t.month;});
vm.chartData=[vm.analyticsData.monthlyTrends.map(function(t){return t.totalSpend;})];
vm.categoryChartLabels=vm.analyticsData.categoryBreakdown.map(function(c){return c.category;});
vm.categoryChartData=[vm.analyticsData.categoryBreakdown.map(function(c){return c.amount;})];
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.updateFilter=function(){
loadAnalytics();
};
loadAnalytics();
}]);
})();