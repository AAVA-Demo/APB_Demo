(function(){
'use strict';
angular.module('creditCardApp').directive('customChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartOptions:'='},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
var ctx=document.getElementById(scope.chartId);
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:scope.chartType||'bar',data:newData,options:scope.chartOptions||{responsive:true}});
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