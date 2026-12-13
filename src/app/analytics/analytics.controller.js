(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','TransactionDataService','CategorizationService',function($scope,TransactionDataService,CategorizationService){
const vm=this;
vm.categoryData=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
function init(){
const endDate=new Date();
const startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
const params={startDate:startDate.toISOString().split('T')[0],endDate:endDate.toISOString().split('T')[0]};
TransactionDataService.getTransactions(params).then(function(transactions){
vm.categoryData=CategorizationService.groupByCategory(transactions);
vm.monthlyTrends=computeMonthlyTrends(transactions);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
console.error('Analytics error:',error);
});
}
function computeMonthlyTrends(transactions){
const grouped=transactions.reduce((acc,txn)=>{const month=txn.transactionDate.substring(0,7);if(!acc[month]){acc[month]={month,totalSpend:0,transactionCount:0};}
acc[month].totalSpend+=txn.amount||0;acc[month].transactionCount++;return acc;},{});
return Object.values(grouped).sort((a,b)=>a.month.localeCompare(b.month));
}
init();
}]);
})();