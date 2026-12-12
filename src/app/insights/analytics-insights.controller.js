(function(){
'use strict';
angular.module('creditCard.insights').controller('AnalyticsInsightsController',AnalyticsInsightsController);
AnalyticsInsightsController.$inject=['AnalyticsService','DataAggregationService','AuthService','$scope'];
function AnalyticsInsightsController(AnalyticsService,DataAggregationService,AuthService,$scope){
const vm=this;
vm.insights={};
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.filterByCategory=filterByCategory;
activate();
function activate(){
const userId=AuthService.getUserId();
loadInsights(userId);
}
function loadInsights(userId){
vm.loading=true;
AnalyticsService.getInsights(userId).then(insights=>{
vm.insights=insights;
vm.loading=false;
}).catch(err=>{vm.error='Failed to load analytics';vm.loading=false;});
}
function filterByCategory(category){
vm.selectedCategory=category;
}
}
})();