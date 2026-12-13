(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
const vm=this;
vm.analyticsData={categorySpending:[],monthlyTrends:[],totalSpend:0};
vm.loading=true;
vm.error=null;
vm.categoryChartLabels=[];
vm.categoryChartData=[];
vm.monthlyChartLabels=[];
vm.monthlyChartData=[];
vm.chartOptions={responsive:true,maintainAspectRatio:true};
const endDate=new Date();
const startDate=new Date();
startDate.setMonth(startDate.getMonth()-6);
const dateRange={startDate:startDate,endDate:endDate};
function loadAnalytics(){
vm.loading=true;
AnalyticsService.getSpendingAnalytics(dateRange).then(function(data){
vm.analyticsData=data;
vm.categoryChartLabels=data.categorySpending.map(function(c){return c.category;});
vm.categoryChartData=data.categorySpending.map(function(c){return c.totalAmount;});
vm.monthlyChartLabels=data.monthlyTrends.map(function(m){return m.month+' '+m.year;});
vm.monthlyChartData=data.monthlyTrends.map(function(m){return m.totalSpend;});
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
loadAnalytics();
$scope.analyticsData=vm.analyticsData;
$scope.loading=vm.loading;
$scope.error=vm.error;
$scope.categoryChartLabels=vm.categoryChartLabels;
$scope.categoryChartData=[vm.categoryChartData];
$scope.monthlyChartLabels=vm.monthlyChartLabels;
$scope.monthlyChartData=[vm.monthlyChartData];
$scope.chartOptions=vm.chartOptions;
}]);
})();