(function(){
'use strict';
angular.module('transactionAnalytics.module').controller('TransactionAnalyticsController',['AnalyticsService','AggregationService','TransactionFactory','CategoryService',function(AnalyticsService,AggregationService,TransactionFactory,CategoryService){
const vm=this;
vm.analyticsData=null;
vm.isLoading=true;
vm.errorMessage=null;
vm.selectedCategory=null;
vm.drillDown=function(category){
vm.selectedCategory=category;
vm.isLoading=true;
TransactionFactory.getTransactions(100000).then(function(transactions){
const validated=CategoryService.validateCategories(transactions);
const filtered=AggregationService.filterByCategory(validated,category);
const aggregated=AggregationService.aggregateByCategory(filtered);
vm.analyticsData=AnalyticsService.generateAnalytics(aggregated);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to drill down';
vm.isLoading=false;
});
};
function init(){
vm.isLoading=true;
TransactionFactory.getTransactions(100000).then(function(transactions){
const validated=CategoryService.validateCategories(transactions);
const aggregated=AggregationService.aggregateByCategory(validated);
vm.analyticsData=AnalyticsService.generateAnalytics(aggregated);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load analytics data';
vm.isLoading=false;
});
}
init();
}]);
})();