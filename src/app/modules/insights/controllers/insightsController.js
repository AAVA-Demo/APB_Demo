(function(){
'use strict';
angular.module('spendingInsightsModule').controller('InsightsController',['insightsAnalyticsService','$scope',function(insightsAnalyticsService,$scope){
var vm=this;
vm.insights=null;
vm.loading=true;
vm.error=null;
function loadInsights(){
vm.loading=true;
insightsAnalyticsService.generateInsights().then(function(insights){
vm.insights=insights;
$scope.insights=insights;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load insights';
vm.loading=false;});}
loadInsights();
}]);
})();