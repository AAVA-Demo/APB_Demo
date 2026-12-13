(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{restrict:'E',scope:{chartConfig:'='},link:function(scope,element){
const canvas=document.createElement('canvas');
element.append(canvas);
const ctx=canvas.getContext('2d');
let chartInstance=null;
scope.$watch('chartConfig',function(newVal){
if(newVal){
if(chartInstance){chartInstance.destroy();}
chartInstance=new Chart(ctx,{type:newVal.chartType||'pie',data:{labels:newVal.labels,datasets:newVal.datasets},options:newVal.options||{}});
}
});
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}
});
}};
}]);
})();