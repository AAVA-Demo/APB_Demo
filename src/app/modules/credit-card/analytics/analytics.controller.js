(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','TransactionCategorizationService','TrendAnalysisService',function($scope,TransactionCategorizationService,TrendAnalysisService){
var vm=this;
vm.categorySpending=[];
vm.monthlyTrends=[];
vm.isLoading=true;
vm.selectedCategory=null;
function init(){
TransactionCategorizationService.getCategorizedTransactions().then(function(categoryData){
vm.categorySpending=categoryData;
return TrendAnalysisService.getMonthlyTrends();
}).then(function(trendData){
vm.monthlyTrends=trendData;
vm.isLoading=false;
}).catch(function(error){
console.error('Failed to load analytics data',error);
vm.isLoading=false;
});}
init();
}]);
})();