(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['analyticsEngineService','drillDownService','$scope',function(analyticsEngineService,drillDownService,$scope){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.drillDownData=null;
vm.selectedCategory=null;
function loadAnalytics(){
vm.loading=true;
analyticsEngineService.getAnalyticsData(12).then(function(data){
vm.analyticsData=data;
$scope.analyticsData=data;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load analytics';
vm.loading=false;});}
vm.drillDown=function(category){
vm.selectedCategory=category;
drillDownService.drillDown(category).then(function(transactions){
vm.drillDownData=transactions;}).catch(function(error){
vm.drillDownData=null;});};
loadAnalytics();
}]);
})();