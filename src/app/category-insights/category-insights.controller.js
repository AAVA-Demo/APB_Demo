(function(){
'use strict';
angular.module('creditCardApp').controller('CategoryInsightsController',['$scope','$filter','TransactionDataService','CategoryService','AnalyticsEngine',function($scope,$filter,TransactionDataService,CategoryService,AnalyticsEngine){
var vm=this;
vm.categoryInsights=[];
vm.selectedCategoryDetails=null;
vm.loading=true;
vm.error=null;
vm.filter={dateFrom:new Date(new Date().getFullYear(),0,1),dateTo:new Date(),cardId:null};
function init(){
loadCategoryInsights();
}
function loadCategoryInsights(){
var dateRange={from:$filter('date')(vm.filter.dateFrom,'yyyy-MM-dd'),to:$filter('date')(vm.filter.dateTo,'yyyy-MM-dd')};
TransactionDataService.getTransactions(dateRange).then(function(transactions){
var insights=AnalyticsEngine.aggregateByCategory(transactions);
vm.categoryInsights=CategoryService.enrichWithMetadata(insights);
vm.loading=false;
},function(error){
vm.error='Failed to load category insights';
vm.loading=false;
});
}
vm.onCategoryDrillDown=function(category){
var dateRange={from:$filter('date')(vm.filter.dateFrom,'yyyy-MM-dd'),to:$filter('date')(vm.filter.dateTo,'yyyy-MM-dd')};
TransactionDataService.getTransactions(dateRange).then(function(transactions){
var filtered=AnalyticsEngine.filterByCategory(category,transactions);
vm.selectedCategoryDetails={category:category,transactions:filtered,totalSpend:filtered.reduce(function(sum,t){return sum+t.amount;},0)};
});
};
$scope.$watch('vm.filter',function(newVal,oldVal){
if(newVal!==oldVal){
loadCategoryInsights();
}
},true);
init();
}]);
})();