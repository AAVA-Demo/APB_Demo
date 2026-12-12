(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartType:'=',chartData:'='},
template:'<canvas id="{{chartId}}"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$watch('chartData',function(newData){
if(newData){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
chartInstance=new Chart(ctx,{type:scope.chartType,data:newData,options:{responsive:true,maintainAspectRatio:true,legend:{display:scope.chartType==='pie'}}});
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