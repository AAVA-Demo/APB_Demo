(function(){
'use strict';
angular.module('analyticsModule').directive('chartCanvas',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas></canvas>',
link:function(scope,element,attrs){
let chart=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:scope.chartType||'bar',data:newData,options:{responsive:true,maintainAspectRatio:true}});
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