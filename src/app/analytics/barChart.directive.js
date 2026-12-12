(function(){
'use strict';
angular.module('analyticsModule').directive('barChart',[function(){
return{
restrict:'E',
scope:{data:'=',options:'='},
template:'<canvas id="barChart" width="400" height="300"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData){
if(chart){chart.destroy();}chart=new Chart(ctx,{type:'bar',data:newData,options:scope.options});
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}});
}
};
}]);
})();