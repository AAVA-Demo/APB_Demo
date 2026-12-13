(function(){
'use strict';
angular.module('spendingAnalyticsModule').controller('AnalyticsDashboardController',['TransactionDataService','AnalyticsEngine','$scope',function(TransactionDataService,AnalyticsEngine,$scope){
const vm=this;
vm.analyticsSummary=null;
vm.loading=true;
vm.error=null;
vm.dateRange={from:null,to:null};
const now=new Date();
const oneYearAgo=new Date();
oneYearAgo.setFullYear(now.getFullYear()-1);
vm.dateRange.from=oneYearAgo.toISOString().split('T')[0];
vm.dateRange.to=now.toISOString().split('T')[0];
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
TransactionDataService.getTransactions(vm.dateRange).then(function(transactions){
vm.analyticsSummary=AnalyticsEngine.aggregate(transactions);
vm.loading=false;
},function(err){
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