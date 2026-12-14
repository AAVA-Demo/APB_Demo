(function(){
'use strict';
angular.module('creditCardApp')
.directive('chartVisualization',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<div class="chart-container"><canvas id="{{chartId}}" class="chart chart-{{chartType}}"></canvas></div>',link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newVal){
if(newVal){
const ctx=document.getElementById(scope.chartId);
if(ctx){
new Chart(ctx,{type:scope.chartType||'bar',data:{labels:newVal.labels,datasets:[{label:newVal.series?newVal.series[0]:'Data',data:newVal.data[0],backgroundColor:'rgba(54,162,235,0.6)',borderColor:'rgba(54,162,235,1)',borderWidth:1}]},options:newVal.options||{responsive:true}});
}
}
});
}};
}]);
})();