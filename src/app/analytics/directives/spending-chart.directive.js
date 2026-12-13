(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{data:'=',chartType:'@',onSelect:'&'},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$watch('data',function(newData){
if(newData){
$timeout(function(){
renderChart(newData);
},100);
}
});
function renderChart(data){
const canvas=document.getElementById(scope.chartId);
if(!canvas)return;
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
let chartConfig={};
if(scope.chartType==='pie'){
chartConfig={
type:'pie',
data:{
labels:data.map(d=>d.category),
datasets:[{data:data.map(d=>d.totalAmount),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
},
options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
const index=item[0]._index;
scope.onSelect({category:data[index].category});
scope.$apply();
}
}}
};
}else if(scope.chartType==='line'){
chartConfig={
type:'line',
data:{
labels:data.map(d=>d.month),
datasets:[{label:'Monthly Spend',data:data.map(d=>d.totalSpend),borderColor:'#36A2EB',fill:false}]
},
options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
}else if(scope.chartType==='bar'){
chartConfig={
type:'bar',
data:{
labels:data.map(d=>d.cardId),
datasets:[{label:'Card Spend',data:data.map(d=>d.amount),backgroundColor:'#FF6384'}]
},
options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
}
chartInstance=new Chart(ctx,chartConfig);
}
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();