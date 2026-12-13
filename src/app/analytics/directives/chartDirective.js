(function(){
'use strict';
angular.module('app.analytics')
.directive('chartDirective',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas id="analyticsChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(newData&&newData.labels&&newData.labels.length>0){
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:scope.chartType||'pie',data:newData,options:{responsive:true,maintainAspectRatio:true,legend:{position:'bottom'}}});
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