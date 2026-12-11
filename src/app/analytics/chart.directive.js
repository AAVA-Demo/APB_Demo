(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{restrict:'E',scope:{config:'=',data:'=',labels:'='},template:'<canvas></canvas>',link:function(scope,element){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart;
scope.$watchGroup(['data','labels'],function(){
if(scope.data&&scope.labels){
if(chart)chart.destroy();
chart=new Chart(ctx,{type:scope.config.type||'bar',data:{labels:scope.labels,datasets:[{data:scope.data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:scope.config.options||{}});
}
});
}};
}]);
})();