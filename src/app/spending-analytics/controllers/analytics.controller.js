(function(){
'use strict';
angular.module('spendingAnalytics')
.controller('AnalyticsController',['$scope','AnalyticsService','FilterService','NotificationService',function($scope,AnalyticsService,FilterService,NotificationService){
var vm=this;
vm.trends=[];
vm.categoryData=[];
vm.filters=FilterService.getFilters();
vm.loading=true;
vm.error=null;
vm.applyFilters=function(){
FilterService.setFilters(vm.filters);
loadAnalytics();
};
vm.resetFilters=function(){
FilterService.resetFilters();
vm.filters=FilterService.getFilters();
loadAnalytics();
};
function loadAnalytics(){
vm.loading=true;
vm.error=null;
var dateRange=vm.filters.dateRange;
var category=vm.filters.category;
AnalyticsService.getSpendingTrends(dateRange,category).then(function(trends){
vm.trends=trends;
return AnalyticsService.getCategorySpend(dateRange);
}).then(function(categoryData){
vm.categoryData=categoryData;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics';
vm.loading=false;
NotificationService.showError(vm.error);
});
}
loadAnalytics();
}]);
})();