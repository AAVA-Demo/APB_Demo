(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsService','TrendAnalysisFactory',function($scope,AnalyticsService,TrendAnalysisFactory){
var vm=this;
vm.transactions=[];
vm.categoryData=null;
vm.monthlyTrends=null;
vm.loading=true;
vm.error=null;
vm.selectedPeriod='current';
vm.init=function(){
AnalyticsService.getTransactions({from:new Date(2024,0,1),to:new Date()}).then(function(transactions){
vm.transactions=transactions;
vm.categoryData=TrendAnalysisFactory.aggregateByCategory(transactions);
vm.monthlyTrends=TrendAnalysisFactory.calculateMonthlyTrends(transactions);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error=error;
vm.loading=false;
$scope.$apply();
});
};
vm.refreshData=function(){
vm.loading=true;
vm.error=null;
vm.init();
};
vm.init();
}]);
})();