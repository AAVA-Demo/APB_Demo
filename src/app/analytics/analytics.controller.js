(function(){
'use strict';
angular.module('analytics.module').controller('AnalyticsDashboardController',['VisualizationService','DataAggregationService','TransactionDataFactory',function(VisualizationService,DataAggregationService,TransactionDataFactory){
const vm=this;
vm.chartConfig=null;
vm.aggregatedData=[];
vm.isLoading=true;
vm.errorMessage=null;
vm.filterByCategory=function(category){
vm.isLoading=true;
TransactionDataFactory.getTransactions().then(function(transactions){
const filtered=DataAggregationService.filterByCategory(transactions,category);
vm.aggregatedData=DataAggregationService.aggregateByCategory(filtered);
vm.chartConfig=VisualizationService.generateChartConfig(vm.aggregatedData);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to filter transactions';
vm.isLoading=false;
});
};
function init(){
vm.isLoading=true;
TransactionDataFactory.getTransactions().then(function(transactions){
vm.aggregatedData=DataAggregationService.aggregateByCategory(transactions);
vm.chartConfig=VisualizationService.generateChartConfig(vm.aggregatedData);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load transaction data';
vm.isLoading=false;
});
}
init();
}]);
})();