(function(){
'use strict';
angular.module('creditCard.analytics').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartLabels:'='},
template:'<canvas></canvas>',
link:function(scope,element){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chartInstance=null;
function renderChart(){
if(chartInstance){
chartInstance.destroy();
}
if(!scope.chartData||!scope.chartLabels)return;
var config={
type:scope.chartType||'bar',
data:{labels:scope.chartLabels,datasets:[{label:'Amount',data:scope.chartData,backgroundColor:'rgba(54,162,235,0.6)',borderColor:'rgba(54,162,235,1)',borderWidth:1}]},
options:{responsive:true,maintainAspectRatio:true}
};
chartInstance=new Chart(ctx,config);
}
scope.$watchGroup(['chartData','chartLabels'],function(){
renderChart();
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