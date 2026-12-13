(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionInsightsController',['TransactionDataService','AnalyticsService','$scope','$filter',function(TransactionDataService,AnalyticsService,$scope,$filter){
var vm=this;
vm.categoryInsights=[];
vm.monthlyTrends=[];
vm.transactions=[];
vm.loading=true;
vm.error=null;
vm.filters={dateRange:null,category:null};
var userId='user123';
function loadInsights(){
vm.loading=true;
vm.error=null;
TransactionDataService.getTransactions(userId,vm.filters.dateRange).then(function(transactions){
vm.transactions=transactions;
var insights=AnalyticsService.aggregateInsights(transactions);
vm.categoryInsights=insights.categoryInsights;
vm.monthlyTrends=insights.monthlyTrends;
if(vm.categoryInsights.length>0){
vm.highestCategory=vm.categoryInsights.reduce(function(max,cat){return cat.totalSpend>max.totalSpend?cat:max;});
}
vm.loading=false;
},function(error){
vm.error='Failed to load insights';
vm.loading=false;
});
}
vm.applyFilter=function(){
loadInsights();
};
vm.drillDown=function(category){
vm.selectedCategory=category;
vm.filteredTransactions=vm.transactions.filter(function(t){return t.category===category;});
};
loadInsights();
}]);
})();