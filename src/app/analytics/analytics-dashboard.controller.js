(function(){
'use strict';
angular.module('analytics.insights',[]).controller('AnalyticsDashboardController',['TransactionDataService','DataAnalyticsEngineService','$scope','$filter',function(TransactionDataService,DataAnalyticsEngineService,$scope,$filter){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
function loadAnalytics(){
vm.loading=true;
DataAnalyticsEngineService.getAnalytics()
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
vm.applyFilter=function(category){
vm.selectedCategory=category;
renderCharts();
};
function renderCharts(){
var filteredData=vm.selectedCategory?vm.categoryData.filter(function(c){return c.category===vm.selectedCategory;}):vm.categoryData;
$scope.$broadcast('renderCharts',{categoryData:filteredData,trendData:vm.trendData});
}
loadAnalytics();
}]);
})();