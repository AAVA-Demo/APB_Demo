(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
if(chart){
chart.destroy();
}
var ctx=element.find('canvas')[0].getContext('2d');
var type=scope.chartType||'pie';
chart=new Chart(ctx,{type:type,data:newData,options:{responsive:true}});
},100);
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();