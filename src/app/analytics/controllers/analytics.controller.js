(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['TransactionDataService','DataAggregationService','CategoryService','$scope','$filter',function(TransactionDataService,DataAggregationService,CategoryService,$scope,$filter){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.startDate=null;
vm.endDate=null;
function loadAnalytics(){
vm.loading=true;
vm.error=null;
var userId='user123';
var end=new Date();
var start=new Date();
start.setMonth(start.getMonth()-12);
vm.startDate=start.toISOString().substring(0,10);
vm.endDate=end.toISOString().substring(0,10);
TransactionDataService.getTransactions(userId,vm.startDate,vm.endDate).then(function(transactions){
vm.categoryData=DataAggregationService.aggregateByCategory(transactions);
vm.trendData=DataAggregationService.aggregateByMonth(transactions);
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
vm.filterByDateRange=function(newStartDate,newEndDate){
vm.startDate=newStartDate;
vm.endDate=newEndDate;
loadAnalytics();
};
vm.getCategories=function(){
return CategoryService.getCategories();
};
vm.getCategoryColor=function(category){
return CategoryService.getCategoryColor(category);
};
loadAnalytics();
}]);
})();