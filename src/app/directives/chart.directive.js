(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartOptions:'='},
template:'<canvas></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var chartInstance=null;
scope.$watch('chartData',function(newData){
if(newData){
if(chartInstance){
chartInstance.destroy();
}
chartInstance=new Chart(canvas,{
type:scope.chartType||'bar',
data:newData,
options:scope.chartOptions||{responsive:true}
});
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