(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('visualizationDirective',[function(){
return{restrict:'A',scope:{chartData:'=',chartType:'@',chartOptions:'='},link:function(scope,element,attrs){
let chartInstance=null;
scope.$watch('chartData',function(data){
if(data){
if(chartInstance){
chartInstance.destroy();
}
const canvas=element[0];
const ctx=canvas.getContext('2d');
chartInstance=new Chart(ctx,{type:scope.chartType||'bar',data:data,options:scope.chartOptions||{responsive:true}});
}
});
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}]);
})();