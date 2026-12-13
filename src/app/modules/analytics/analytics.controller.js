(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsService','$filter',function($scope,AnalyticsService,$filter){
const vm=this;
vm.categoryChart=null;
vm.trendChart=null;
vm.loading=true;
vm.error=null;
vm.selectedMonths=12;
vm.init=function(){
const endDate=$filter('date')(new Date(),'yyyy-MM');
const startDate=new Date();
startDate.setMonth(startDate.getMonth()-vm.selectedMonths);
const startDateStr=$filter('date')(startDate,'yyyy-MM');
AnalyticsService.getSpendingAnalytics(startDateStr,endDate).then(function(data){
vm.categoryChart=data.categoryChart;
vm.trendChart=data.trendChart;
$scope.categoryChart=data.categoryChart;
$scope.trendChart=data.trendChart;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.filterByCategory=function(category){
vm.loading=true;
AnalyticsService.getFilteredData(category).then(function(data){
vm.trendChart=data;
$scope.trendChart=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to filter data';
vm.loading=false;
});
};
vm.changeTimeRange=function(months){
vm.selectedMonths=months;
vm.loading=true;
vm.init();
};
vm.init();
}]);
})();