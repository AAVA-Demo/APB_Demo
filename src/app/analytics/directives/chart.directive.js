(function(){
'use strict';
angular.module('analyticsModule').directive('chartDirective',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@',chartTitle:'@'},template:'<div><h4>{{chartTitle}}</h4><canvas id="{{canvasId}}" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('chartData',function(newData){
if(newData&&newData.length>0){
if(!ctx){
var canvas=element.find('canvas')[0];
if(canvas){
ctx=canvas.getContext('2d');
}
}
if(ctx){
if(chart){chart.destroy();}
var labels=newData.map(function(d){return d.category||d.month;});
var data=newData.map(function(d){return d.totalSpend;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
var chartConfig={type:scope.chartType||'bar',data:{labels:labels,datasets:[{label:'Spend Amount',data:data,backgroundColor:colors,borderColor:colors,borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}};
if(scope.chartType==='pie'||scope.chartType==='doughnut'){
delete chartConfig.options.scales;
}
chart=new Chart(ctx,chartConfig);
}
}
},true);
}};
}]);
})();