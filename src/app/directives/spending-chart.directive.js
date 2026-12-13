(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas id="{{chartId}}" width="400" height="300"></canvas>',link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var canvas=element.find('canvas')[0];
var chart=null;
scope.$watch('chartData',function(data){
if(data){
if(chart){chart.destroy();}
var ctx=canvas.getContext('2d');
chart=new Chart(ctx,{type:scope.chartType||'bar',data:data,options:data.options||{}});
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}};
}]);
})();