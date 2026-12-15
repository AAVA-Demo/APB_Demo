(function(){
'use strict';
angular.module('creditCardApp')
.directive('chartCanvas',function(){
return{
restrict:'E',
scope:{chartData:'=',chartOptions:'=',chartType:'@'},
template:'<canvas></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
if(chart){
chart.destroy();
}
var ctx=canvas.getContext('2d');
chart=new Chart(ctx,{
type:scope.chartType||'pie',
data:newData,
options:scope.chartOptions||{}
});
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
});
})();