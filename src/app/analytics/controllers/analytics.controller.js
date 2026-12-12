(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','$filter','TransactionDataService','AnalyticsFactory',function($scope,$filter,TransactionDataService,AnalyticsFactory){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
TransactionDataService.getTransactions(startDate,endDate).then(function(transactions){
var processed=AnalyticsFactory.processTransactions(transactions);
vm.categoryData=processed.categorySpending;
vm.trendData=processed.monthlyTrends;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading analytics:',error);
vm.loading=false;
});
}]);
})();