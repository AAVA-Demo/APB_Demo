(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','TransactionService','AnalyticsService',function($scope,TransactionService,AnalyticsService){
var vm=this;
vm.loading=true;
vm.error=null;
vm.categoryData=[];
vm.monthlyData=[];
vm.cardData=[];
vm.init=function(){
TransactionService.getAllTransactions().then(function(transactions){
vm.categoryData=AnalyticsService.aggregateByCategory(transactions);
vm.monthlyData=AnalyticsService.aggregateByMonth(transactions);
vm.cardData=AnalyticsService.aggregateByCard(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
console.error('Analytics error:',error);
});
};
vm.init();
}]);
})();