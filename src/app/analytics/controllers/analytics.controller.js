(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['AnalyticsService','$scope',function(AnalyticsService,$scope){
var vm=this;
vm.monthlyTrends=[];
vm.categoryData=[];
vm.isLoading=false;
vm.error=null;
vm.selectedCategory=null;
vm.filterByCategory=filterByCategory;
function init(){
loadAnalytics();
}
function loadAnalytics(){
vm.isLoading=true;
vm.error=null;
var dateRange={from:'2024-01',to:'2024-12'};
AnalyticsService.getMonthlyTrends(dateRange).then(function(trends){
vm.monthlyTrends=trends;
return AnalyticsService.getCategoryBreakdown(dateRange);
}).then(function(breakdown){
vm.categoryData=breakdown;
vm.isLoading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.isLoading=false;
});
}
function filterByCategory(categoryName){
vm.selectedCategory=categoryName;
AnalyticsService.getTransactionsByCategory(categoryName).then(function(filtered){
vm.filteredData=filtered;
});
}
init();
}]);
})();