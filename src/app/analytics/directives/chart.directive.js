(function(){
'use strict';
angular.module('analyticsModule').directive('chartCanvas',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var chartInstance=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
if(chartInstance){
chartInstance.destroy();
}
var ctx=canvas.getContext('2d');
chartInstance=new Chart(ctx,{
type:scope.chartType||'line',
data:{labels:newData.labels,datasets:newData.datasets},
options:newData.options||{}
});
},100);
}
});
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();