(function(){
'use strict';
angular.module('creditCardApp').controller('InsightsController',['TransactionService','AnalyticsEngineService',function(TransactionService,AnalyticsEngineService){
const vm=this;
vm.insights={};
vm.loading=true;
vm.init=function(){
TransactionService.fetchHistoricalTransactions(12).then(transactions=>{
vm.insights=AnalyticsEngineService.computeInsights(transactions);
vm.loading=false;
vm.renderCharts();
}).catch(err=>{console.error('Error:',err);vm.loading=false;});
};
vm.renderCharts=function(){
const monthLabels=vm.insights.monthlyTrends.map(m=>m.month);
const monthValues=vm.insights.monthlyTrends.map(m=>m.total);
const ctx=document.getElementById('insightTrendChart');
if(ctx){
new Chart(ctx,{type:'line',data:{labels:monthLabels,datasets:[{label:'Monthly Trend',data:monthValues,borderColor:'#FF6384',fill:false}]},options:{responsive:true}});
}
};
vm.init();
}]);
})();