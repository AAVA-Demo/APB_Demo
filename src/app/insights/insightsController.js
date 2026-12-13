(function(){
'use strict';
angular.module('creditCardApp').controller('InsightsController',['insightsAnalyticsService','$scope',function(insightsAnalyticsService,$scope){
var vm=this;
vm.insights=null;
vm.isLoading=true;
function init(){
vm.isLoading=true;
insightsAnalyticsService.generateInsights().then(function(data){
vm.insights=data;
vm.isLoading=false;
renderCharts();
}).catch(function(error){
vm.isLoading=false;
console.error('Error loading insights:',error);
});
}
function renderCharts(){
if(vm.insights){
$scope.$broadcast('renderInsightsCategoryChart',vm.insights.categoryInsights);
$scope.$broadcast('renderInsightsTrendChart',vm.insights.monthlyTrends);
}
}
init();
}]);
})();