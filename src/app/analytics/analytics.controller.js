(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['SpendingAnalyticsService','$scope','$filter',function(SpendingAnalyticsService,$scope,$filter){
var vm=this;
vm.categoryData=[];
vm.monthlyData=[];
vm.cardWiseData=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.dateRange=null;
vm.predefinedCategories=SpendingAnalyticsService.getPredefinedCategories();
function loadAnalytics(){
vm.loading=true;
vm.error=null;
SpendingAnalyticsService.getCategorySpending(vm.selectedCategory,vm.dateRange).then(function(data){
vm.categoryData=data;
return SpendingAnalyticsService.getMonthlyTrends(vm.dateRange);
}).then(function(data){
vm.monthlyData=data;
return SpendingAnalyticsService.getCardWiseSpending(vm.dateRange);
}).then(function(data){
vm.cardWiseData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
loadAnalytics();
vm.triggerFilter=function(category){
vm.selectedCategory=category;
loadAnalytics();
};
vm.applyDateRange=function(start,end){
vm.dateRange={start:start,end:end};
loadAnalytics();
};
vm.clearFilters=function(){
vm.selectedCategory=null;
vm.dateRange=null;
loadAnalytics();
};
}]);
})();