(function(){
'use strict';
angular.module('creditCardApp').controller('CategoryAnalyticsController',['TransactionService','AnalyticsEngineService',function(TransactionService,AnalyticsEngineService){
const vm=this;
vm.categoryInsights=[];
vm.loading=true;
vm.init=function(){
const userId='user123';
TransactionService.fetchCategorizedTransactions(userId,null).then(transactions=>{
vm.categoryInsights=AnalyticsEngineService.aggregateByCategory(transactions);
vm.loading=false;
vm.renderChart();
}).catch(err=>{console.error('Error:',err);vm.loading=false;});
};
vm.renderChart=function(){
const labels=vm.categoryInsights.map(c=>c.category);
const data=vm.categoryInsights.map(c=>c.amount);
const ctx=document.getElementById('categoryInsightChart');
if(ctx){
new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending by Category',data:data,backgroundColor:'#36A2EB'}]},options:{responsive:true}});
}
};
vm.init();
}]);
})();