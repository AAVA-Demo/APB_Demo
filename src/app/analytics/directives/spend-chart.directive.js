(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('spendChart',[function(){
return{
restrict:'E',
scope:{data:'=',chartType:'@',title:'@'},
template:'<div><canvas id="{{canvasId}}" width="400" height="200"></canvas></div>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
renderChart(newData);
}
},true);
function renderChart(data){
var canvas=document.getElementById(scope.canvasId);
if(!canvas){
setTimeout(function(){renderChart(data);},100);
return;
}
var ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
if(scope.chartType==='line'){
var labels=data.map(function(d){return d.month;});
var values=data.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:values,
borderColor:'#337ab7',
backgroundColor:'rgba(51,122,183,0.1)',
fill:true,
tension:0.4
}]
},
options:{responsive:true,maintainAspectRatio:true,title:{display:true,text:scope.title||'Monthly Spend Trends'},scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return '₹'+value.toLocaleString();}}}]}}
});
}else if(scope.chartType==='pie'||scope.chartType==='bar'){
var labels=data.map(function(d){return d.category;});
var values=data.map(function(d){return d.totalSpend;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart=new Chart(ctx,{
type:scope.chartType==='pie'?'pie':'bar',
data:{
labels:labels,
datasets:[{
label:'Category Spend',
data:values,
backgroundColor:colors.slice(0,labels.length)
}]
},
options:{responsive:true,maintainAspectRatio:true,title:{display:true,text:scope.title||'Category-wise Spending'},tooltips:{callbacks:{label:function(tooltipItem,data){var label=data.labels[tooltipItem.index]||'';var value=data.datasets[0].data[tooltipItem.index];return label+': ₹'+value.toLocaleString();}}}}
});
}
}
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();