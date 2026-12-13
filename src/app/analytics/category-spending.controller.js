(function(){
'use strict';
angular.module('creditCardApp').controller('CategorySpendingController',['TransactionDataService','AnalyticsProcessingService','$scope','$filter',function(TransactionDataService,AnalyticsProcessingService,$scope,$filter){
var vm=this;
vm.categorySpending=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.filters={dateRange:null};
var userId='user123';
function loadAnalytics(){
vm.loading=true;
vm.error=null;
TransactionDataService.getTransactions(userId,vm.filters.dateRange).then(function(transactions){
var analytics=AnalyticsProcessingService.processSpendingData(transactions);
vm.categorySpending=analytics.categorySpending;
vm.monthlyTrends=analytics.monthlyTrends;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.applyFilter=function(){
loadAnalytics();
};
vm.drillDown=function(category){
vm.selectedCategory=category;
};
loadAnalytics();
}]);
})();