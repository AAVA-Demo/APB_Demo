(function(){
'use strict';
angular.module('creditCardApp')
.controller('InsightsController',['$scope','insightsService',function($scope,insightsService){
var vm=this;
$scope.insights={};
$scope.loading=true;
$scope.chartData={};
function loadInsights(){
insightsService.generateInsights().then(function(data){
$scope.insights=data;
$scope.loading=false;
prepareCharts(data);
},function(error){
$scope.error='Failed to load insights';
$scope.loading=false;
});
}
function prepareCharts(data){
var categories=Object.keys(data.categoryBreakdown);
var amounts=categories.map(function(cat){
return data.categoryBreakdown[cat];
});
$scope.chartData.categoryChart={
labels:categories,
data:amounts,
type:'pie'
};
var months=data.monthlyTrends.map(function(t){return t.month;});
var spends=data.monthlyTrends.map(function(t){return t.spend;});
$scope.chartData.trendChart={
labels:months,
data:spends,
type:'line'
};
}
loadInsights();
}]);
})();