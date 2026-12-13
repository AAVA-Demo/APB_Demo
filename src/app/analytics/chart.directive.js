(function(){
'use strict';
angular.module('analyticsModule').directive('chartDirective',[function(){
return{restrict:'A',scope:{chartData:'=',chartType:'@'},link:function(scope,element,attrs){
scope.$watch('chartData',function(data){
if(data){
const canvas=element[0];
const ctx=canvas.getContext('2d');
new Chart(ctx,{type:scope.chartType||'bar',data:data,options:{responsive:true}});
}
});
}};
}]);
})();