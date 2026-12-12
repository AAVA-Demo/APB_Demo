(function(){
'use strict';
angular.module('creditCard.trends').controller('TrendAnalyticsController',['$scope','TrendApiService','TransactionAggregationFactory',function($scope,TrendApiService,TransactionAggregationFactory){
var vm=this;
vm.trendData={};
vm.loading=true;
vm.error=null;
var userId='user123';
var defaultDateRange={start:new Date(new Date().setMonth(new Date().getMonth()-12)).toISOString().split('T')[0],end:new Date().toISOString().split('T')[0]};
vm.dateRange=defaultDateRange;
function loadTrends(){
vm.loading=true;
TrendApiService.getHistoricalTransactions(userId,vm.dateRange).then(function(transactions){
var monthlyData=TransactionAggregationFactory.aggregateByMonth(transactions);
vm.trendData={months:monthlyData.map(function(m){return m.month;}),spendValues:monthlyData.map(function(m){return m.totalSpend;})};
vm.loading=false;
},function(error){
vm.error='Failed to load trend data';
vm.loading=false;
});
}
loadTrends();
vm.updateDateRange=function(){
loadTrends();
};
}]);
})();