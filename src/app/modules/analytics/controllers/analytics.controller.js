(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','$filter','AnalyticsService',function($scope,filter,AnalyticsService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.filters={
startDate:null,
endDate:null,
categories:[]
};
vm.applyFilters=applyFilters;
function init(){
loadAnalytics();
}
function loadAnalytics(filters){
vm.loading=true;
vm.error=null;
AnalyticsService.getCategorySpend(filters).then(function(data){
vm.categoryData=data;
$scope.categoryData=data;
},function(error){
vm.error='Failed to load category data.';
console.error('Category load error:',error);
});
AnalyticsService.getMonthlyTrend(filters).then(function(data){
vm.trendData=data;
$scope.trendData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load trend data.';
vm.loading=false;
console.error('Trend load error:',error);
});
}
function applyFilters(){
loadAnalytics(vm.filters);
}
$scope.$watch('vm.filters',function(newVal,oldVal){
if(newVal!==oldVal){
var debounce;
clearTimeout(debounce);
debounce=setTimeout(function(){
applyFilters();
},300);
}
},true);
init();
}]);
})();