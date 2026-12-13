(function(){
'use strict';
angular.module('creditCardApp').directive('chartRenderer',[function(){
return{restrict:'E',scope:{data:'=',type:'@'},template:'<canvas id="{{chartId}}"></canvas>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('data',function(newData){
if(newData){
const canvas=element.find('canvas')[0];
if(canvas){
const ctx=canvas.getContext('2d');
new Chart(ctx,{type:scope.type||'bar',data:newData,options:{responsive:true}});
}
}
});
}};
}]);
})();