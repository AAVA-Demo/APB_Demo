(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{data:'=',onCategoryClick:'='},
template:'<canvas id="categoryChart" width="400" height="400"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chartInstance=null;
function renderChart(data){
if(chartInstance){
chartInstance.destroy();
}
var labels=data.map(function(item){return item.category;});
var amounts=data.map(function(item){return item.totalAmount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chartInstance=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:amounts,
backgroundColor:colors
}]
},
options:{
responsive:true,
onClick:function(event,elements){
if(elements.length>0){
var index=elements[0]._index;
var category=labels[index];
if(scope.onCategoryClick){
scope.$apply(function(){
scope.onCategoryClick(category);
});
}
}
}
}
});
}
scope.$watch('data',function(newData){
if(newData && newData.length>0){
renderChart(newData);
}
});
scope.$on('updateChart',function(event,transactions){
if(transactions && transactions.length>0){
var categoryMap={};
var total=0;
angular.forEach(transactions,function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
});
var breakdown=[];
angular.forEach(categoryMap,function(value){
value.percentage=(value.totalAmount/total*100).toFixed(2);
breakdown.push(value);
});
renderChart(breakdown);
}
});
}
};
}]);
})();