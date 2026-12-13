(function(){
'use strict';
angular.module('trendsModule').controller('TrendsController',['$scope','TrendAnalysisService','TransactionDataService',function($scope,TrendAnalysisService,TransactionDataService){
var vm=this;
vm.trendData=null;
vm.isLoading=true;
vm.errorMessage='';
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)).toISOString().split('T')[0],endDate:new Date().toISOString().split('T')[0]};
vm.loadTrends=function(){
vm.isLoading=true;
TransactionDataService.getHistoricalTransactions(vm.dateRange).then(function(transactions){
vm.trendData=TrendAnalysisService.analyzeTrends(transactions);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load trend data. Please try again.';
vm.isLoading=false;
});
};
vm.init=function(){
vm.loadTrends();
};
vm.init();
}]);
})();