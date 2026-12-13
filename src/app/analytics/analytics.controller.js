(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['TransactionService','AnalyticsEngine','$scope',function(TransactionService,AnalyticsEngine,$scope){
var vm=this;
vm.insights={};
vm.loading=true;
function init(){
TransactionService.fetchTransactions('user1',null).then(function(transactions){
vm.insights=AnalyticsEngine.getSpendingInsights(transactions);
vm.loading=false;
renderCharts();
},function(err){
vm.loading=false;
vm.error='Failed to load analytics data';
});
}
function renderCharts(){
if(vm.insights.categoryBreakdown&&vm.insights.categoryBreakdown.length>0){
var ctx=document.getElementById('categoryChart');
if(ctx){
new Chart(ctx,{type:'pie',data:{labels:vm.insights.categoryBreakdown.map(function(c){return c.category;}),datasets:[{data:vm.insights.categoryBreakdown.map(function(c){return c.totalSpend;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
}
}
if(vm.insights.monthlyTrends&&vm.insights.monthlyTrends.length>0){
var ctx2=document.getElementById('trendChart');
if(ctx2){
new Chart(ctx2,{type:'line',data:{labels:vm.insights.monthlyTrends.map(function(m){return m.month;}),datasets:[{label:'Monthly Spend',data:vm.insights.monthlyTrends.map(function(m){return m.totalSpend;}),borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
}
}
init();
}]);
})();