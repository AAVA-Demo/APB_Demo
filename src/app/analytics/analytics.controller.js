(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','TransactionDataService','CategorizationFactory','AnalyticsEngineFactory',function($scope,TransactionDataService,CategorizationFactory,AnalyticsEngineFactory){
var vm=this;
vm.loading=true;
vm.error=null;
vm.categorySpending=[];
vm.monthlyTrend=[];
vm.transactions=[];
vm.selectedCategory=null;
vm.filteredTransactions=[];
vm.filters={cardId:null,dateRange:null};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
TransactionDataService.fetchTransactions(vm.filters.cardId,vm.filters.dateRange).then(function(transactions){
var categorized=CategorizationFactory.categorize(transactions);
vm.transactions=categorized;
vm.categorySpending=AnalyticsEngineFactory.aggregateByCategory(categorized);
vm.monthlyTrend=AnalyticsEngineFactory.aggregateByMonth(categorized);
vm.loading=false;
},function(err){
vm.error='Unable to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
if(category){
vm.filteredTransactions=vm.transactions.filter(function(txn){
return txn.category===category;
});
}else{
vm.filteredTransactions=[];
}
};
vm.loadAnalytics();
}]);
})();