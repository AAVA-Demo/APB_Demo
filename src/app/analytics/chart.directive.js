(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('chartData',function(newData){
if(newData&&newData.labels&&newData.data){
if(chart){
chart.destroy();
}
setTimeout(function(){
ctx=document.getElementById(scope.canvasId);
if(ctx){
var type=scope.chartType||newData.type||'bar';
chart=new Chart(ctx,{
type:type,
data:{
labels:newData.labels,
datasets:[{label:'Amount ($)',data:newData.data,backgroundColor:type==='pie'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']:'rgba(54,162,235,0.6)',borderColor:type==='pie'?'#fff':'rgba(54,162,235,1)',borderWidth:1}]
},
options:{responsive:true,maintainAspectRatio:false,scales:type!=='pie'?{yAxes:[{ticks:{beginAtZero:true}}]}:{}}
});
}
},100);
}
},true);
}
};
});
})();