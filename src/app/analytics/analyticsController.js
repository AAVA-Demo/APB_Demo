(function(){
'use strict';
angular.module('creditCardApp')
.controller('AnalyticsController',['$scope','analyticsService','$filter',function($scope,analyticsService,$filter){
var vm=this;
$scope.analyticsData={};
$scope.loading=true;
$scope.chartData={};
function loadAnalytics(){
analyticsService.getSpendingAnalytics().then(function(data){
$scope.analyticsData=data;
$scope.loading=false;
prepareChartData(data);
},function(error){
$scope.error='Failed to load analytics';
$scope.loading=false;
});
}
function prepareChartData(data){
var categories=Object.keys(data.categorySpending);
var amounts=categories.map(function(cat){
return data.categorySpending[cat];
});
$scope.chartData.category={
labels:categories,
data:amounts,
type:'pie'
};
var months=data.monthlyTrends.map(function(t){return t.month;});
var monthAmounts=data.monthlyTrends.map(function(t){return t.amount;});
$scope.chartData.trend={
labels:months,
data:monthAmounts,
type:'line'
};
}
loadAnalytics();
$scope.filterByCategory=function(category){
if(category){
var filtered=$scope.analyticsData.categorySpending[category];
alert('Spending in '+category+': $'+filtered.toFixed(2));
}
};
}]);
})();