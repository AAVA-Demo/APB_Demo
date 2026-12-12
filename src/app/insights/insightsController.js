(function(){
'use strict';
angular.module('creditCardApp')
.controller('InsightsController',['$scope','InsightsService',function($scope,InsightsService){
var vm=this;
$scope.insights={};
$scope.loading=true;
$scope.error=null;
$scope.chartData={};
function loadInsights(){
$scope.loading=true;
InsightsService.generateInsights().then(function(data){
$scope.insights=data;
prepareCharts(data);
$scope.loading=false;
},function(error){
$scope.error='Failed to load insights';
$scope.loading=false;
});
}
function prepareCharts(data){
$scope.chartData.categoryBreakdown={
labels:Object.keys(data.categoryBreakdown),
data:Object.values(data.categoryBreakdown),
type:'pie'
};
$scope.chartData.monthlyTrends={
labels:data.monthlyTrends.map(function(t){return t.month;}),
data:data.monthlyTrends.map(function(t){return t.spend;}),
type:'line'
};
}
loadInsights();
$scope.$watch('filters',function(newVal,oldVal){
if(newVal!==oldVal){loadInsights();}
},true);
}]);
})();