(function(){
'use strict';
angular.module('analyticsModule').directive('chartCanvas',function(){
return{
restrict:'E',
scope:{
chartData:'=',
chartType:'@'
},
template:'<canvas></canvas>',
link:function(scope,element){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:scope.chartType||'bar',
data:newData,
options:{
responsive:true,
maintainAspectRatio:true,
scales:scope.chartType==='line'?{
yAxes:[{ticks:{beginAtZero:true}}]
}:undefined
}
});
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
});
})();