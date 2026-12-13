(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('spendingChart',function(){
return{
restrict:'E',
scope:{
chartData:'=',
chartType:'@',
chartLabels:'=',
chartOptions:'='
},
template:'<canvas id="{{chartId}}" class="chart chart-{{chartType}}" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
}
};
});
})();