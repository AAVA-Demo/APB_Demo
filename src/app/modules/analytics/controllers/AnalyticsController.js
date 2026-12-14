(function(){
'use strict';
angular.module('creditCardApp')
.controller('AnalyticsController',['TransactionDataService','CategoryFactory','$scope',function(TransactionDataService,CategoryFactory,$scope){
const vm=this;
vm.analyticsSummary=null;
vm.isLoading=true;
vm.error=null;
vm.categoryChartData=null;
vm.monthlyTrendData=null;
vm.filters={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()};
vm.applyFilters=applyFilters;
function init(){
loadAnalytics();
}
function loadAnalytics(){
vm.isLoading=true;
TransactionDataService.getTransactions(vm.filters).then(transactions=>{
const categorized=CategoryFactory.categorize(transactions);
vm.analyticsSummary=categorized;
prepareCategoryChart(categorized.categorySpending);
prepareMonthlyTrendChart(categorized.monthlyTrend);
vm.isLoading=false;
}).catch(err=>{vm.error='Failed to load analytics data';vm.isLoading=false;});
}
function prepareCategoryChart(categorySpending){
const labels=Object.keys(categorySpending);
const data=Object.values(categorySpending);
vm.categoryChartData={labels:labels,data:[data],series:['Spending'],options:{responsive:true,maintainAspectRatio:false}};
}
function prepareMonthlyTrendChart(monthlyTrend){
const labels=monthlyTrend.map(m=>m.month);
const data=monthlyTrend.map(m=>m.spend);
vm.monthlyTrendData={labels:labels,data:[data],series:['Monthly Spend'],options:{responsive:true,maintainAspectRatio:false}};
}
function applyFilters(){
loadAnalytics();
}
init();
}]);
})();