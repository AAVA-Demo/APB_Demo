(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','$filter','AnalyticsService',function($scope,$filter,AnalyticsService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.selectedCategories=[];
vm.dateRange={start:'2023-01-01',end:'2023-12-31'};
vm.chartType='category';
function loadAnalytics(){
vm.loading=true;
AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(data){
vm.analyticsData=data;
$scope.analyticsData=data;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;});
}
loadAnalytics();
vm.applyFilter=function(){
loadAnalytics();
};
vm.toggleCategory=function(category){
var idx=vm.selectedCategories.indexOf(category);
if(idx>-1){
vm.selectedCategories.splice(idx,1);
}else{
vm.selectedCategories.push(category);
}
};
vm.isCategorySelected=function(category){
return vm.selectedCategories.length===0||vm.selectedCategories.indexOf(category)>-1;
};
}]);
})();