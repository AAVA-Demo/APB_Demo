(function(){
'use strict';
angular.module('analyticsModule').controller('SpendingAnalyticsController',SpendingAnalyticsController);
SpendingAnalyticsController.$inject=['AnalyticsService','TransactionService','$scope'];
function SpendingAnalyticsController(AnalyticsService,TransactionService,$scope){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.selectedCategoryDetails=[];
vm.chartLabels=[];
vm.chartData=[];
vm.chartColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.onCategorySelect=onCategorySelect;
activate();
function activate(){
loadAnalytics();}
function loadAnalytics(){
vm.loading=true;
var now=new Date();
var dateRange={startDate:new Date(now.getFullYear(),now.getMonth(),1),endDate:now};
AnalyticsService.getCategorySpending(dateRange).then(function(data){
vm.analyticsData=data;
vm.chartLabels=data.categoryBreakdown.map(function(c){return c.category;});
vm.chartData=data.categoryBreakdown.map(function(c){return c.totalAmount;});
vm.loading=false;},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;});}
function onCategorySelect(category){
vm.selectedCategory=category;
var dateRange={startDate:new Date(2024,0,1),endDate:new Date()};
TransactionService.getTransactions(dateRange).then(function(transactions){
vm.selectedCategoryDetails=transactions.filter(function(txn){return txn.category===category;});});}}
})();