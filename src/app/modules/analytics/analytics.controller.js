(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','TransactionDataService','AnalyticsService',function($scope,TransactionDataService,AnalyticsService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.categoryLabels=[];
vm.categoryValues=[];
vm.trendLabels=[];
vm.trendValues=[];
init();
function init(){
loadAnalytics();
}
function loadAnalytics(){
vm.loading=true;
vm.error=null;
TransactionDataService.getTransactions(12).then(function(transactions){
vm.categoryData=AnalyticsService.aggregateByCategory(transactions);
vm.trendData=AnalyticsService.aggregateByMonth(transactions);
vm.categoryLabels=vm.categoryData.map(function(d){return d.category;});
vm.categoryValues=vm.categoryData.map(function(d){return d.totalAmount;});
vm.trendLabels=vm.trendData.map(function(d){return d.month;});
vm.trendValues=vm.trendData.map(function(d){return d.totalSpend;});
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
}]);
})();