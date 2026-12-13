(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','$q','$filter','TransactionAnalyticsService','AnalyticsService',function($scope,$q,$filter,TransactionAnalyticsService,AnalyticsService){
var vm=this;
vm.analyticsData={categories:[],monthlyTrends:[],topCategory:'',averageMonthlySpend:0};
vm.loading=true;
vm.error=null;
vm.dateRange={start:null,end:null};
var today=new Date();
vm.dateRange.end=today.toISOString().split('T')[0];
var startDate=new Date(today);
startDate.setMonth(today.getMonth()-11);
vm.dateRange.start=startDate.toISOString().split('T')[0];
function loadAnalyticsData(){
vm.loading=true;
vm.error=null;
$q.all([TransactionAnalyticsService.getCategorizedTransactions(vm.dateRange.start,vm.dateRange.end),AnalyticsService.getSpendingTrends(vm.dateRange.start,vm.dateRange.end)]).then(function(results){
var categories=results[0];
var trends=results[1];
var totalSpend=0;
categories.forEach(function(cat){
totalSpend+=cat.amount;
});
categories.forEach(function(cat){
cat.percentage=(cat.amount/totalSpend)*100;
});
vm.analyticsData.categories=categories;
vm.analyticsData.monthlyTrends=trends;
if(categories.length>0){
var sorted=$filter('orderBy')(categories,'-amount');
vm.analyticsData.topCategory=sorted[0].category;
}
var totalMonthlySpend=0;
trends.forEach(function(trend){
totalMonthlySpend+=trend.totalSpend;
});
vm.analyticsData.averageMonthlySpend=trends.length>0?totalMonthlySpend/trends.length:0;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.applyFilter=function(){
loadAnalyticsData();
};
vm.onCategoryClick=function(category){
vm.selectedCategory=category;
};
loadAnalyticsData();
}]);
})();