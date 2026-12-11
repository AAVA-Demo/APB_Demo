(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('chartDirective',chartDirective);
function chartDirective(){
return{
restrict:'E',
scope:{data:'=',options:'=',type:'@'},
template:'<canvas id="{{chartId}}"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('data',function(newData){
if(newData){
renderChart();
}
},true);
function renderChart(){
if(chart){
chart.destroy();
}
var canvas=element.find('canvas')[0];
if(canvas){
ctx=canvas.getContext('2d');
chart=new Chart(ctx,{
type:scope.type||'bar',
data:scope.data,
options:scope.options||{}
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
}
})();