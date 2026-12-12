(function(){
'use strict';
angular.module('creditCardApp')
.directive('chartCanvas',['$window',function($window){
return{
restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas></canvas>',link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
if(chart){
chart.destroy();
}
var config={type:scope.chartType||'pie',data:newData,options:{responsive:true,maintainAspectRatio:true}};
chart=new Chart(ctx,config);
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