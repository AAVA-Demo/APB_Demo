(function(){
'use strict';
angular.module('creditCardApp').directive('visualizationEngine',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas id="{{canvasId}}"></canvas>',link:function(scope,element,attrs){
scope.canvasId='viz-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(data){
if(data){
const canvas=element.find('canvas')[0];
if(canvas){
const ctx=canvas.getContext('2d');
new Chart(ctx,{type:scope.chartType||'pie',data:data,options:{responsive:true}});
}
}
});
}};
}]);
})();