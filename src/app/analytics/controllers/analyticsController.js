(function(){
'use strict';
angular.module('analyticsModule').controller('analyticsController',['$scope','transactionService','categoryService',function($scope,transactionService,categoryService){
var vm=this;
vm.transactions=[];
vm.analyticsSummary=null;
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
function init(){
vm.loading=true;
transactionService.fetchTransactionHistory(12).then(function(transactions){
vm.transactions=transactions;
var monthMap={};
transactions.forEach(function(t){
var monthKey=t.date.getFullYear()+'-'+(t.date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0};
}
monthMap[monthKey].totalSpend+=t.amount;
});
vm.monthlyTrends=Object.keys(monthMap).sort().map(function(k){return monthMap[k];});
return categoryService.fetchCategoryBreakdown();
}).then(function(summary){
vm.analyticsSummary=summary;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load analytics data';
vm.loading=false;
$scope.$apply();
});
}
init();
}]);
})();