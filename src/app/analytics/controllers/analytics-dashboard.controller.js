(function(){
'use strict';
angular.module('analytics').controller('AnalyticsDashboardController',['$scope','AnalyticsService',function($scope,AnalyticsService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.monthlyTrendsData=null;
vm.categoryData=null;
vm.selectedCategory=null;
vm.transactions=[];
AnalyticsService.getSpendingAnalytics(12).then(analytics=>{
const monthLabels=analytics.monthlyTrends.map(m=>m.month);
const monthValues=analytics.monthlyTrends.map(m=>m.totalSpend);
vm.monthlyTrendsData={labels:monthLabels,datasets:[{label:'Monthly Spend',data:monthValues,backgroundColor:'rgba(54,162,235,0.5)',borderColor:'rgba(54,162,235,1)',borderWidth:2}]};
const categoryLabels=analytics.categoryBreakdown.map(c=>c.category);
const categoryValues=analytics.categoryBreakdown.map(c=>c.amount);
vm.categoryData={labels:categoryLabels,datasets:[{label:'Spending by Category',data:categoryValues,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]};
vm.loading=false;
$scope.$apply();
}).catch(err=>{
vm.error='Failed to load analytics';
vm.loading=false;
console.error(err);
$scope.$apply();
});
vm.drillDownCategory=function(category){
vm.selectedCategory=category;
AnalyticsService.getTransactionsByCategory(category).then(txns=>{
vm.transactions=txns;
$scope.$apply();
}).catch(err=>{
console.error('Error fetching transactions:',err);
$scope.$apply();
});
};
}]);
})();