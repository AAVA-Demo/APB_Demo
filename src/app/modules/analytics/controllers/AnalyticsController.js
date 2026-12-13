(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsService','TransactionDataService','$filter',function($scope,AnalyticsService,TransactionDataService,$filter){
var vm=this;
vm.categoryData=null;
vm.loading=true;
vm.error=null;
vm.selectedPeriod='monthly';
vm.filters={startDate:null,endDate:null,category:null};
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function loadCategorySpending(){
vm.loading=true;
AnalyticsService.getCategorySpending(vm.selectedPeriod).then(function(data){
vm.categoryData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.changePeriod=function(period){
vm.selectedPeriod=period;
loadCategorySpending();
};
vm.applyFilters=function(){
if(vm.filters.startDate||vm.filters.endDate||vm.filters.category){
TransactionDataService.filterTransactions(vm.filters).then(function(transactions){
var aggregated=aggregateByCategory(transactions);
vm.categoryData.categories=aggregated;
});
}else{
loadCategorySpending();
}
};
function aggregateByCategory(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={categoryName:txn.category,amount:0,transactionCount:0};
}
categoryMap[txn.category].amount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
return Object.keys(categoryMap).map(function(key){
return categoryMap[key];
});
}
vm.formatCurrency=function(value){
return'$'+value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
loadCategorySpending();
}]);
})();