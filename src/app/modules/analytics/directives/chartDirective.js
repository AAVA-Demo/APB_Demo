(function(){
'use strict';
angular.module('analyticsModule').directive('chartDirective',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas></canvas>',link:function(scope,element){
scope.$watch('chartData',function(data){
if(data){
const ctx=element.find('canvas')[0].getContext('2d');
new Chart(ctx,{type:scope.chartType||'bar',data:data,options:{responsive:true}});
}
});
}};
}]);
})();