(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsEngineService','TransactionDataService',function($scope,AnalyticsEngineService,TransactionDataService){
var vm=this;
vm.analyticsData=null;
vm.isLoading=true;
vm.errorMessage='';
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)).toISOString().split('T')[0],endDate:new Date().toISOString().split('T')[0]};
vm.loadAnalytics=function(){
vm.isLoading=true;
TransactionDataService.getTransactions(vm.dateRange).then(function(transactions){
vm.analyticsData=AnalyticsEngineService.processTransactions(transactions);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load analytics data. Please try again.';
vm.isLoading=false;
});
};
vm.init=function(){
vm.loadAnalytics();
};
vm.init();
}]);
})();