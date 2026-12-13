(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsUIController',['TransactionDataService','CategoryClassificationService','DashboardService','$scope','$filter',function(TransactionDataService,CategoryClassificationService,DashboardService,$scope,$filter){
var vm=this;
vm.categoryInsights=[];
vm.monthlyTrends=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
function loadInsights(){
vm.loading=true;
DashboardService.getSpendingInsights()
.then(function(data){
vm.categoryInsights=data.categoryInsights;
vm.monthlyTrends=data.monthlyTrends;
vm.loading=false;
renderCharts();
},function(error){
vm.error='Failed to load insights';
vm.loading=false;
});
}
vm.filterCategory=function(category){
vm.selectedCategory=category;
renderCharts();
};
function renderCharts(){
var filteredInsights=vm.selectedCategory?vm.categoryInsights.filter(function(c){return c.category===vm.selectedCategory;}):vm.categoryInsights;
$scope.$broadcast('updateInsights',{categoryInsights:filteredInsights,monthlyTrends:vm.monthlyTrends});
}
loadInsights();
}]);
})();