(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['$scope','TransactionService','DataAggregationFactory','DashboardIntegrationService',function($scope,TransactionService,DataAggregationFactory,DashboardIntegrationService){
var vm=this;
vm.loading=true;
vm.error=null;
vm.categoryData=null;
vm.monthlyData=null;
vm.cardWiseData=null;
vm.init=function(){
var userId='user123';
TransactionService.fetchTransactions({userId:userId,page:1,pageSize:1000}).then(function(data){
var transactions=data.transactions||[];
vm.categoryData=DataAggregationFactory.aggregateByCategory(transactions);
vm.monthlyData=DataAggregationFactory.aggregateByMonth(transactions);
vm.cardWiseData=DataAggregationFactory.aggregateByCard(transactions);
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();