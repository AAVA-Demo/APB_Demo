(function(){
'use strict';
angular.module('analyticsModule').directive('chartVisualization',['$timeout',function($timeout){
return{
restrict:'E',
scope:{config:'='},
template:'<canvas id="{{canvasId}}" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('config',function(newConfig){
if(newConfig){
$timeout(function(){
var canvas=document.getElementById(scope.canvasId);
if(canvas){
var ctx=canvas.getContext('2d');
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:newConfig.type,data:{labels:newConfig.labels,datasets:newConfig.datasets},options:newConfig.options});
}
},100);
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
}]);
})();