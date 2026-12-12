(function(){
'use strict';
angular.module('creditCardApp')
.controller('AnalyticsController',['$scope','TransactionDataService','AnalyticsService',function($scope,TransactionDataService,AnalyticsService){
const vm=this;
vm.transactions=[];
vm.categoryData=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.startDate=null;
vm.endDate=null;
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
let promise;
if(vm.startDate&&vm.endDate){
promise=TransactionDataService.getTransactionsByDateRange(vm.startDate,vm.endDate);
}else{
promise=TransactionDataService.getTransactions(12);
}
promise.then(function(transactions){
vm.transactions=transactions;
vm.categoryData=AnalyticsService.aggregateByCategory(transactions);
vm.monthlyTrends=AnalyticsService.calculateMonthlyTrends(transactions);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.applyDateFilter=function(){
vm.loadAnalytics();
};
vm.loadAnalytics();
}]);
})();