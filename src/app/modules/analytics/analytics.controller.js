(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['$scope','AnalyticsEngineService','VisualizationService'];
function AnalyticsController($scope,AnalyticsEngineService,VisualizationService){
var vm=this;
vm.analyticsSummary={};
vm.chartConfig={};
vm.loading=true;
vm.error=null;
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-6)),endDate:new Date()};
vm.selectedCategory=null;
vm.loadAnalytics=loadAnalytics;
vm.selectCategory=selectCategory;
activate();
function activate(){
loadAnalytics();}
function loadAnalytics(){
vm.loading=true;
vm.error=null;
AnalyticsEngineService.generateAnalytics(vm.dateRange).then(function(summary){
vm.analyticsSummary=summary;
vm.chartConfig=VisualizationService.generateChartConfig(summary);
vm.loading=false;},function(error){
vm.error='Failed to load analytics. Please try again.';
vm.loading=false;});}
function selectCategory(category){
vm.selectedCategory=category;
var categoryData=vm.analyticsSummary.categoryBreakdown.find(function(c){return c.category===category;});
if(categoryData){
vm.categoryDetails=categoryData;}}
}
})();