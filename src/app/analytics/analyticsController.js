(function(){
'use strict';
angular.module('creditCardApp')
.controller('AnalyticsController',['$scope','AnalyticsService','$filter',function($scope,AnalyticsService,$filter){
var vm=this;
$scope.analyticsData={};
$scope.loading=true;
$scope.error=null;
$scope.chartData={};
function loadAnalytics(){
$scope.loading=true;
AnalyticsService.getSpendingAnalytics().then(function(data){
$scope.analyticsData=data;
prepareCharts(data);
$scope.loading=false;
},function(error){
$scope.error='Failed to load analytics';
$scope.loading=false;
});
}
function prepareCharts(data){
$scope.chartData.categoryChart={
labels:Object.keys(data.categorySpending),
data:Object.values(data.categorySpending),
type:'pie'
};
$scope.chartData.trendChart={
labels:data.monthlyTrends.map(function(t){return t.month;}),
data:data.monthlyTrends.map(function(t){return t.amount;}),
type:'line'
};
}
loadAnalytics();
$scope.filterByDateRange=function(start,end){
loadAnalytics();
};
}]);
})();