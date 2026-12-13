(function(){
'use strict';
angular.module('analytics').directive('chartDirective',['$timeout',function($timeout){
return{restrict:'E',scope:{chartData:'=',chartType:'@',chartOptions:'='},template:'<canvas></canvas>',link:function(scope,element,attrs){
let chartInstance=null;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
const renderChart=function(){
if(chartInstance){
chartInstance.destroy();
}
if(!scope.chartData)return;
const config={type:scope.chartType||'bar',data:scope.chartData,options:scope.chartOptions||{responsive:true,maintainAspectRatio:true}};
chartInstance=new Chart(ctx,config);
};
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();