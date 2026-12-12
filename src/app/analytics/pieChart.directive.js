(function(){
'use strict';
angular.module('analyticsModule').directive('pieChart',[function(){
return{
restrict:'E',
scope:{data:'=',options:'='},
template:'<canvas id="pieChart" width="400" height="300"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData){
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'pie',data:newData,options:scope.options});
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}});
}
};
}]);
})();