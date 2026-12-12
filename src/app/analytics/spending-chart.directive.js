(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',spendingChart);
spendingChart.$inject=['$timeout'];
function spendingChart($timeout){
return{
restrict:'E',
scope:{data:'=',chartType:'@',chartTitle:'@'},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
function renderChart(){
if(!scope.data||scope.data.length===0)return;
const canvas=document.getElementById(scope.chartId);
if(!canvas)return;
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
if(scope.chartType==='category'){
const labels=scope.data.map(d=>d.category);
const values=scope.data.map(d=>d.totalAmount);
chartInstance=new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{label:'Spending Amount',data:values,backgroundColor:'rgba(54,162,235,0.6)',borderColor:'rgba(54,162,235,1)',borderWidth:1}]
},
options:{responsive:true,maintainAspectRatio:false,title:{display:true,text:scope.chartTitle||'Category-wise Spending'},scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
}else if(scope.chartType==='trend'){
const labels=scope.data.map(d=>d.month);
const values=scope.data.map(d=>d.totalSpend);
chartInstance=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend',data:values,borderColor:'rgba(255,99,132,1)',backgroundColor:'rgba(255,99,132,0.2)',fill:true,tension:0.1}]
},
options:{responsive:true,maintainAspectRatio:false,title:{display:true,text:scope.chartTitle||'Monthly Spend Trend'},scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
}
}
scope.$watch('data',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}
})();