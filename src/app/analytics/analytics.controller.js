(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['TransactionService','AnalyticsEngineService',function(TransactionService,AnalyticsEngineService){
const vm=this;
vm.categoryData=[];
vm.monthlyData=[];
vm.loading=true;
vm.init=function(){
const userId='user123';
TransactionService.fetchTransactions(userId).then(transactions=>{
vm.categoryData=AnalyticsEngineService.aggregateByCategory(transactions);
vm.monthlyData=AnalyticsEngineService.aggregateByMonth(transactions);
vm.loading=false;
vm.renderCharts();
}).catch(err=>{console.error('Error:',err);vm.loading=false;});
};
vm.renderCharts=function(){
const categoryLabels=vm.categoryData.map(c=>c.category);
const categoryValues=vm.categoryData.map(c=>c.amount);
const categoryCtx=document.getElementById('categoryChart');
if(categoryCtx){
new Chart(categoryCtx,{type:'pie',data:{labels:categoryLabels,datasets:[{data:categoryValues,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true}});
}
const monthLabels=vm.monthlyData.map(m=>m.month);
const monthValues=vm.monthlyData.map(m=>m.total);
const monthCtx=document.getElementById('monthChart');
if(monthCtx){
new Chart(monthCtx,{type:'line',data:{labels:monthLabels,datasets:[{label:'Monthly Spend',data:monthValues,borderColor:'#36A2EB',fill:false}]},options:{responsive:true}});
}
};
vm.init();
}]);
})();