(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
scope.$watch('chartData',function(newData){
if(newData){
new Chart(ctx,{type:scope.chartType||'bar',data:newData,options:{responsive:true,maintainAspectRatio:false}});
}
});
}};
}]);
})();