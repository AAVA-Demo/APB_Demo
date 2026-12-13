(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionController',['TransactionService','AnalyticsEngineService',function(TransactionService,AnalyticsEngineService){
const vm=this;
vm.transactions=[];
vm.trendData=[];
vm.loading=true;
vm.sortField='date';
vm.sortReverse=true;
vm.init=function(){
const userId='user123';
TransactionService.fetchTransactions(userId).then(transactions=>{
vm.transactions=transactions;
vm.trendData=AnalyticsEngineService.aggregateByMonth(transactions);
vm.loading=false;
vm.renderChart();
}).catch(err=>{console.error('Error:',err);vm.loading=false;});
};
vm.renderChart=function(){
const labels=vm.trendData.map(t=>t.month);
const data=vm.trendData.map(t=>t.total);
const ctx=document.getElementById('trendChart');
if(ctx){
new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#4BC0C0',fill:false}]},options:{responsive:true}});
}
};
vm.sortBy=function(field){
if(vm.sortField===field){
vm.sortReverse=!vm.sortReverse;
}else{
vm.sortField=field;
vm.sortReverse=false;
}
};
vm.init();
}]);
})();