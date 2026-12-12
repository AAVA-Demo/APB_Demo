(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsDashboardController',AnalyticsDashboardController);
AnalyticsDashboardController.$inject=['TransactionService','AnalyticsService','AuthService','$scope'];
function AnalyticsDashboardController(TransactionService,AnalyticsService,AuthService,$scope){
var vm=this;
vm.loading=true;
vm.error=null;
vm.analyticsData=null;
vm.monthlyTrends=null;
vm.selectedChartType='bar';
vm.init=function(){
var userId=AuthService.getUserId();
vm.loadAnalytics(userId);
};
vm.loadAnalytics=function(userId){
vm.loading=true;
vm.error=null;
TransactionService.getTransactions(userId,null).then(function(transactions){
vm.analyticsData=AnalyticsService.aggregateByCategory(transactions);
vm.monthlyTrends=AnalyticsService.aggregateByMonth(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.changeChartType=function(type){
vm.selectedChartType=type;
};
vm.init();
}
})();