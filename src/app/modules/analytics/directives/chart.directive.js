(function(){
'use strict';
angular.module('spendingAnalytics').directive('chartDirective',function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{canvasId}}"></canvas>',
link:function(scope,element){
scope.canvasId='chart_'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(scope.chartInstance){
scope.chartInstance.destroy();
}
scope.chartInstance=new Chart(ctx,{
type:scope.chartType||'bar',
data:newData,
options:{responsive:true,maintainAspectRatio:false}
});
}
});
scope.$on('$destroy',function(){
if(scope.chartInstance){
scope.chartInstance.destroy();
}
});
}
};
});
})();