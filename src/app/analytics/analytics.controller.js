(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['AnalyticsService','$scope',function(AnalyticsService,$scope){
const vm=this;
vm.categorySpend=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
const userId='user123';
const dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
const filtered=vm.categorySpend.filter(function(c){return c.category===category;});
vm.filteredCategorySpend=filtered;
};
vm.clearFilter=function(){
vm.selectedCategory=null;
vm.filteredCategorySpend=null;
};
const loadAnalytics=function(){
vm.loading=true;
AnalyticsService.fetchTransactionData(userId,dateRange).then(function(data){
vm.categorySpend=data.categorySpend;
vm.monthlyTrends=data.monthlyTrends;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load analytics';
vm.loading=false;
$scope.$apply();
});
};
loadAnalytics();
}]);
})();