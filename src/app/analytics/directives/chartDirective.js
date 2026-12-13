(function(){
'use strict';
angular.module('analyticsModule').directive('ccChart',[function(){
return{
restrict:'E',
scope:{chartType:'@',chartData:'=',chartOptions:'='},
template:'<canvas></canvas>',
link:function(scope,element,attrs){
const canvas=element.find('canvas')[0];
let chart=null;
function renderChart(){
if(chart)chart.destroy();
if(!scope.chartData)return;
const ctx=canvas.getContext('2d');
chart=new Chart(ctx,{type:scope.chartType||'bar',data:scope.chartData,options:scope.chartOptions||{responsive:true,maintainAspectRatio:true}});
}
scope.$watch('chartData',function(newVal){
if(newVal)renderChart();
},true);
scope.$on('$destroy',function(){
if(chart)chart.destroy();
});
}
};
}]);
})();