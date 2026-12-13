(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','AnalyticsService','TransactionDataService','DataAggregationService',function($scope,AnalyticsService,TransactionDataService,DataAggregationService){
var vm=this;
vm.categoryData=[];
vm.monthlyData=[];
vm.loading=true;
TransactionDataService.getTransactions().then(function(data){
vm.categoryData=DataAggregationService.aggregateByCategory(data);
vm.monthlyData=DataAggregationService.aggregateByMonth(data);
vm.loading=false;
vm.renderCharts();
},function(err){
vm.loading=false;
vm.error='Failed to load analytics data';
});
vm.renderCharts=function(){
if(vm.categoryData.length>0){
var ctx=document.getElementById('categoryChart');
if(ctx){
new Chart(ctx,{
type:'pie',
data:{
labels:vm.categoryData.map(function(c){return c.category;}),
datasets:[{data:vm.categoryData.map(function(c){return c.totalAmount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
},
options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=vm.categoryData[index].category;
alert('Category: '+category+', Total: $'+vm.categoryData[index].totalAmount.toFixed(2));
}
}}
});
}
}
if(vm.monthlyData.length>0){
var ctx2=document.getElementById('monthlyChart');
if(ctx2){
new Chart(ctx2,{
type:'bar',
data:{
labels:vm.monthlyData.map(function(m){return m.month;}),
datasets:[{label:'Monthly Spend',data:vm.monthlyData.map(function(m){return m.totalSpend;}),backgroundColor:'#36A2EB'}]
},
options:{responsive:true}
});
}
}
};
}]);
})();