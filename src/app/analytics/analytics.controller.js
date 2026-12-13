(function(){
'use strict';
angular.module('spendingInsights').controller('AnalyticsController',['TransactionService','CategoryClassificationService','AnalyticsEngineService','$scope',function(TransactionService,CategoryClassificationService,AnalyticsEngineService,$scope){
var vm=this;
vm.analyticsData={};
vm.transactions=[];
vm.filteredTransactions=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
function loadAnalytics(){
TransactionService.fetchAllTransactions().then(function(response){
var transactions=response.data;
vm.transactions=CategoryClassificationService.categorizeTransactions(transactions);
vm.filteredTransactions=vm.transactions;
vm.analyticsData=AnalyticsEngineService.computeInsights(vm.transactions);
vm.loading=false;
renderChart();
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.filterByCategory=function(category){
vm.selectedCategory=category;
if(category){
vm.filteredTransactions=vm.transactions.filter(function(t){
return t.category===category;
});
}else{
vm.filteredTransactions=vm.transactions;
}
};
function renderChart(){
if(vm.analyticsData.categoryBreakdown.length>0){
var ctx=document.getElementById('categoryChart');
if(ctx){
var labels=vm.analyticsData.categoryBreakdown.map(function(c){return c.category;});
var data=vm.analyticsData.categoryBreakdown.map(function(c){return c.totalAmount;});
new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
vm.filterByCategory(category);
$scope.$apply();
}
}}});
}
}
}
loadAnalytics();
}]);
})();