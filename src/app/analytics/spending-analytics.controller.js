(function(){
'use strict';
angular.module('analytics.spending',[]).controller('SpendingAnalyticsController',['TransactionDataService','CategorizationService','AnalyticsBackendService','$scope','$filter',function(TransactionDataService,CategorizationService,AnalyticsBackendService,$scope,$filter){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
function loadAnalytics(){
vm.loading=true;
AnalyticsBackendService.getSpendingAnalytics()
.then(function(data){
vm.categoryData=data.categoryData;
vm.trendData=data.trendData;
vm.loading=false;
renderCharts();
},function(error){
vm.error='Failed to load analytics';
vm.loading=false;
});
}
vm.filterByCategory=function(category){
vm.selectedCategory=category;
renderCharts();
};
function renderCharts(){
var filteredCategory=vm.selectedCategory?vm.categoryData.filter(function(c){return c.category===vm.selectedCategory;}):vm.categoryData;
$scope.$broadcast('updateCharts',{categoryData:filteredCategory,trendData:vm.trendData});
}
loadAnalytics();
}]);
})();