(function(){
'use strict';
angular.module('analyticsModule').directive('customChart',['$timeout','AnalyticsService',function($timeout,AnalyticsService){
return{
restrict:'E',
scope:{chartData:'=',chartLabels:'=',chartType:'@'},
template:'<canvas id="{{chartId}}" class="chart chart-{{chartType}}"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
$timeout(function(){
var ctx=document.getElementById(scope.chartId);
if(ctx&&scope.chartData&&scope.chartLabels){
new Chart(ctx,{
type:scope.chartType||'bar',
data:{
labels:scope.chartLabels,
datasets:[{label:'Amount',data:scope.chartData[0],backgroundColor:'rgba(54,162,235,0.6)'}]
},
options:{responsive:true,maintainAspectRatio:false}
});
}
},100);
}
};
}]);
})();