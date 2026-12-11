(function(){
'use strict';
angular.module('analytics').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{data:'=',type:'@',options:'='},
template:'<canvas id="{{chartId}}"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData){
if(chart){
chart.destroy();
}
var chartConfig={
type:scope.type||'pie',
data:newData,
options:scope.options||{responsive:true,maintainAspectRatio:true}
};
chart=new Chart(ctx,chartConfig);
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();